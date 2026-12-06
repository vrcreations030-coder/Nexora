# NEXORA — Technology. Decoded.

**NEXORA by BASARI** is an India-focused technology shopping-intelligence platform. It helps people discover devices, compare verified specifications, follow real price movements and evaluate offers without fabricated product claims.

## Current build

- Editorial, mobile-first royal-sapphire storefront with original product imagery.
- Category discovery and natural-language search entry point.
- Cloudflare Worker API foundation: health, products and verified deals routes.
- D1 catalogue schema with source attribution, verification state, price history and admin audit trail.
- CI checks for both the Vite frontend and Cloudflare Worker.

## Architecture

- Frontend: React 19, TypeScript, Vite, Lucide React.
- API: Cloudflare Workers.
- Data: Cloudflare D1 (binding and database provisioning still required before catalogue endpoints can return live rows).
- Static product imagery: public/images.
- Planned: Cloudflare R2 for managed product media, scheduled source refresh, opt-in alerts, protected admin command centre.

## Data integrity rules

- No invented specifications, prices, discounts, availability, reviews or affiliate URLs.
- Public product/deal endpoints expose only records marked both verified and published.
- Every verified product requires source name, source URL and a verification timestamp.
- Deal links must use HTTPS before verification.
- Affiliate and sponsored placements must be disclosed.
- WhatsApp notifications are opt-in only and must support STOP unsubscribe.
- Guest browsing remains available; account login is optional.

## Local development

```bash
npm install
npm run dev
npm run build
npm run security:audit
```

Worker checks:

```bash
cd worker
npm install
npm run typecheck
npm run dev
```

Before deploying the Worker, create a Cloudflare D1 database named nexora-catalog, add a DB D1 binding in worker/wrangler.toml, then apply worker/migrations/0001_catalog.sql. Set the frontend build variable VITE_API_BASE_URL to the deployed Worker origin so search and deal radar reach the API. The database ID and Cloudflare account credentials must come from the project owner; no placeholder credentials are committed.

## Brand

**NEXORA by BASARI** · Village Post Basari, District Chhatarpur, Madhya Pradesh 471105, India.

*Technology. Decoded.*
