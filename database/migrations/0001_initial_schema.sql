PRAGMA foreign_keys = ON;

-- Product catalogue. Only verified, published records are exposed publicly.
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  specifications_json TEXT NOT NULL DEFAULT '{}',
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (verification_status IN ('pending', 'verified', 'rejected', 'expired')),
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  verified_at TEXT,
  data_checked_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_public_category
  ON products(status, verification_status, category);
CREATE INDEX IF NOT EXISTS idx_products_updated
  ON products(updated_at DESC);

-- Keep a traceable record of the sources used to verify product facts.
CREATE TABLE IF NOT EXISTS product_sources (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  evidence_note TEXT,
  checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_product_sources_product
  ON product_sources(product_id, checked_at DESC);

-- Deals are not public until their source and price have been verified.
CREATE TABLE IF NOT EXISTS deals (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  merchant_name TEXT NOT NULL,
  price_paise INTEGER NOT NULL CHECK (price_paise > 0),
  original_price_paise INTEGER CHECK (
    original_price_paise IS NULL OR original_price_paise >= price_paise
  ),
  currency TEXT NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  offer_url TEXT NOT NULL,
  source_url TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (verification_status IN ('pending', 'verified', 'rejected', 'expired')),
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  starts_at TEXT,
  ends_at TEXT,
  verified_at TEXT,
  last_checked_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_deals_public
  ON deals(status, verification_status, starts_at, ends_at);
CREATE INDEX IF NOT EXISTS idx_deals_product
  ON deals(product_id, created_at DESC);

-- Historical prices support price intelligence and future charts.
CREATE TABLE IF NOT EXISTS price_history (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  merchant_name TEXT NOT NULL,
  price_paise INTEGER NOT NULL CHECK (price_paise > 0),
  currency TEXT NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  source_url TEXT NOT NULL,
  observed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_price_history_product_time
  ON price_history(product_id, observed_at DESC);

-- Notification consent is explicit, channel-specific and auditable.
CREATE TABLE IF NOT EXISTS notification_consents (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('whatsapp', 'email', 'sms')),
  purpose TEXT NOT NULL,
  is_opted_in INTEGER NOT NULL DEFAULT 0 CHECK (is_opted_in IN (0, 1)),
  consent_text_version TEXT NOT NULL,
  consented_at TEXT,
  revoked_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, channel, purpose)
);

CREATE INDEX IF NOT EXISTS idx_notification_consents_user
  ON notification_consents(user_id, channel);

-- Security-relevant administrative actions must be traceable.
CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  metadata_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_created
  ON admin_audit_logs(created_at DESC);
