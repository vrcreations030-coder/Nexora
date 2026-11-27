import { useState } from "react";
import {
  ArrowRight,
  Menu,
  Search,
  X
} from "lucide-react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="NEXORA home">
          <span className="brand-mark">N</span>
          <span>NEXORA</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
          <a href="#deals" onClick={() => setMenuOpen(false)}>Deals</a>
          <a href="#compare" onClick={() => setMenuOpen(false)}>Compare</a>
          <a href="#insights" onClick={() => setMenuOpen(false)}>Insights</a>
        </nav>

        <div className="header-actions">
          <button className="icon-button" aria-label="Search">
            <Search size={19} />
          </button>

          <button className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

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
            <a href="#deals" className="primary-button">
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
        </div>
      </section>

      <section className="platform-section" id="deals">
        <div className="section-heading">
          <span className="section-kicker">BUILT FOR SMARTER DECISIONS</span>
          <h2>One platform. Endless possibilities.</h2>
          <p>
            Your technology discovery journey starts here.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card" id="compare">
            <span className="feature-number">01</span>
            <h3>Smart Discovery</h3>
            <p>Explore technology products across categories.</p>
          </article>

          <article className="feature-card">
            <span className="feature-number">02</span>
            <h3>Verified Deals</h3>
            <p>Find valuable offers backed by source evidence.</p>
          </article>

          <article className="feature-card">
            <span className="feature-number">03</span>
            <h3>Product Intelligence</h3>
            <p>Compare specifications and buying options.</p>
          </article>

          <article className="feature-card" id="insights">
            <span className="feature-number">04</span>
            <h3>AI Shopping Advisor</h3>
            <p>Make informed decisions with intelligent guidance.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <span>NEXORA <span className="footer-muted">by BASARI</span></span>
        <span>Technology. Decoded.</span>
      </footer>
    </main>
  );
}

export default App;

