interface DealEnv { DB?: D1Database; }
interface DealRow {
  id: string; title: string; description: string | null; product_name: string | null;
  merchant_name: string; offer_url: string; affiliate_url: string | null;
  current_price_inr: number | null; original_price_inr: number | null;
  starts_at: string | null; ends_at: string | null; verified_at: string;
}
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=60, stale-while-revalidate=300", "X-Content-Type-Options": "nosniff" } });
}
export async function dealsRoute(request: Request, env: DealEnv): Promise<Response> {
  if (request.method !== "GET") return json({ success: false, error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }, 405);
  if (!env.DB) return json({ success: false, error: { code: "DEALS_NOT_CONFIGURED", message: "Verified deal sources have not been connected yet." } }, 503);
  const limitValue = Number(new URL(request.url).searchParams.get("limit") ?? "20");
  const limit = Number.isInteger(limitValue) ? Math.min(40, Math.max(1, limitValue)) : 20;
  try {
    const result = await env.DB.prepare(
      "SELECT id, title, description, product_name, merchant_name, offer_url, affiliate_url, current_price_inr, original_price_inr, starts_at, ends_at, verified_at FROM deals WHERE status = 'published' AND verification_status = 'verified' AND (starts_at IS NULL OR starts_at <= CURRENT_TIMESTAMP) AND (ends_at IS NULL OR ends_at > CURRENT_TIMESTAMP) ORDER BY verified_at DESC LIMIT ?"
    ).bind(limit).all<DealRow>();
    return json({ success: true, data: result.results ?? [], meta: { count: result.results?.length ?? 0, limit } });
  } catch {
    return json({ success: false, error: { code: "DEALS_QUERY_FAILED", message: "Verified deals are temporarily unavailable." } }, 500);
  }
}
