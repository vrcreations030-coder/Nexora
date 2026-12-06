import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, AudioLines, BadgeCheck, BarChart3, BellRing, Bookmark, Clock3, Cpu, Filter, Headphones, Heart, Menu, Search, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Zap, X } from "lucide-react";


const categories = [
  { id: "phones", title: "Smartphones", eyebrow: "01 / POCKET POWER", description: "Find the right phone for the way you work, play and create.", image: "/images/category-smartphones.png", icon: Smartphone },
  { id: "audio", title: "Audio & earbuds", eyebrow: "02 / SOUND MATTERS", description: "Compare earbuds, neckbands and headphones with clarity.", image: "/images/category-audio.png", icon: Headphones },
  { id: "charging", title: "Charging gear", eyebrow: "03 / POWER, PRECISELY", description: "Chargers, cables and power essentials without the guesswork.", image: "/images/category-charging.png", icon: Zap },
  { id: "accessories", title: "Accessories", eyebrow: "04 / THE EXTRAS", description: "Useful everyday tech, chosen with the details in view.", image: "/images/category-accessories.png", icon: ShoppingBag },
];
const intents = ["Best phone under ₹30,000", "ANC earbuds under ₹2,000", "Fast charger for my phone", "Best neckband for calls"];
const principles = [
  { n: "01", icon: BadgeCheck, title: "Evidence before hype", text: "Specifications, prices and availability should be traceable to a source — never filled in just to complete a card." },
  { n: "02", icon: BarChart3, title: "Compare what matters", text: "Put the important differences side by side, from battery and display to codec support and charging." },
  { n: "03", icon: BellRing, title: "Know when prices move", text: "Follow a product and get an alert when a verified price crosses the target you choose." },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [products, setProducts] = useState<Array<{id:string;slug:string;name:string;brand:string|null;category:string;short_description:string|null;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;source_url:string|null;affiliate_url:string|null;verified_at:string|null}>>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [deals, setDeals] = useState<Array<{id:string;title:string;description:string|null;product_name:string|null;merchant_name:string;offer_url:string;affiliate_url:string|null;current_price_inr:number|null;original_price_inr:number|null;verified_at:string}>>([]);
  useEffect(() => {
    const controller = new AbortController();
    const loadDeals = async () => {
      try {
        const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
        const response = await fetch(base + "/api/v1/deals?limit=6", { signal: controller.signal, headers: { Accept: "application/json" } });
        if (!response.ok) return;
        const payload = await response.json();
        if (payload.success === true && Array.isArray(payload.data)) setDeals(payload.data);
      } catch { /* No live source connection yet; do not substitute sample offers. */ }
    };
    void loadDeals();
    return () => controller.abort();
  }, []);
  const visibleCategories = categories.filter((c) => activeCategory === "all" || c.id === activeCategory);
  const submitSearch = async (value: string) => {
    const clean = value.trim();
    if (!clean) { setNotice("Type what you are looking for — for example, best phone under ₹30,000."); return; }
    setQuery(clean);
    setSearching(true);
    setHasSearched(true);
    setNotice("");
    setProducts([]);
    try {
      const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
      const response = await fetch(base + "/api/v1/products?q=" + encodeURIComponent(clean) + "&limit=24", { headers: { Accept: "application/json" } });
      const payload = await response.json();
      if (!response.ok || payload.success !== true || !Array.isArray(payload.data)) {
        throw new Error(payload.error?.message ?? "Catalogue service is not available yet.");
      }
      setProducts(payload.data);
      if (payload.data.length === 0) setNotice("No verified products match this search yet. We only show products after source verification.");
    } catch {
      setNotice("Live catalogue is not connected yet. The search interface is ready; D1 and verified product sources still need to be connected.");
    } finally {
      setSearching(false);
      document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
    }
  };
  const toggleSaved = (id: string) => setSaved((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  const compareProducts = products.filter((product) => compareIds.includes(product.id));
  return <main className={"site"}>
    <div className={"announcement"}><span className={"pulse"}/> TECHNOLOGY, WITH THE DETAILS IN FOCUS <span className={"announceRight"}>BUILT IN INDIA · BY BASARI</span></div>
    <header className={"header"}>
      <a className={"brand"} href="#"><span className={"brandMark"}><Cpu size={22}/></span><span className={"brandWord"}>NEXORA<small>TECHNOLOGY. DECODED.</small></span></a>
      <nav className={mobileMenu ? "navOpen" : "nav"}><a href="#discover" onClick={() => setMobileMenu(false)}>Discover</a><a href="#intelligence" onClick={() => setMobileMenu(false)}>Intelligence</a><a href="#deals" onClick={() => setMobileMenu(false)}>Deals radar</a><a href="#method" onClick={() => setMobileMenu(false)}>Our method</a></nav>
      <div className={"headerActions"}><button className={"iconButton"} onClick={() => setNotice(saved.length ? saved.length + " category shortcuts saved in this preview." : "Your saved list is empty in this preview.")} aria-label="Saved categories"><Bookmark size={17}/><span>{saved.length}</span></button><a className={"headerCta"} href="#discover">Explore tech <ArrowUpRight size={15}/></a><button className={"menuButton"} onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button></div>
    </header>
    <section className={"hero"}>
      <img className={"heroImage"} src="/images/nexora-hero.png" alt="Premium consumer technology products in a dark sapphire studio"/>
      <div className={"heroVeil"}/>
      <div className={"heroContent"}><div className={"eyebrow"}><span className={"eyebrowLine"}/> THE SMARTER WAY TO CHOOSE TECH <span className={"eyebrowNo"}>Nº 001</span></div><h1>Buy better.<br/><em>Know why.</em></h1><p className={"heroLead"}>A clearer way to discover, compare and track the technology you actually need. Less noise. More signal.</p>
        <form className={"searchBox"} onSubmit={(e) => { e.preventDefault(); submitSearch(query); }}><Search size={19}/><input aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What are you looking for today?"/><button type="submit">Find my tech <ArrowUpRight size={16}/></button></form>
        <div className={"heroMeta"}><span><ShieldCheck size={14}/> Evidence-led discovery</span><span><BarChart3 size={14}/> Clear comparisons</span><span><BellRing size={14}/> Price-watch ready</span></div>
      </div>
      <div className={"heroAside"}><span>THE NEXORA STANDARD</span><b>Clarity is<br/>a feature.</b><i>01 — 04</i></div><a className={"scrollCue"} href="#discover"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
    </section>
    <section className={"trustStrip"}><div><span>01</span>NO MADE-UP SPECS</div><div><span>02</span>TRANSPARENT AFFILIATE LINKS</div><div><span>03</span>SHOPPER-FIRST COMPARISONS</div><div><span>04</span>INDIA-FOCUSED DISCOVERY</div></section>
    <section className={"discover"} id="discover">
      <div className={"sectionTop"}><div><p className={"kicker"}>THE CATALOGUE / 01</p><h2>Find your next <em>essential.</em></h2><p className={"sectionLead"}>Start with what you need. We’ll help you make sense of the details.</p></div><span className={"sectionMark"}>N / 01</span></div>
      <div className={"filterBar"}><span><Filter size={14}/> BROWSE BY CATEGORY</span><div>{["all", ...categories.map(c => c.id)].map((id) => <button key={id} className={activeCategory === id ? "filterActive" : ""} onClick={() => setActiveCategory(id)}>{id === "all" ? "All categories" : categories.find(c => c.id === id)?.title}</button>)}</div></div>
      <div className={"categoryGrid"}>{visibleCategories.map((c, i) => <article className={"categoryCard"} key={c.id}><div className={"categoryImageWrap"}><img src={c.image} alt={c.title} loading="lazy"/><div className={"imageShade"}/><span className={"categoryNumber"}>0{i + 1}</span><button className={saved.includes(c.id) ? "savedButton" : "saveButton"} aria-label="Save category" onClick={() => toggleSaved(c.id)}><Heart size={16} fill={saved.includes(c.id) ? "currentColor" : "none"}/></button><div className={"categoryImageTitle"}><span>{c.eyebrow}</span><h3>{c.title}</h3></div></div><div className={"categoryInfo"}><p>{c.description}</p><button onClick={() => { setActiveCategory(c.id); setNotice(c.title + ": verified product listings will appear once catalogue sources are connected."); }}>Explore category <ArrowUpRight size={15}/></button></div></article>)}</div>
      {searching && <div className={"notice"} role="status">Checking verified catalogue sources…</div>}
      {hasSearched && !searching && products.length > 0 && <section className={"resultsPanel"} aria-live="polite"><div className={"resultsHeading"}><div><p className={"kicker"}>VERIFIED MATCHES</p><h3>Search results</h3></div><span>{products.length} products</span></div><div className={"resultsGrid"}>{products.map((product) => <article className={"resultCard"} key={product.id}><div className={"resultImage"}>{product.image_url ? <img src={product.image_url} alt={product.name} loading="lazy"/> : <Smartphone size={28}/>}</div><div className={"resultDetails"}><span>{product.brand ?? product.category}</span><h4>{product.name}</h4><p>{product.short_description ?? "Verified product listing"}</p><div className={"resultMeta"}>{product.price_inr === null ? "Price not supplied" : "₹" + product.price_inr.toLocaleString("en-IN")} · {product.availability.replaceAll("_"," ")}</div><small><BadgeCheck size={12}/> Source checked {product.verified_at ? new Date(product.verified_at).toLocaleDateString("en-IN") : "date unavailable"}</small>{product.source_url && <a href={product.source_url} target="_blank" rel="noreferrer">View source ↗</a>}{product.affiliate_url && <a href={product.affiliate_url} target="_blank" rel="sponsored nofollow noreferrer">Affiliate link · disclosed ↗</a>}</div><button className={"compareToggle"} onClick={() => setCompareIds(old => old.includes(product.id) ? old.filter(id => id !== product.id) : old.length < 3 ? [...old, product.id] : old)}>{compareIds.includes(product.id) ? "Added to compare ✓" : "Add to compare +"}</button></article>)}</div></section>}
      {notice && <div className={"notice"} role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
      {compareIds.length > 0 && <div className={"compareTray"}><span>{compareIds.length} of 3 products selected</span><button disabled={compareIds.length < 2} onClick={() => document.getElementById("compare-results")?.scrollIntoView({behavior:"smooth"})}>Compare now</button><button onClick={() => setCompareIds([])}>Clear</button></div>}
      {compareProducts.length >= 2 && <section className={"comparisonPanel"} id="compare-results"><div className={"resultsHeading"}><div><p className={"kicker"}>SIDE BY SIDE</p><h3>Product comparison</h3></div><span>Only verified fields shown</span></div><div className={"comparisonTable"}><div className={"comparisonLabel"}>PRODUCT</div>{compareProducts.map(p => <b key={p.id}>{p.name}</b>)}<div className={"comparisonLabel"}>BRAND</div>{compareProducts.map(p => <span key={p.id}>{p.brand ?? "Not supplied"}</span>)}<div className={"comparisonLabel"}>CATEGORY</div>{compareProducts.map(p => <span key={p.id}>{p.category}</span>)}<div className={"comparisonLabel"}>CURRENT PRICE</div>{compareProducts.map(p => <span key={p.id}>{p.price_inr === null ? "Not supplied" : "₹" + p.price_inr.toLocaleString("en-IN")}</span>)}<div className={"comparisonLabel"}>AVAILABILITY</div>{compareProducts.map(p => <span key={p.id}>{p.availability.replaceAll("_"," ")}</span>)}<div className={"comparisonLabel"}>VERIFIED SOURCE</div>{compareProducts.map(p => <span key={p.id}>{p.source_url ? <a href={p.source_url} target="_blank" rel="noreferrer">{p.source_name ?? "Open source"} ↗</a> : "Not supplied"}</span>)}</div></section>}
      <div className={"intentBlock"}><div><p className={"kicker"}>NOT SURE WHERE TO START?</p><h3>Try a smarter <em>search.</em></h3></div><div>{intents.map(item => <button key={item} onClick={() => submitSearch(item)}>{item}<ArrowUpRight size={13}/></button>)}</div></div>
    </section>
    <section className={"intelligence"} id="intelligence"><div className={"intelVisual"}><div className={"orbit"}/><div className={"orbitTwo"}/><div className={"intelCore"}><Sparkles size={34}/><span>NEXORA<br/>INTELLIGENCE</span></div><div className={"floatTag"}><i/> VERIFIED DATA FIRST</div><div className={"floatMetric"}><span>THE SIGNAL</span><b>Clarity over clutter.</b></div></div>
      <div className={"intelCopy"}><p className={"kicker"}>SHOPPING INTELLIGENCE / 02</p><h2>Technology is complex.<br/><em>Your decision shouldn’t be.</em></h2><p>We’re building a practical toolkit around the questions that matter: what’s worth buying, what’s genuinely different, and when the price makes sense.</p><div className={"featureList"}>{principles.map(p => { const Icon = p.icon; return <div className={"feature"} key={p.n}><span>{p.n}</span><i><Icon size={17}/></i><div><h3>{p.title}</h3><p>{p.text}</p></div></div>; })}</div></div>
    </section>
    <section className={"dealsSection"} id="deals"><div className={"dealsPanel"}><div className={"dealsCopy"}><p className={"kicker"}>THE DEALS RADAR / 03</p><h2>Good deals.<br/><em>Not just red tags.</em></h2><p>Price drops mean little without context. NEXORA is being built to surface traceable offers, clear terms and the details behind every deal.</p><a href="#method">How we verify offers <ArrowUpRight size={15}/></a></div><div className={"radarVisual"}><div className={"radarCircle"}><span/><i/><i/><i/><b><AudioLines size={24}/></b></div><div className={"radarCaption"}><span>VERIFIED DEALS · LIVE FEED</span><b><i/> {deals.length ? deals.length + " verified offers available" : "WAITING FOR VERIFIED SOURCES"}</b></div>{deals.length > 0 && <div className={"liveDeals"}>{deals.map(deal => <article key={deal.id}><span>{deal.merchant_name}</span><b>{deal.title}</b><small>{deal.current_price_inr === null ? "Price not supplied" : "₹" + deal.current_price_inr.toLocaleString("en-IN")}</small><a href={deal.offer_url} target="_blank" rel="noreferrer">View offer ↗</a></article>)}</div>}</div></div></section>
    <section className={"methodSection"} id="method"><div className={"methodHead"}><p className={"kicker"}>THE NEXORA PROMISE / 04</p><h2>Trust is built into<br/><em>the experience.</em></h2><p>We’d rather show what we know — and what we don’t — than dress an unverified claim as a recommendation.</p></div><div className={"methodPoints"}><div><ShieldCheck/><b>Source-aware information</b><span>Product claims need a source and a freshness check.</span></div><div><BadgeCheck/><b>Clear commercial labels</b><span>Affiliate and sponsored placements will be disclosed.</span></div><div><Clock3/><b>Freshness matters</b><span>Prices and availability must carry a checked-at context.</span></div></div></section>
    <section className={"disclosureSection"} id="disclosures"><p className={"kicker"}>TRANSPARENCY / BEFORE YOU BUY</p><h2>Clear about how we work.</h2><div><article><b>Affiliate links</b><p>Some links may earn NEXORA a commission if you purchase, at no additional cost to you. Affiliate relationships will be clearly labelled.</p></article><article><b>Sponsored placements</b><p>Paid placements will be identified as sponsored. Commercial relationships will not be presented as independent verification.</p></article><article><b>Prices and alerts</b><p>Prices and availability can change. Listings must show their source and verification time. WhatsApp alerts will require explicit opt-in and support STOP to unsubscribe.</p></article></div></section>
    <section className={"newsletter"}><div><p className={"kicker"}>STAY IN THE LOOP</p><h2>Less noise. <em>More signal.</em></h2><p>Price alerts and deal updates will be opt-in only. No surprise messages.</p></div><a href="#discover">Explore NEXORA <ArrowUpRight size={16}/></a></section>
    <footer className={"footer"}><div className={"footerTop"}><div className={"footerBrand"}><a className={"brand"} href="#"><span className={"brandMark"}><Cpu size={22}/></span><span className={"brandWord"}>NEXORA<small>TECHNOLOGY. DECODED.</small></span></a><p>Shopping intelligence for people who want to choose well — not just scroll longer.</p><span>A BASARI INITIATIVE</span></div><div className={"footerCol"}><b>EXPLORE</b><a href="#discover">Smartphones</a><a href="#discover">Audio & earbuds</a><a href="#discover">Charging gear</a><a href="#discover">Accessories</a></div><div className={"footerCol"}><b>INTELLIGENCE</b><a href="#intelligence">How comparisons work</a><a href="#deals">Deals radar</a><a href="#method">Our verification approach</a><a href="#disclosures">Affiliate disclosure</a></div><div className={"footerCol"}><b>COMPANY</b><span>BASARI</span><span>Village Post Basari</span><span>District Chhatarpur</span><span>Madhya Pradesh 471105, India</span></div></div><div className={"footerBottom"}><span>© 2026 NEXORA · BY BASARI</span><span>BUILT FOR BETTER TECH DECISIONS ✳</span><a href="#top" onClick={e => {e.preventDefault();window.scrollTo({top:0,behavior:"smooth"});}}>BACK TO TOP ↑</a></div></footer>
  </main>;
}