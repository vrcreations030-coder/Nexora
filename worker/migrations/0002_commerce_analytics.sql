PRAGMA foreign_keys = ON;

-- Expand NEXORA beyond technology while keeping category slugs stable.
INSERT OR IGNORE INTO categories (id, slug, name, description, sort_order) VALUES
  ('cat_laptops', 'laptops', 'Laptops', 'Laptops for work, study, gaming and creation', 5),
  ('cat_fashion', 'fashion', 'Fashion & Winter Wear', 'Clothing, jackets, jeans and seasonal fashion', 6),
  ('cat_footwear', 'footwear', 'Shoes & Sneakers', 'Sneakers, casual shoes and everyday footwear', 7),
  ('cat_beauty', 'beauty', 'Beauty & Skincare', 'Skincare, makeup and personal care', 8),
  ('cat_wearables', 'wearables', 'Smartwatches & Wearables', 'Smartwatches, fitness bands and wearables', 9),
  ('cat_tablets', 'tablets', 'Tablets', 'Tablets and related accessories', 10),
  ('cat_home', 'home-appliances', 'Home Appliances', 'Useful appliances and home essentials', 11),
  ('cat_gaming', 'gaming', 'Gaming', 'Gaming devices, peripherals and accessories', 12),
  ('cat_lifestyle', 'lifestyle', 'Lifestyle & Everyday', 'Useful everyday and lifestyle products', 13);

CREATE TABLE IF NOT EXISTS content_posts (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT REFERENCES categories(slug),
  post_type TEXT NOT NULL DEFAULT 'deal' CHECK (post_type IN ('deal','roundup','buying_guide','launch')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','pending_review','published','archived')),
  source_count INTEGER NOT NULL DEFAULT 0 CHECK (source_count >= 0),
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_content_posts_status_date ON content_posts(status, published_at DESC);

-- Events are recorded only by trusted server-side routes; no client-supplied totals.
CREATE TABLE IF NOT EXISTS engagement_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (event_type IN ('view','share','save','outbound_click')),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('product','deal','post')),
  entity_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_engagement_entity_time ON engagement_events(entity_type, entity_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_engagement_type_time ON engagement_events(event_type, occurred_at DESC);

CREATE TABLE IF NOT EXISTS source_checks (
  id TEXT PRIMARY KEY,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('product','deal')),
  entity_id TEXT NOT NULL,
  result TEXT NOT NULL CHECK (result IN ('verified','changed','unavailable','rejected')),
  checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_source_checks_recent ON source_checks(checked_at DESC);
