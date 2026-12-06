interface CategoryEnv { DB?: D1Database; }

export async function categoriesRoute(request: Request, env: CategoryEnv): Promise<Response> {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=300, stale-while-revalidate=900",
    "X-Content-Type-Options": "nosniff",
  };
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ success: false, error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }), { status: 405, headers });
  }
  if (!env.DB) {
    return new Response(JSON.stringify({ success: false, error: { code: "CATALOGUE_NOT_CONFIGURED", message: "The category database has not been connected yet." } }), { status: 503, headers });
  }
  try {
    const result = await env.DB.prepare(
      "SELECT slug, name, description, sort_order FROM categories WHERE is_active = 1 ORDER BY sort_order ASC, name ASC"
    ).all<{ slug: string; name: string; description: string | null; sort_order: number }>();
    return new Response(JSON.stringify({ success: true, data: result.results ?? [], meta: { count: result.results?.length ?? 0 } }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ success: false, error: { code: "CATEGORY_QUERY_FAILED", message: "Categories are temporarily unavailable." } }), { status: 500, headers });
  }
}
