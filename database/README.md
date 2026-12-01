# NEXORA Database

NEXORA uses Cloudflare D1 (SQLite) with versioned SQL migrations.

## Migration

The initial schema is in `database/migrations/0001_initial_schema.sql`.

1. Create the D1 database in the Cloudflare account:

   ```bash
   cd worker
   npx wrangler d1 create nexora-db --update-config --binding DB
   ```

2. In the generated `[[d1_databases]]` block in `worker/wrangler.toml`, add:

   ```toml
   migrations_dir = "../database/migrations"
   ```

   Keep the real `database_id` returned by Wrangler. Never commit credentials or placeholder IDs.

3. Apply the migration:

   ```bash
   npm run db:migrate:remote
   ```

For local development, run `npm run db:migrate:local` instead. Wrangler's D1 binding supports a custom migration directory for this repository layout.

## Schema areas

- `users`, `otp_challenges`, `user_sessions`: optional accounts, OTP challenge state and hashed session tokens. Guest browsing remains independent.
- `admin_users`, `admin_audit_logs`: separate administrator grants and traceable administrative actions. No admin is seeded automatically.
- `products`, `product_sources`: product catalogue and source evidence.
- `deals`, `price_history`: verified merchant offers and historical prices.
- `notification_consents`: channel- and purpose-specific opt-in/revocation records.

## Data integrity and security rules

- OTP plaintext values must never be stored; `code_hash` must be a keyed hash and challenge expiry/attempt limits must be enforced by server code.
- Session tokens must be random opaque values; only token hashes are stored.
- Admin grants are separate from normal user registration and must be changed only by a protected server-side process.
- Public product endpoints return only published and verified products checked within 90 days.
- Public deal endpoints return only published and verified deals checked within 24 hours, and only when their related product data is also fresh.
- Date/time fields must be stored as ISO 8601 UTC strings so freshness and active-window comparisons are consistent.
- Product and deal records retain HTTPS source URLs and verification timestamps.
- Prices are stored as integer paise to avoid floating-point currency errors.
- Notification consent is explicit, channel-specific, purpose-specific and revocable.

No sample users, OTPs, admin accounts, product or deal records are inserted by this migration. No OTP or notification provider is activated by the schema.
