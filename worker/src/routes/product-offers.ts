interface OffersEnv { DB?: D1Database; }
interface RetailerOfferRow {
  id: string; retailer_name: string; current_price_inr: number | null;
  original_price_inr: number | null; product_url: string; affiliate_url: string | null;
  image_url: string | null; availability: string; verified_at: string;
}
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=60, stale-while-revalidate=300", "X-Content-Type-Options": "nosniff" } });
}
export async function productOffersRoute(request: Request, env: OffersEnv, slug: string): Promise<Response> {
  if (request.method !== "GET") return json({ success: false, error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }, 405);
  if (!env.DB) return json({ success: false, error: { code: "OFFERS_NOT_CONFIGURED", message: "Retailer offer comparison is not connected yet." } }, 503);
  if (!slug || slug.length > 160) return json({ success: false, error: { code: "INVALID_PRODUCT", message: "A valid product slug is required." } }, 400);
  try {
    const result = await env.DB.prepare(
      "SELECT ro.id, ro.retailer_name, ro.current_price_inr, ro.original_price_inr, ro.product_url, ro.affiliate_url, ro.image_url, ro.availability, ro.verified_at FROM retailer_offers ro INNER JOIN products p ON p.id = ro.product_id WHERE p.slug = ? AND p.publish_status = 'published' AND p.verification_status = 'verified' AND ro.publish_status = 'published' AND ro.verification_status = 'verified' ORDER BY ro.current_price_inr IS NULL ASC, ro.current_price_inr ASC, ro.verified_at DESC"
    ).bind(slug).all<RetailerOfferRow>();
    return json({ success: true, data: result.results ?? [], meta: { count: result.results?.length ?? 0, product: slug } });
  } catch {
    return json({ success: false, error: { code: "OFFERS_QUERY_FAILED", message: "Retailer offers are temporarily unavailable." } }, 500);
  }
}
