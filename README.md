# NEXORA — Technology. Decoded.

**NEXORA by BASARI** is an India-focused technology and commerce discovery platform. It is designed to help people discover products, compare source-backed specifications, follow verified price movements and evaluate offers without fabricated product claims.

## Current repository implementation

- React 19, TypeScript and Vite storefront with mobile-first product/category discovery UI.
- Cloudflare Worker API with read routes for health, categories, products, deals, retailer offers, product price history and product launches.
- D1 migration files for catalogue, commerce analytics, retailer offers and product launches.
- Public catalogue routes filter for records marked both verified and published.
- CI workflows for frontend and Worker type checking/builds.
- Admin and Launch Desk UI currently contain preview/demo behaviour. They are not a production-secure admin system and their local actions do not write to D1.

## Architecture

- Frontend: React 19, TypeScript, Vite, Lucide React.
- API: Cloudflare Workers, source in `worker/src`.
- Database: Cloudflare D1, binding `DB` configured in `worker/wrangler.toml` for database name `nexora-catalog`.
- Schema: `worker/migrations/0001_catalog.sql` through `0004_product_launches.sql`.
- Static assets: `public/images`.

**Deployment state is not established by this repository configuration.** The committed Wrangler file contains a D1 database binding, but this does not prove that the remote database exists, that all migrations have been applied, or that the deployed Worker has the same configuration. Verify Cloudflare resources and migration history using read-only inspection before any remote change.

## API routes currently registered

- `GET /api/v1/health`
- `GET /api/v1/categories`
- `GET /api/v1/products`
- `GET /api/v1/deals`
- `GET /api/v1/products/:slug/prices`
- `GET /api/v1/products/:slug/offers`
- `GET /api/v1/launches`

No authenticated admin write routes are currently registered in the Worker entrypoint. Product ingestion, merchant adapters, affiliate network credentials, scheduled refresh, and AI shopping features must be treated as future work until implemented and verified.

## Data integrity rules

- No invented specifications, prices, discounts, availability, reviews or affiliate URLs.
- Public product/deal endpoints expose only records marked both verified and published.
- Every verified product requires source name, source URL and a verification timestamp.
- Deal links must use HTTPS before verification.
- Affiliate and sponsored placements must be disclosed.
- WhatsApp notifications must be opt-in and support STOP unsubscribe.
- Guest browsing remains available; account login is optional unless a feature requires it.

## Local development

Frontend:

```bash
npm ci
npm run dev
npm run build
npm run security:audit
```

Worker:

```bash
cd worker
npm install
npm run typecheck
npm run build
npm run dev
```

Set `VITE_API_BASE_URL` to the intended Worker origin for a local or preview build only after the API environment has been verified. Do not commit secrets or environment-specific credentials.

## Safe upgrade policy

- Keep production `main` unchanged during development.
- Work on a dedicated upgrade branch and review all diffs before proposing a pull request.
- Never apply remote D1 migrations or deploy a Worker without explicit production approval.
- Keep model-provider and affiliate credentials in server-side secret storage, never in source code.
- AI-generated product text must be grounded in verified records and reviewed before publication.

## Brand

**NEXORA by BASARI** · Village Post Basari, District Chhatarpur, Madhya Pradesh 471105, India.

*Technology. Decoded.*
