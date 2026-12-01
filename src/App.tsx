import { useEffect, useMemo, useState } from "react";
import { ApiClientError, getDeals, getProducts } from "./lib/api";
import type { Deal, Product } from "./types/catalogue";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  BrainCircuit,
  Camera,
  Cable,
  ChevronDown,
  CircleDollarSign,
  Gamepad2,
  GitCompareArrows,
  Headphones,
  Heart,
  Laptop,
  Menu,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Speaker,
  Tablet,
  Tag,
  TrendingDown,
  Tv,
  UserRound,
  Watch,
  X,
  Zap
} from "lucide-react";

const productCategories = [
  { name: "Smartphones", description: "Latest phones and flagship devices", icon: Smartphone },
  { name: "Laptops", description: "Workstations, notebooks and ultrabooks", icon: Laptop },
  { name: "Tablets", description: "Powerful portable screens", icon: Tablet },
  { name: "Smart TVs", description: "Entertainment and home cinema", icon: Tv },
  { name: "Smartwatches", description: "Wearables and fitness technology", icon: Watch },
  { name: "Audio & Earbuds", description: "Earbuds, headphones and speakers", icon: Headphones },
  { name: "Cameras", description: "Photography and creator gear", icon: Camera },
  { name: "Gaming", description: "Consoles, gaming PCs and accessories", icon: Gamepad2 },
  { name: "Speakers", description: "Portable and home audio", icon: Speaker },
  { name: "Accessories", description: "Chargers, cables and essentials", icon: Cable }
];

const platformLinks = [
  { label: "Discover", href: "#discover", icon: Sparkles },
  { label: "Deals & Offers", href: "#deals", icon: Tag },
  { label: "Compare Products", href: "#compare", icon: GitCompareArrows },
  { label: "Price Tracker", href: "#price-tracker", icon: TrendingDown },
  { label: "AI Shopping Advisor", href: "#advisor", icon: BrainCircuit },
  { label: "Tech Insights", href: "#insights", icon: BookOpen }
];

function formatRupees(pricePaise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(pricePaise / 100);
}

const dealHighlights = [
  {
    number: "01",
    title: "Today's Deals",
    description: "Explore currently verified technology offers.",
    icon: Tag,
    href: "#deals"
  },
  {
    number: "02",
    title: "Sale Radar",
    description: "Keep an eye on noteworthy sale opportunities.",
    icon: TrendingDown,
    href: "#sale-radar"
  },
  {
    number: "03",
    title: "Price Intelligence",
    description: "Understand product prices and price movements.",
    icon: BarChart3,
    href: "#price-tracker"
  }
];

function App() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [catalogueProducts, setCatalogueProducts] = useState<Product[]>([]);
  const [catalogueLoading, setCatalogueLoading] = useState(false);
  const [catalogueError, setCatalogueError] = useState<string | null>(null);
  const [verifiedDeals, setVerifiedDeals] = useState<Deal[]>([]);
  const [dealsLoading, setDealsLoading] = useState(true);
  const [dealsError, setDealsError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    getDeals(4)
      .then((page) => {
        if (isActive) setVerifiedDeals(page.items);
      })
      .catch((error: unknown) => {
        if (isActive) {
          setDealsError(
            error instanceof ApiClientError && error.code === "API_NOT_CONFIGURED"
              ? "Verified deals will appear after the live catalogue API is connected."
              : "Verified deals could not be loaded right now."
          );
        }
      })
      .finally(() => {
        if (isActive) setDealsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const query = searchQuery.trim();

    if (query.length < 2) {
      setCatalogueProducts([]);
      setCatalogueError(null);
      setCatalogueLoading(false);
      return;
    }

    let isActive = true;
    const timer = window.setTimeout(async () => {
      setCatalogueLoading(true);
      setCatalogueError(null);

      try {
        const page = await getProducts({ query, limit: 6 });
        if (isActive) setCatalogueProducts(page.items);
      } catch (error) {
        if (isActive) {
          setCatalogueProducts([]);
          setCatalogueError(
            error instanceof ApiClientError && error.code === "API_NOT_CONFIGURED"
              ? "Live product search will be available after the catalogue API is connected."
              : "Verified products could not be loaded right now."
          );
        }
      } finally {
        if (isActive) setCatalogueLoading(false);
      }
    }, 300);

    return () => {
      isActive = false;
      window.clearTimeout(timer);
    };
  }, [searchQuery]);

  const searchItems = useMemo(() => {
    const allItems = [
      ...productCategories.map((item) => ({
        name: item.name,
        href: "#categories",
        type: "Product category"
      })),
      ...platformLinks.map((item) => ({
        name: item.label,
        href: item.href,
        type: "Platform"
      }))
    ];

    const query = searchQuery.trim().toLowerCase();

    if (!query) return allItems.slice(0, 6);

    return allItems.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  function closeNavigation() {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }

  function openSearch() {
    closeNavigation();
    setSearchOpen(true);
  }

  return (
    <main className="app-shell">
      <div className="announcement-bar">
        <span className="announcement-indicator" />
        <span>THE FUTURE OF SMARTER TECH DISCOVERY</span>
        <span className="announcement-divider">/</span>
        <span className="announcement-highlight">EXPLORE NEXORA</span>
      </div>

      <header className="site-header">
        <a
          className="brand"
          href="/"
          aria-label="NEXORA home"
          onClick={closeNavigation}
        >
          <span className="brand-mark">N</span>
          <span className="brand-name">NEXORA</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#discover" onClick={closeNavigation}>Discover</a>

          <button
            className={`nav-menu-trigger ${activeMenu === "products" ? "active" : ""}`}
            onClick={() =>
              setActiveMenu(activeMenu === "products" ? null : "products")
            }
            aria-expanded={activeMenu === "products"}
          >
            Products <ChevronDown size={14} />
          </button>

          <a href="#deals" onClick={closeNavigation}>Deals</a>
          <a href="#compare" onClick={closeNavigation}>Compare</a>
          <a href="#insights" onClick={closeNavigation}>Insights</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="Open search"
            onClick={openSearch}
          >
            <Search size={19} />
          </button>

          <a className="account-button" href="#account">
            <UserRound size={17} />
            <span>Account</span>
          </a>

          <button
            className="menu-button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setActiveMenu(null);
            }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {activeMenu === "products" && (
          <div className="mega-menu">
            <div className="mega-menu-heading">
              <div>
                <span className="section-kicker">EXPLORE THE ECOSYSTEM</span>
                <h3>Technology, all in one place.</h3>
              </div>
              <a href="#categories" onClick={closeNavigation}>
                All categories <ArrowRight size={15} />
              </a>
            </div>

            <div className="mega-menu-grid">
              {productCategories.map((category) => {
                const Icon = category.icon;

                return (
                  <a
                    className="mega-category"
                    href="#categories"
                    key={category.name}
                    onClick={closeNavigation}
                  >
                    <span className="mega-category-icon">
                      <Icon size={20} />
                    </span>
                    <span className="mega-category-copy">
                      <strong>{category.name}</strong>
                      <small>{category.description}</small>
                    </span>
                    <ArrowRight className="mega-category-arrow" size={15} />
                  </a>
                );
              })}
            </div>

            <div className="mega-menu-footer">
              <span><Sparkles size={15} /> Discover technology that fits your world.</span>
              <span>MORE CATEGORIES COMING SOON</span>
            </div>
          </div>
        )}
      </header>

      {mobileMenuOpen && (
        <nav className="mobile-navigation" aria-label="Mobile navigation">
          <a href="#discover" onClick={closeNavigation}>Discover</a>
          <a href="#categories" onClick={closeNavigation}>All Products & Categories</a>
          <a href="#deals" onClick={closeNavigation}>Deals & Offers</a>
          <a href="#sale-radar" onClick={closeNavigation}>Sale Radar</a>
          <a href="#compare" onClick={closeNavigation}>Compare Products</a>
          <a href="#price-tracker" onClick={closeNavigation}>Price Tracker</a>
          <a href="#advisor" onClick={closeNavigation}>AI Shopping Advisor</a>
          <a href="#insights" onClick={closeNavigation}>Tech Insights</a>
          <a href="#wishlist" onClick={closeNavigation}>Wishlist</a>
          <a href="#account" onClick={closeNavigation}>My Account</a>

          <button className="mobile-search-button" onClick={openSearch}>
            <Search size={17} /> Search NEXORA
          </button>
        </nav>
      )}

      {searchOpen && (
        <div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search NEXORA"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSearchOpen(false);
              setSearchQuery("");
            }
          }}
        >
          <div className="search-panel">
            <div className="search-panel-heading">
              <div>
                <span className="section-kicker">NEXORA INTELLIGENCE</span>
                <h2>What are you looking for?</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            <div className="search-input-wrap">
              <Search size={20} />
              <input
                autoFocus
                type="search"
                placeholder="Search products, categories and insights..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <span>SEARCH</span>
            </div>

            {searchQuery.trim().length >= 2 && (
              <div className="live-product-results" aria-live="polite">
                <span className="search-results-label">VERIFIED PRODUCTS</span>
                {catalogueLoading && <p className="product-search-status">Searching verified catalogue...</p>}
                {!catalogueLoading && catalogueError && (
                  <p className="product-search-status">{catalogueError}</p>
                )}
                {!catalogueLoading && !catalogueError && catalogueProducts.length === 0 && (
                  <p className="product-search-status">No verified products matched this search.</p>
                )}
                {catalogueProducts.map((product) => (
                  <a
                    className="live-product-result"
                    href={product.source_url}
                    key={product.id}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      <strong>{product.name}</strong>
                      <small>{product.brand} · {product.category}</small>
                    </span>
                    <span className="product-source-label">SOURCE ↗</span>
                  </a>
                ))}
              </div>
            )}

            <div className="search-results">
              <span className="search-results-label">
                {searchQuery ? "MATCHING RESULTS" : "POPULAR DESTINATIONS"}
              </span>

              {searchItems.length > 0 ? (
                searchItems.map((item) => (
                  <a
                    href={item.href}
                    key={`${item.type}-${item.name}`}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                  >
                    <span>{item.name}</span>
                    <small>{item.type}</small>
                    <ArrowRight size={15} />
                  </a>
                ))
              ) : (
                <p className="empty-search">
                  No matching destinations found. Try another search.
                </p>
              )}
            </div>

            <p className="search-disclaimer">
              Product matches are shown only when the connected catalogue confirms verified and recently checked data.
            </p>
          </div>
        </div>
      )}

      <section className="hero-section" id="discover">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            THE NEXT ERA OF SMARTER TECHNOLOGY
          </div>

          <h1>
            Technology.
            <br />
            <span>Decoded.</span>
          </h1>

          <p className="hero-description">
            Discover smarter technology, compare products,
            explore verified deals and make confident
            buying decisions.
          </p>

          <div className="hero-actions">
            <a href="#categories" className="primary-button">
              Explore Platform <ArrowRight size={18} />
            </a>

            <a href="#compare" className="secondary-button">
              Compare Products
            </a>
          </div>

          <div className="hero-note">
            <span>INTELLIGENCE</span>
            <span className="note-divider" />
            <span>DISCOVERY</span>
            <span className="note-divider" />
            <span>TECHNOLOGY</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="core-glow" />

          <div className="core-emblem">
            <span>N</span>
          </div>

          <div className="visual-caption">
            <span className="status-dot" />
            INTELLIGENCE ENGINE
          </div>

          <div className="floating-chip floating-chip-one">
            <Zap size={15} /> SMART DISCOVERY
          </div>

          <div className="floating-chip floating-chip-two">
            <ShieldCheck size={15} /> VERIFIED INTELLIGENCE
          </div>
        </div>
      </section>

      <section className="platform-section" id="categories">
        <div className="section-heading">
          <span className="section-kicker">EXPLORE THE TECHNOLOGY UNIVERSE</span>
          <h2>Find your next upgrade.</h2>
          <p>Explore technology across the categories that power your world.</p>
        </div>

        <div className="category-grid">
          {productCategories.map((category) => {
            const Icon = category.icon;

            return (
              <a className="category-card" href="#deals" key={category.name}>
                <span className="category-icon"><Icon size={23} /></span>
                <span className="category-card-copy">
                  <strong>{category.name}</strong>
                  <small>{category.description}</small>
                </span>
                <ArrowRight size={16} className="category-arrow" />
              </a>
            );
          })}
        </div>
      </section>

      <section className="platform-section intelligence-section" id="deals">
        <div className="section-heading">
          <span className="section-kicker">BUILT FOR SMARTER DECISIONS</span>
          <h2>Intelligence beyond shopping.</h2>
          <p>Tools designed to make technology discovery more informed.</p>
        </div>

        <div className="feature-grid">
          {dealHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <a className="feature-card" href={item.href} key={item.number}>
                <span className="feature-topline">
                  <span className="feature-number">{item.number}</span>
                  <Icon size={21} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="feature-link">Explore <ArrowRight size={15} /></span>
              </a>
            );
          })}

          <a className="feature-card advisor-card" id="advisor" href="#account">
            <span className="feature-topline">
              <span className="feature-number">04</span>
              <BrainCircuit size={21} />
            </span>
            <h3>AI Shopping Advisor</h3>
            <p>Get intelligent guidance to make more confident buying decisions.</p>
            <span className="feature-link">Discover AI <ArrowRight size={15} /></span>
          </a>
        </div>

        <div className="verified-deals-panel">
          <div className="verified-deals-heading">
            <div>
              <span className="section-kicker">LIVE CATALOGUE</span>
              <h3>Verified deals</h3>
            </div>
            <span className="verified-badge"><ShieldCheck size={14} /> SOURCE CHECKED</span>
          </div>

          {dealsLoading && <p className="deals-status">Checking the verified deals catalogue...</p>}
          {!dealsLoading && dealsError && <p className="deals-status">{dealsError}</p>}
          {!dealsLoading && !dealsError && verifiedDeals.length === 0 && (
            <p className="deals-status">No active verified deals are available right now. We will not display unverified offers.</p>
          )}

          {verifiedDeals.length > 0 && (
            <div className="verified-deal-grid">
              {verifiedDeals.map((deal) => (
                <article className="verified-deal-card" key={deal.id}>
                  <span className="deal-merchant">{deal.merchant_name}</span>
                  <h4>{deal.product_name}</h4>
                  <div className="deal-price-row">
                    <strong>{formatRupees(deal.price_paise)}</strong>
                    {deal.original_price_paise !== null && (
                      <del>{formatRupees(deal.original_price_paise)}</del>
                    )}
                  </div>
                  <small>Checked {new Date(deal.last_checked_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</small>
                  <a href={deal.offer_url} target="_blank" rel="noopener noreferrer">
                    View offer <ArrowRight size={14} />
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="insight-strip" id="compare">
        <div className="insight-strip-icon"><GitCompareArrows size={25} /></div>
        <div>
          <span className="section-kicker">MAKE EVERY DECISION COUNT</span>
          <h2>Compare smarter. Choose better.</h2>
          <p>Product comparisons and detailed buying insights are part of the NEXORA roadmap.</p>
        </div>
        <a href="#insights" className="secondary-button">
          Explore Insights <ArrowRight size={17} />
        </a>
      </section>

      <section className="platform-section tools-section" id="price-tracker">
        <div className="section-heading">
          <span className="section-kicker">YOUR PERSONAL TECH TOOLKIT</span>
          <h2>Stay ahead of every opportunity.</h2>
        </div>

        <div className="tool-grid">
          <a href="#sale-radar" className="tool-card" id="sale-radar">
            <TrendingDown size={22} />
            <strong>Sale Radar</strong>
            <span>Discover noteworthy sale opportunities.</span>
          </a>
          <a href="#price-tracker" className="tool-card">
            <CircleDollarSign size={22} />
            <strong>Price Tracker</strong>
            <span>Follow product price movements.</span>
          </a>
          <a href="#wishlist" className="tool-card" id="wishlist">
            <Heart size={22} />
            <strong>Wishlist</strong>
            <span>Keep your favourite products together.</span>
          </a>
          <a href="#account" className="tool-card">
            <Bell size={22} />
            <strong>Price Alerts</strong>
            <span>Plan future alerts and preferences.</span>
          </a>
        </div>
      </section>

      <section className="insights-section" id="insights">
        <div>
          <span className="section-kicker">KNOW MORE. CHOOSE BETTER.</span>
          <h2>Technology insights<br />for a smarter tomorrow.</h2>
          <p>Buying guides, product explainers, reviews and technology intelligence will come together here.</p>
        </div>
        <div className="insights-visual">
          <BookOpen size={42} />
          <span>THE NEXORA KNOWLEDGE HUB</span>
        </div>
      </section>

      <section className="account-section" id="account">
        <div className="account-icon"><UserRound size={24} /></div>
        <div>
          <span className="section-kicker">YOUR EXPERIENCE, YOUR CHOICE</span>
          <h2>Explore freely. Sign in when you need more.</h2>
          <p>Guest browsing remains available. Account features will be optional.</p>
        </div>
        <span className="account-note"><ShieldCheck size={16} /> OPTIONAL ACCOUNT</span>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="brand footer-brand" href="/">
              <span className="brand-mark">N</span>
              <span className="brand-name">NEXORA</span>
            </a>
            <p>Technology. Decoded.</p>
            <span className="footer-powered">Powered by BASARI</span>
            <p className="footer-tagline">Building Beyond Boundaries.</p>
          </div>

          <div className="footer-links-column">
            <strong>EXPLORE</strong>
            <a href="#categories">Products</a>
            <a href="#deals">Deals & Offers</a>
            <a href="#compare">Compare</a>
            <a href="#insights">Tech Insights</a>
          </div>

          <div className="footer-links-column">
            <strong>INTELLIGENCE</strong>
            <a href="#advisor">AI Shopping Advisor</a>
            <a href="#price-tracker">Price Tracker</a>
            <a href="#sale-radar">Sale Radar</a>
            <a href="#wishlist">Wishlist</a>
          </div>

          <div className="footer-roots">
            <span className="section-kicker">OUR ROOTS</span>
            <h3>BASARI</h3>
            <p>
              Village & Post – Basari<br />
              District – Chhatarpur<br />
              Madhya Pradesh – 471105<br />
              India
            </p>
            <span className="roots-note">Our roots. Our identity.</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NEXORA by BASARI. All rights reserved.</span>
          <span>BUILT WITH PURPOSE. DESIGNED FOR TOMORROW.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;

