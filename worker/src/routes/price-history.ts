interface PriceHistoryEnv { DB?: D1Database; }
interface PricePoint { price_inr: number; source_name: string; checked_at: string; }
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=60, stale-while-revalidate=300", "X-Content-Type-Options": "nosniff" } });
}
export async function priceHistoryRoute(request: Request, env: PriceHistoryEnv, slug: string): Promise<Response> {
  if (request.method !== "GET") return json({ success: false, error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }, 405);
  if (!env.DB) return json({ success: false, error: { code: "PRICE_HISTORY_NOT_CONFIGURED", message: "Price history is not connected yet." } }, 503);
  if (!slug || slug.length > 120 || !/^[a-z0-9-]+$/.test(slug)) return json({ success: false, error: { code: "INVALID_PRODUCT", message: "Invalid product identifier." } }, 400);
  const limitValue = Number(new URL(request.url).searchParams.get("limit") ?? "60");
  const limit = Number.isInteger(limitValue) ? Math.min(180, Math.max(1, limitValue)) : 60;
  try {
    const result = await env.DB.prepare(
      "SELECT h.price_inr, h.source_name, h.checked_at FROM product_price_history h INNER JOIN products p ON p.id = h.product_id WHERE p.slug = ? AND p.publish_status = 'published' AND p.verification_status = 'verified' AND h.verification_status = 'verified' ORDER BY h.checked_at DESC LIMIT ?"
    ).bind(slug, limit).all<PricePoint>();
    return json({ success: true, data: (result.results ?? []).reverse(), meta: { count: result.results?.length ?? 0, limit, product: slug } });
  } catch {
    return json({ success: false, error: { code: "PRICE_HISTORY_QUERY_FAILED", message: "Price history is temporarily unavailable." } }, 500);
  }
}
