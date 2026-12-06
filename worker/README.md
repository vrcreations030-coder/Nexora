# NEXORA Cloudflare Worker

## D1 catalogue setup

The API intentionally returns a clear `503` until the D1 database is connected. Do not add demo products or fabricated prices to make the storefront look live.

From the `worker` directory:

1. Install dependencies with `npm install`.
2. Create the database: `npx wrangler d1 create nexora-catalog`.
3. Copy the returned database ID into the D1 binding below in `wrangler.toml`.
4. Apply migrations to the remote database in order:
   - `npx wrangler d1 migrations apply nexora-catalog --remote`
5. Confirm migration status:
   - `npx wrangler d1 migrations list nexora-catalog --remote`
6. Deploy only after the database binding and migrations are ready:
   - `npm run deploy`

Add this binding to `wrangler.toml`, replacing the placeholder with the database ID returned by Cloudflare:

```toml
[[d1_databases]]
binding = "DB"
database_name = "nexora-catalog"
database_id = "REPLACE_WITH_REAL_D1_DATABASE_ID"
migrations_dir = "migrations"
```

For local development, use `npx wrangler d1 migrations apply nexora-catalog --local` and `npm run dev`.

## Public API

- `GET /api/v1/health` — Worker health.
- `GET /api/v1/categories` — active categories.
- `GET /api/v1/products?q=phone&category=smartphones&sort=newest&limit=24` — published, verified products only.
- `GET /api/v1/deals?limit=20` — currently active, published, verified deals only.
- `GET /api/v1/products/:slug/prices?limit=60` — verified price history only.

Product sorting accepts `newest`, `price_asc`, and `price_desc`. Listings without a price are placed after priced listings in either price sort.

## Data integrity rules

- A product cannot be marked verified without a named source, an HTTPS source URL, and a verification timestamp.
- A deal cannot be marked verified without an HTTPS offer URL and a verification timestamp.
- Price-history points are returned publicly only when individually marked verified and attached to a published, verified product.
- Admin write routes must not be exposed until server-side authentication, authorization, rate limiting, and audit logging are implemented.
- Keep API tokens and other credentials out of Git. Use Wrangler secrets or Cloudflare dashboard secrets for sensitive values.
