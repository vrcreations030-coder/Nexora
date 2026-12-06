interface LaunchEnv { DB?: D1Database; }
interface LaunchRow {
  id: string; slug: string; product_name: string; brand: string; device_type: "smartphones" | "laptops";
  launch_date: string | null; launch_date_status: "official" | "expected" | "unconfirmed";
  price_inr: number | null; price_status: "official" | "expected" | "not_announced";
  information_status: "confirmed" | "expected" | "rumour"; summary: string | null; specs_json: string;
  source_name: string; source_url: string; verified_at: string;
}
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=120, stale-while-revalidate=600", "X-Content-Type-Options": "nosniff" } });
}
export async function launchesRoute(request: Request, env: LaunchEnv): Promise<Response> {
  if (request.method !== "GET") return json({ success: false, error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }, 405);
  if (!env.DB) return json({ success: false, error: { code: "LAUNCH_TRACKER_NOT_CONFIGURED", message: "The launch tracker database is not connected yet." } }, 503);
  const url = new URL(request.url);
  const device = url.searchParams.get("device") ?? "all";
  const status = url.searchParams.get("status") ?? "all";
  if (!["all", "smartphones", "laptops"].includes(device) || !["all", "confirmed", "expected", "rumour"].includes(status)) {
    return json({ success: false, error: { code: "INVALID_FILTER", message: "Choose a supported device or information status." } }, 400);
  }
  const rawLimit = Number(url.searchParams.get("limit") ?? "24");
  const limit = Number.isInteger(rawLimit) ? Math.min(50, Math.max(1, rawLimit)) : 24;
  try {
    const result = await env.DB.prepare(
      "SELECT id, slug, product_name, brand, device_type, launch_date, launch_date_status, price_inr, price_status, information_status, summary, specs_json, source_name, source_url, verified_at FROM product_launches WHERE publish_status = 'published' AND verification_status = 'verified' AND (? = 'all' OR device_type = ?) AND (? = 'all' OR information_status = ?) ORDER BY CASE information_status WHEN 'confirmed' THEN 0 WHEN 'expected' THEN 1 ELSE 2 END, launch_date IS NULL, launch_date ASC, verified_at DESC LIMIT ?"
    ).bind(device, device, status, status, limit).all<LaunchRow>();
    return json({ success: true, data: result.results ?? [], meta: { count: result.results?.length ?? 0, limit, device, status } });
  } catch {
    return json({ success: false, error: { code: "LAUNCH_TRACKER_UNAVAILABLE", message: "Launch information is temporarily unavailable. The database migration may not have been applied yet." } }, 503);
  }
}
