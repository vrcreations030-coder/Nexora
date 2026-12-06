PRAGMA foreign_keys = ON;

-- One product can have independently verified offers from many retailers.
CREATE TABLE IF NOT EXISTS retailer_offers (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  retailer_name TEXT NOT NULL,
  retailer_product_id TEXT,
  current_price_inr INTEGER CHECK (current_price_inr IS NULL OR current_price_inr >= 0),
  original_price_inr INTEGER CHECK (original_price_inr IS NULL OR original_price_inr >= 0),
  product_url TEXT NOT NULL,
  affiliate_url TEXT,
  image_url TEXT,
  availability TEXT NOT NULL DEFAULT 'unknown' CHECK (availability IN ('in_stock','out_of_stock','preorder','unknown')),
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected')),
  publish_status TEXT NOT NULL DEFAULT 'draft' CHECK (publish_status IN ('draft','published','archived')),
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (product_url LIKE 'https://%'),
  CHECK (affiliate_url IS NULL OR affiliate_url LIKE 'https://%'),
  CHECK (verification_status != 'verified' OR verified_at IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS idx_retailer_offers_product ON retailer_offers(product_id, publish_status, verification_status, current_price_inr);
CREATE INDEX IF NOT EXISTS idx_retailer_offers_retailer ON retailer_offers(retailer_name, updated_at DESC);
