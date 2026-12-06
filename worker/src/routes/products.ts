interface ProductEnv { DB?: D1Database; }
interface ProductRow {
  id: string; slug: string; name: string; brand: string | null; category: string;
  short_description: string | null; image_url: string | null; price_inr: number | null;
  availability: string; source_name: string | null; source_url: string | null;
  affiliate_url: string | null; verified_at: string | null; updated_at: string;
}
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=60, stale-while-revalidate=300", "X-Content-Type-Options": "nosniff" } });
}
export async function productsRoute(request: Request, env: ProductEnv): Promise<Response> {
  if (request.method !== "GET") return json({ success: false, error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }, 405);
  if (!env.DB) return json({ success: false, error: { code: "CATALOGUE_NOT_CONFIGURED", message: "The product catalogue database has not been connected yet." } }, 503);
  const url = new URL(request.url);
  const rawQuery = (url.searchParams.get("q") ?? "").trim();
  const category = (url.searchParams.get("category") ?? "").trim().toLowerCase();
  if (rawQuery.length > 100 || category.length > 40) return json({ success: false, error: { code: "INVALID_QUERY", message: "Search query or category is too long." } }, 400);
  const q = rawQuery.replace(/[%_]/g, "").slice(0, 100);
  const sort = url.searchParams.get("sort") ?? "newest";
  if (!["newest", "price_asc", "price_desc"].includes(sort)) return json({ success: false, error: { code: "INVALID_SORT", message: "Choose newest, price_asc or price_desc." } }, 400);
  // Keep products without a verified price after priced products in either direction.
  const orderBy = sort === "price_asc" ? "price_inr IS NULL ASC, price_inr ASC, updated_at DESC" : sort === "price_desc" ? "price_inr IS NULL ASC, price_inr DESC, updated_at DESC" : "updated_at DESC";
  const limitValue = Number(url.searchParams.get("limit") ?? "24");
  const limit = Number.isInteger(limitValue) ? Math.min(50, Math.max(1, limitValue)) : 24;
  try {
    const result = await env.DB.prepare(
      "SELECT id, slug, name, brand, category, short_description, image_url, price_inr, availability, source_name, source_url, affiliate_url, verified_at, updated_at FROM products WHERE publish_status = 'published' AND verification_status = 'verified' AND (? = '' OR category = ?) AND (? = '' OR name LIKE ? OR brand LIKE ?) ORDER BY " + orderBy + " LIMIT ?"
    ).bind(category, category, q, "%" + q + "%", "%" + q + "%", limit).all<ProductRow>();
    return json({ success: true, data: result.results ?? [], meta: { count: result.results?.length ?? 0, limit, query: q || null, category: category || null, sort } });
  } catch {
    return json({ success: false, error: { code: "CATALOGUE_QUERY_FAILED", message: "The product catalogue is temporarily unavailable." } }, 500);
  }
}
