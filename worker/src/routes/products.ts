import { errorResponse, successResponse } from "../utils/response";

interface ProductListEnv {
  DB?: D1Database;
}

interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string | null;
  image_url: string | null;
  specifications_json: string;
  source_name: string;
  verified_at: string;
  data_checked_at: string | null;
}

const MAX_QUERY_LENGTH = 80;
const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 24;

export async function productsRoute(
  request: Request,
  env: ProductListEnv
): Promise<Response> {
  if (!env.DB) {
    return errorResponse(
      "SERVICE_NOT_CONFIGURED",
      "The product catalogue is not available yet.",
      503
    );
  }

  const url = new URL(request.url);
  const query = (url.searchParams.get("q") ?? "").trim();
  const category = (url.searchParams.get("category") ?? "").trim();
  const requestedLimit = Number(url.searchParams.get("limit") ?? DEFAULT_LIMIT);

  if (query.length > MAX_QUERY_LENGTH) {
    return errorResponse("INVALID_QUERY", "Search query is too long.", 400);
  }

  if (category.length > 60) {
    return errorResponse("INVALID_CATEGORY", "Category is too long.", 400);
  }

  if (!Number.isInteger(requestedLimit) || requestedLimit < 1) {
    return errorResponse("INVALID_LIMIT", "Limit must be a positive integer.", 400);
  }

  const limit = Math.min(requestedLimit, MAX_LIMIT);
  const conditions = [
    "status = 'published'",
    "verification_status = 'verified'",
    "verified_at IS NOT NULL",
  ];
  const bindings: (string | number)[] = [];

  if (query) {
    conditions.push(
      "(instr(lower(name), lower(?)) > 0 OR instr(lower(brand), lower(?)) > 0)"
    );
    bindings.push(query, query);
  }

  if (category) {
    conditions.push("lower(category) = lower(?)");
    bindings.push(category);
  }

  bindings.push(limit);

  const result = await env.DB.prepare(
    `SELECT id, slug, name, brand, category, description, image_url,
            specifications_json, source_name, verified_at, data_checked_at
       FROM products
      WHERE ${conditions.join(" AND ")}
      ORDER BY updated_at DESC
      LIMIT ?`
  )
    .bind(...bindings)
    .all<ProductRecord>();

  return successResponse(
    {
      items: result.results,
      count: result.results.length,
      limit,
    },
    "Verified products retrieved"
  );
}
