import { errorResponse, successResponse } from "../utils/response";

interface DealListEnv {
  DB?: D1Database;
}

interface DealRecord {
  id: string;
  product_id: string;
  product_name: string;
  product_slug: string;
  merchant_name: string;
  price_paise: number;
  original_price_paise: number | null;
  currency: "INR";
  offer_url: string;
  source_url: string;
  verified_at: string;
  last_checked_at: string;
  starts_at: string | null;
  ends_at: string | null;
}

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 24;
const DEAL_FRESHNESS_HOURS = 24;

export async function dealsRoute(
  request: Request,
  env: DealListEnv
): Promise<Response> {
  if (!env.DB) {
    return errorResponse(
      "SERVICE_NOT_CONFIGURED",
      "The verified deals catalogue is not available yet.",
      503
    );
  }

  const url = new URL(request.url);
  const rawLimit = Number(url.searchParams.get("limit") ?? DEFAULT_LIMIT);

  if (!Number.isInteger(rawLimit) || rawLimit < 1) {
    return errorResponse("INVALID_LIMIT", "Limit must be a positive integer.", 400);
  }

  const limit = Math.min(rawLimit, MAX_LIMIT);
  const now = new Date().toISOString();

  const result = await env.DB.prepare(
    `SELECT d.id, d.product_id, p.name AS product_name,
            p.slug AS product_slug, d.merchant_name, d.price_paise,
            d.original_price_paise, d.currency, d.offer_url, d.source_url,
            d.verified_at, d.last_checked_at, d.starts_at, d.ends_at
       FROM deals d
       INNER JOIN products p ON p.id = d.product_id
      WHERE d.status = 'published'
        AND d.verification_status = 'verified'
        AND d.verified_at IS NOT NULL
        AND d.last_checked_at IS NOT NULL
        AND datetime(d.last_checked_at) >= datetime('now', ?)
        AND lower(d.offer_url) LIKE 'https://%'
        AND lower(d.source_url) LIKE 'https://%'
        AND p.status = 'published'
        AND p.verification_status = 'verified'
        AND p.data_checked_at IS NOT NULL
        AND datetime(p.data_checked_at) >= datetime('now', '-90 days')
        AND lower(p.source_url) LIKE 'https://%'
        AND (p.image_url IS NULL OR lower(p.image_url) LIKE 'https://%')
        AND (d.starts_at IS NULL OR d.starts_at <= ?)
        AND (d.ends_at IS NULL OR d.ends_at >= ?)
      ORDER BY d.last_checked_at DESC
      LIMIT ?`
  )
    .bind(`-${DEAL_FRESHNESS_HOURS} hours`, now, now, limit)
    .all<DealRecord>();

  return successResponse(
    {
      items: result.results,
      count: result.results.length,
      limit,
      checked_at: now,
      freshness_window_hours: DEAL_FRESHNESS_HOURS,
    },
    "Verified active deals retrieved"
  );
}
