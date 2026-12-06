import { useEffect, useState } from "react";
import Brand3D from "./components/Brand3D";
import { Activity, ArrowDown, ArrowUpRight, AudioLines, BadgeCheck, BarChart3, BellRing, Bookmark, Clock3, Cpu, Filter, Gamepad2, Headphones, Heart, House, Menu, Search, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Tablet, Zap, X } from "lucide-react";


const categories = [
  { id: "phones", title: "Mobiles", eyebrow: "TECH / SMARTPHONES", description: "Compare popular phones, verified prices and the features that matter.", image: "/images/category-smartphones.png", icon: Smartphone },
  { id: "laptops", title: "Laptops", eyebrow: "WORK / CREATE / PLAY", description: "Find laptops for study, work, gaming and creative projects.", image: "/images/category-accessories.png", icon: Cpu },
  { id: "audio", title: "Audio & earbuds", eyebrow: "SOUND / YOUR WAY", description: "Discover earbuds, neckbands, speakers and headphones.", image: "/images/category-audio.png", icon: Headphones },
  { id: "fashion", title: "Fashion & winter wear", eyebrow: "STYLE / SEASONAL PICKS", description: "Jackets, hoodies, sweaters, jeans and everyday fashion finds.", image: "/images/category-accessories.png", icon: ShoppingBag },
  { id: "footwear", title: "Shoes & sneakers", eyebrow: "STEP INTO STYLE", description: "Explore trending sneakers, casual shoes and everyday comfort.", image: "/images/category-accessories.png", icon: ShoppingBag },
  { id: "beauty", title: "Beauty & skincare", eyebrow: "CARE / BEAUTY", description: "Discover moisturizers, winter creams, makeup and beauty picks.", image: "/images/category-accessories.png", icon: Heart },
  { id: "charging", title: "Chargers & cables", eyebrow: "POWER / ESSENTIALS", description: "Find charging gear, cables, power banks and useful add-ons.", image: "/images/category-charging.png", icon: Zap },
  { id: "wearables", title: "Smartwatches", eyebrow: "CONNECTED / EVERY DAY", description: "Compare wearables, fitness bands and smart accessories.", image: "/images/category-smartphones.png", icon: Activity },
  { id: "tablets", title: "Tablets", eyebrow: "READ / DRAW / STREAM", description: "Browse tablets and accessories for work, learning and play.", image: "/images/category-smartphones.png", icon: Tablet },
  { id: "home", title: "Home appliances", eyebrow: "BETTER EVERYDAY", description: "Explore practical appliances and home technology.", image: "/images/category-accessories.png", icon: House },
  { id: "gaming", title: "Gaming", eyebrow: "PLAY / LEVEL UP", description: "Discover gaming gear, accessories and entertainment tech.", image: "/images/category-accessories.png", icon: Gamepad2 },
  { id: "accessories", title: "Accessories", eyebrow: "THE FINISHING TOUCH", description: "Useful everyday accessories and lifestyle essentials.", image: "/images/category-accessories.png", icon: ShoppingBag },
]
const intents = ["Best phone under ₹30,000", "Winter jackets under ₹1,500", "Trending sneakers under ₹2,000", "Moisturizer for winter under ₹500", "ANC earbuds under ₹2,000", "Best lipstick under ₹400"];
const categoryApiSlugs: Record<string, string> = { phones: "smartphones", laptops: "laptops", audio: "audio", fashion: "fashion", footwear: "footwear", beauty: "beauty", charging: "charging", wearables: "wearables", tablets: "tablets", home: "home-appliances", gaming: "gaming", accessories: "accessories" };
const principles = [
  { n: "01", icon: BadgeCheck, title: "Evidence before hype", text: "Specifications, prices and availability should be traceable to a source — never filled in just to complete a card." },
  { n: "02", icon: BarChart3, title: "Compare what matters", text: "Put the important differences side by side, from battery and display to codec support and charging." },
  { n: "03", icon: BellRing, title: "Know when prices move", text: "Follow a product and get an alert when a verified price crosses the target you choose." },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [products, setProducts] = useState<Array<{id:string;slug:string;name:string;brand:string|null;category:string;short_description:string|null;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;source_url:string|null;affiliate_url:string|null;verified_at:string|null}>>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [deals, setDeals] = useState<Array<{id:string;title:string;description:string|null;product_name:string|null;merchant_name:string;offer_url:string;affiliate_url:string|null;current_price_inr:number|null;original_price_inr:number|null;image_url:string|null;verified_at:string}>>([]);
  const [trendingProducts, setTrendingProducts] = useState<Array<{id:string;slug:string;name:string;brand:string|null;category:string;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;affiliate_url:string|null;verified_at:string|null}>>([]);
  const [selectedOfferProduct, setSelectedOfferProduct] = useState<{slug:string;name:string} | null>(null);
  const [retailerOffers, setRetailerOffers] = useState<Array<{id:string;retailer_name:string;current_price_inr:number|null;original_price_inr:number|null;product_url:string;affiliate_url:string|null;image_url:string|null;availability:string;verified_at:string}>>([]);
  const [offersLoading, setOffersLoading] = useState(false);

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
    const loadTrending = async () => {
      try {
        const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
        const response = await fetch(base + "/api/v1/products?limit=8&sort=newest", { signal: controller.signal, headers: { Accept: "application/json" } });
        if (!response.ok) return;
        const payload = await response.json();
        if (payload.success === true && Array.isArray(payload.data)) setTrendingProducts(payload.data);
      } catch { /* Empty until verified product feeds are connected. */ }
    };
    void loadTrending();
    void loadDeals();
    return () => controller.abort();
  }, []);
  const visibleCategories = categories.filter((c) => activeCategory === "all" || c.id === activeCategory);
  const submitSearch = async (value: string, categoryId?: string) => {
    const clean = value.trim();
    if (!clean) { setNotice("Type what you are looking for — for example, best phone under ₹30,000."); return; }
    setQuery(clean);
    setSearching(true);
    setHasSearched(true);
    setNotice("");
    setProducts([]);
    try {
      const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
      const params = new URLSearchParams({ q: clean, limit: "24", sort: sortOrder });
      const selectedCategory = categoryId ?? (activeCategory === "all" ? "" : activeCategory);
      if (selectedCategory && categoryApiSlugs[selectedCategory]) params.set("category", categoryApiSlugs[selectedCategory]);
      const response = await fetch(base + "/api/v1/products?" + params.toString(), { headers: { Accept: "application/json" } });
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
  const openRetailerCompare = async (product: {slug:string;name:string}) => {
    setSelectedOfferProduct(product);
    setRetailerOffers([]);
    setOffersLoading(true);
    try {
      const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
      const response = await fetch(base + "/api/v1/products/" + encodeURIComponent(product.slug) + "/offers", { headers: { Accept: "application/json" } });
      const payload = await response.json();
      if (!response.ok || payload.success !== true || !Array.isArray(payload.data)) throw new Error("Retailer comparison is not connected yet.");
      setRetailerOffers(payload.data);
    } catch {
      setNotice("Multi-store comparison will appear when verified retailer offers and the D1 database are connected.");
    } finally {
      setOffersLoading(false);
      document.getElementById("retailer-comparison")?.scrollIntoView({behavior:"smooth",block:"center"});
    }
  };
  const toggleSaved = (id: string) => setSaved((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  const compareProducts = products.filter((product) => compareIds.includes(product.id));
  const heroProducts = [
    ...trendingProducts.map((p) => ({ id: "trend-" + p.id, name: p.name, image: p.image_url, price: p.price_inr, store: p.source_name ?? "Verified listing", slug: p.slug })),
    ...deals.map((d) => ({ id: "deal-" + d.id, name: d.product_name ?? d.title, image: d.image_url, price: d.current_price_inr, store: d.merchant_name, slug: "" }))
  ].filter((p) => p.image);
  return <main className={"site"}>
    <div className="trendTicker" aria-label="Popular shopping searches"><div className="tickerLead"><span className="tickerPulse"/> SHOPPING INSPIRATION</div><div className="tickerTrack"><div className="tickerItems">{["Winter jackets & hoodies","Budget smartphones","Trending sneakers","Winter skincare","Wireless earbuds","Laptop launch watch","Beauty & makeup","Winter jackets & hoodies","Budget smartphones","Trending sneakers","Winter skincare","Wireless earbuds","Laptop launch watch","Beauty & makeup"].map((item,i)=><button key={item+"-"+i} onClick={()=>submitSearch(item)}><b>{String(i+1).padStart(2,"0")}</b>{item}<ArrowUpRight size={11}/></button>)}</div></div><span className="tickerStatus">SEARCH IDEAS</span></div>
    <header className={"header"} id="top">
      <a className={"brand"} href="#"><Brand3D size={46}/><span className={"brandWord"}>NEXORA<small>DISCOVER BETTER · SHOP SMARTER</small></span></a>
      <form className="headerSearch" onSubmit={(e)=>{e.preventDefault();submitSearch(query);}}><Search size={17}/><input aria-label="Search products and deals" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, brands, categories and deals"/><button type="submit">Search</button></form>
      <div className={"headerActions"}><button className={"iconButton"} onClick={() => setNotice(saved.length ? saved.length + " category shortcuts saved in this preview." : "Your saved list is empty in this preview.")} aria-label="Saved categories"><Bookmark size={18}/><span>{saved.length}</span><small>Saved</small></button><a className={"headerCta"} href="#deals">Hot deals <Zap size={15}/></a><button className={"menuButton"} onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button></div>
    </header>
    <nav className={mobileMenu ? "shopNav shopNavOpen" : "shopNav"} aria-label="Main shopping navigation"><div className="shopNavInner"><a className="shopNavHome" href="/">Home</a><details className="departmentsMenu"><summary>Departments <span>⌄</span></summary><div className="megaMenuPanel"><div><b>TECH & ELECTRONICS</b><a href="#categories" onClick={()=>{setActiveCategory("phones");void submitSearch("Mobiles","phones");}}>Mobiles & smartphones</a><a href="#categories" onClick={()=>{setActiveCategory("laptops");void submitSearch("Laptops","laptops");}}>Laptops & tablets</a><a href="#categories" onClick={()=>{setActiveCategory("audio");void submitSearch("Audio & earbuds","audio");}}>Audio & earbuds</a><a href="#categories" onClick={()=>{setActiveCategory("gaming");void submitSearch("Gaming","gaming");}}>Gaming & accessories</a></div><div><b>FASHION & FOOTWEAR</b><a href="#categories" onClick={()=>{setActiveCategory("fashion");void submitSearch("Men's and women's fashion","fashion");}}>Men's & women's fashion</a><a href="#categories" onClick={()=>{setActiveCategory("footwear");void submitSearch("Shoes and sneakers","footwear");}}>Shoes & sneakers</a><a href="#categories" onClick={()=>{setActiveCategory("fashion");void submitSearch("Winter wear","fashion");}}>Winter wear & essentials</a></div><div><b>BEAUTY & LIVING</b><a href="#categories" onClick={()=>{setActiveCategory("beauty");void submitSearch("Beauty and skincare","beauty");}}>Beauty & skincare</a><a href="#categories" onClick={()=>{setActiveCategory("home");void submitSearch("Home and living","home");}}>Home & living</a><a href="#categories" onClick={()=>{setActiveCategory("accessories");void submitSearch("Everyday accessories","accessories");}}>Everyday accessories</a></div><aside><span>THE NEXORA EDIT</span><strong>Find your next favourite.</strong><p>Browse curated departments and compare retailer offers.</p><a href="#discover">Explore all categories ↗</a></aside></div></details><a href="#deals">Today's Deals</a><a href="#discover">Compare Prices</a><a href="#intelligence">Price Tracker</a><a href="/launch-tracker">Launch Watch</a><span className="navSpacer"/><span className="navPromise"><ShieldCheck size={13}/> VERIFIED-FIRST SHOPPING</span></div></nav>
    <div className="category-nav" id="categories"><div className="category-nav-inner">{([["Mobiles","phones"],["Laptops","laptops"],["Men's fashion","fashion"],["Women's fashion","fashion"],["Shoes","footwear"],["Beauty","beauty"],["Audio","audio"],["Tablets","tablets"],["Home & living","home"],["Gaming","gaming"],["Wearables","wearables"],["Accessories","accessories"]] as const).map(([label,id])=><button key={label} onClick={()=>{setActiveCategory(id);void submitSearch(label,id);}}>{label}</button>)}<a href="#discover">All categories <ArrowUpRight size={13}/></a></div></div>
    <section className={"hero"}>
      <img className={"heroImage"} src="/images/nexora-hero.png" alt="Premium consumer technology products in a dark sapphire studio"/>
      <div className={"heroVeil"}/>
      <div className={"heroContent"}><div className={"eyebrow"}><span className={"eyebrowLine"}/> SMARTER SHOPPING STARTS HERE <span className={"eyebrowNo"}>INDIA / 001</span></div><h1>Discover better.<br/><em>Shop with confidence.</em></h1><p className={"heroLead"}>Explore products across technology, fashion, beauty and everyday essentials. Compare available retailer offers, review source-checked details and find value that fits your needs.</p>
        <form className={"searchBox"} onSubmit={(e) => { e.preventDefault(); submitSearch(query); }}><Search size={19}/><input aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands or categories"/><button type="submit">Explore deals <ArrowUpRight size={16}/></button></form>
        <div className={"heroMeta"}><span><ShieldCheck size={14}/> Source-checked offers</span><span><BarChart3 size={14}/> Compare retailer prices</span><span><BellRing size={14}/> Smarter price research</span></div>
      </div>
      <div className="heroProductShowcase" aria-label="Featured products auto-scrolling carousel"><div className="heroShowcaseTop"><span><i/> DISCOVERING NOW</span><small>FEATURED FINDS</small></div>{heroProducts.length ? <div className="heroProductViewport"><div className="heroProductTrack">{[...heroProducts,...heroProducts].map((product,index)=><button className="heroProductCard" key={product.id+"-"+index} onClick={()=>{setQuery(product.name);void submitSearch(product.name);}}><span className="heroProductImage"><img src={product.image!} alt={product.name} loading={index>3?"lazy":"eager"}/><i>EXPLORE</i></span><span className="heroProductDetails"><small>{product.store}</small><b>{product.name}</b><strong>{product.price === null ? "View latest price" : "₹"+product.price.toLocaleString("en-IN")}</strong></span></button>)}</div></div> : <div className="heroProductEmpty"><ShoppingBag size={27}/><b>Your next great find.</b><span>Verified product picks will animate here as retailer feeds connect.</span></div>}<div className="heroShowcaseFoot"><span>PRODUCT DISCOVERY</span><span>SCROLLING PICKS <ArrowUpRight size={12}/></span></div></div><a className={"scrollCue"} href="#discover"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
    </section>
    <section className="homeDeals" id="deals">
      <div className="homeSectionHeading"><div><span className="homeEyebrow">DEALS & OFFERS</span><h2>Offers worth <em>a closer look.</em></h2><p>Explore published offers with retailer details and the latest available source checks.</p></div><a href="#discover">Explore catalogue <ArrowUpRight size={15}/></a></div>
      {deals.length ? <div className="homeDealGrid">{deals.slice(0,8).map(deal=><article className="homeDealCard" key={deal.id}><div className="homeDealImage">{deal.image_url ? <img src={deal.image_url} alt={deal.product_name ?? deal.title}/> : <ShoppingBag size={34}/>}<span>VERIFIED OFFER</span></div><div className="homeDealInfo"><small>{deal.merchant_name}</small><h3>{deal.product_name ?? deal.title}</h3><strong>{deal.current_price_inr === null ? "Check store price" : "₹"+deal.current_price_inr.toLocaleString("en-IN")}</strong>{deal.original_price_inr !== null && deal.current_price_inr !== null && deal.original_price_inr > deal.current_price_inr && <del>₹{deal.original_price_inr.toLocaleString("en-IN")}</del>}<a href={deal.affiliate_url ?? deal.offer_url} target="_blank" rel="sponsored nofollow noreferrer">View deal <ArrowUpRight size={14}/></a></div></article>)}</div> : <div className="homeEmptyState"><ShoppingBag size={22}/><b>Your next deal discovery starts here</b><span>Verified retailer offers will appear here as catalogue and partner data becomes available.</span></div>}
    </section>
    <section className="trendingHome" id="trending">
      <div className="homeSectionHeading"><div><span className="homeEyebrow">LATEST CATALOGUE ADDITIONS</span><h2>Recently added <em>products.</em></h2><p>Browse the latest products added to our source-checked catalogue.</p></div><a href="#discover">Browse catalogue <ArrowUpRight size={15}/></a></div>
      {trendingProducts.length ? <div className="trendingProductGrid">{trendingProducts.map(product=><article className="trendingProductCard" key={product.id}><div className="trendingProductImage">{product.image_url ? <img src={product.image_url} alt={product.name}/> : <Smartphone size={34}/>}<span>JUST ADDED</span></div><div className="trendingProductInfo"><small>{product.brand ?? product.category}</small><h3>{product.name}</h3><strong>{product.price_inr === null ? "Price unavailable" : "₹"+product.price_inr.toLocaleString("en-IN")}</strong><span className="productStore">{product.source_name ?? "Verified retailer listing"}</span><button onClick={()=>void openRetailerCompare(product)}>Compare stores <ArrowUpRight size={14}/></button></div></article>)}</div> : <div className="homeEmptyState"><Activity size={22}/><b>New catalogue additions are on the way</b><span>We only publish product listings when supporting source information is available. Retailer feeds are required to populate this section.</span></div>}
    </section>
    {selectedOfferProduct && <section className="retailerComparePanel" id="retailer-comparison"><div className="homeSectionHeading"><div><span className="homeEyebrow">RETAILER PRICE COMPARISON</span><h2>{selectedOfferProduct.name}</h2><p>Review available offers for this product across participating stores.</p></div><button onClick={()=>setSelectedOfferProduct(null)}>Close</button></div>{offersLoading ? <div className="homeEmptyState">Checking verified retailer offers…</div> : retailerOffers.length ? <div className="retailerOfferList">{retailerOffers.map(offer=><article key={offer.id}><div><b>{offer.retailer_name}</b><small>Checked {new Date(offer.verified_at).toLocaleString("en-IN")}</small></div><strong>{offer.current_price_inr === null ? "Price unavailable" : "₹"+offer.current_price_inr.toLocaleString("en-IN")}</strong><span>{offer.availability.replaceAll("_"," ")}</span><a href={offer.affiliate_url ?? offer.product_url} target="_blank" rel="sponsored nofollow noreferrer">Visit store <ArrowUpRight size={14}/></a></article>)}</div> : <div className="homeEmptyState"><b>No verified retailer offers yet</b><span>As partner feeds are connected, Amazon, Flipkart, Myntra and other supported stores will appear here.</span></div>}</section>}
    <section className={"trustStrip"}><div><span>01</span>NO MADE-UP SPECS</div><div><span>02</span>TRANSPARENT AFFILIATE LINKS</div><div><span>03</span>SHOPPER-FIRST COMPARISONS</div><div><span>04</span>INDIA-FOCUSED DISCOVERY</div></section>

    <section className="seasonEdit" aria-label="Curated shopping collections"><div className="seasonEditHead"><div><span>SEASONAL & EDITORIAL PICKS</span><h2>Explore the latest <em>collections.</em></h2></div><p>Seasonal selections across technology, fashion, beauty and everyday living.</p></div><div className="seasonEditGrid"><button className="seasonTile seasonTileWinter" onClick={()=>{setActiveCategory("fashion");void submitSearch("Winter jackets hoodies sweaters and winter wear","fashion");}}><span>WINTER STYLE</span><strong>Layer up.<br/>Step out.</strong><small>Jackets · Hoodies · Shoes <ArrowUpRight size={14}/></small></button><button className="seasonTile seasonTileTech" onClick={()=>{setActiveCategory("phones");void submitSearch("Trending smartphones and gadgets","phones");}}><span>TECHNOLOGY PICKS</span><strong>Smarter tech.<br/>Better value.</strong><small>Phones · Audio · Laptops <ArrowUpRight size={14}/></small></button><button className="seasonTile seasonTileBeauty" onClick={()=>{setActiveCategory("beauty");void submitSearch("Winter skincare beauty and makeup","beauty");}}><span>BEAUTY & PERSONAL CARE</span><strong>Your daily<br/>feel-good.</strong><small>Skincare · Makeup · Care <ArrowUpRight size={14}/></small></button></div></section>
    <section className={"discover"} id="discover">
      <div className={"sectionTop"}><div><p className={"kicker"}>DISCOVER / 01</p><h2>Explore products that <em>fit your life.</em></h2><p className={"sectionLead"}>Browse by category, search for a specific product and compare the details that matter.</p></div><span className={"sectionMark"}>N / 01</span></div>
      <div className={"filterBar"}><span><Filter size={14}/> BROWSE BY CATEGORY</span><div>{["all", ...categories.map(c => c.id)].map((id) => <button key={id} className={activeCategory === id ? "filterActive" : ""} onClick={() => setActiveCategory(id)}>{id === "all" ? "All categories" : categories.find(c => c.id === id)?.title}</button>)}</div><label className={"sortControl"}>SORT <select value={sortOrder} onChange={(e) => { setSortOrder(e.target.value); if (hasSearched) void submitSearch(query); }}><option value="newest">Recently verified</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select></label></div>
      <div className={"categoryGrid"}>{visibleCategories.map((c, i) => <article className={"categoryCard"} key={c.id}><div className={"categoryImageWrap"}><img src={c.image} alt={c.title} loading="lazy"/><div className={"imageShade"}/><span className={"categoryNumber"}>0{i + 1}</span><button className={saved.includes(c.id) ? "savedButton" : "saveButton"} aria-label="Save category" onClick={() => toggleSaved(c.id)}><Heart size={16} fill={saved.includes(c.id) ? "currentColor" : "none"}/></button><div className={"categoryImageTitle"}><span>{c.eyebrow}</span><h3>{c.title}</h3></div></div><div className={"categoryInfo"}><p>{c.description}</p><button onClick={() => { setActiveCategory(c.id); void submitSearch(c.title, c.id); }}>Explore category <ArrowUpRight size={15}/></button></div></article>)}</div>
      {searching && <div className={"notice"} role="status">Checking verified catalogue sources…</div>}
      {hasSearched && !searching && products.length > 0 && <section className={"resultsPanel"} aria-live="polite"><div className={"resultsHeading"}><div><p className={"kicker"}>VERIFIED MATCHES</p><h3>Search results</h3></div><span>{products.length} products</span></div><div className={"resultsGrid"}>{products.map((product) => <article className={"resultCard"} key={product.id}><div className={"resultImage"}>{product.image_url ? <img src={product.image_url} alt={product.name} loading="lazy"/> : <Smartphone size={28}/>}</div><div className={"resultDetails"}><span>{product.brand ?? product.category}</span><h4>{product.name}</h4><p>{product.short_description ?? "Verified product listing"}</p><div className={"resultMeta"}>{product.price_inr === null ? "Price not supplied" : "₹" + product.price_inr.toLocaleString("en-IN")} · {product.availability.replaceAll("_"," ")}</div><small><BadgeCheck size={12}/> Source checked {product.verified_at ? new Date(product.verified_at).toLocaleDateString("en-IN") : "date unavailable"}</small>{product.source_url && <a href={product.source_url} target="_blank" rel="noreferrer">View source ↗</a>}{product.affiliate_url && <a href={product.affiliate_url} target="_blank" rel="sponsored nofollow noreferrer">Affiliate link · disclosed ↗</a>}</div><button className={"compareToggle"} onClick={() => setCompareIds(old => old.includes(product.id) ? old.filter(id => id !== product.id) : old.length < 3 ? [...old, product.id] : old)}>{compareIds.includes(product.id) ? "Added to compare ✓" : "Add to compare +"}</button></article>)}</div></section>}
      {notice && <div className={"notice"} role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
      {compareIds.length > 0 && <div className={"compareTray"}><span>{compareIds.length} of 3 products selected</span><button disabled={compareIds.length < 2} onClick={() => document.getElementById("compare-results")?.scrollIntoView({behavior:"smooth"})}>Compare now</button><button onClick={() => setCompareIds([])}>Clear</button></div>}
      {compareProducts.length >= 2 && <section className={"comparisonPanel"} id="compare-results"><div className={"resultsHeading"}><div><p className={"kicker"}>SIDE BY SIDE</p><h3>Product comparison</h3></div><span>Only verified fields shown</span></div><div className={"comparisonTable"}><div className={"comparisonLabel"}>PRODUCT</div>{compareProducts.map(p => <b key={p.id}>{p.name}</b>)}<div className={"comparisonLabel"}>BRAND</div>{compareProducts.map(p => <span key={p.id}>{p.brand ?? "Not supplied"}</span>)}<div className={"comparisonLabel"}>CATEGORY</div>{compareProducts.map(p => <span key={p.id}>{p.category}</span>)}<div className={"comparisonLabel"}>CURRENT PRICE</div>{compareProducts.map(p => <span key={p.id}>{p.price_inr === null ? "Not supplied" : "₹" + p.price_inr.toLocaleString("en-IN")}</span>)}<div className={"comparisonLabel"}>AVAILABILITY</div>{compareProducts.map(p => <span key={p.id}>{p.availability.replaceAll("_"," ")}</span>)}<div className={"comparisonLabel"}>VERIFIED SOURCE</div>{compareProducts.map(p => <span key={p.id}>{p.source_url ? <a href={p.source_url} target="_blank" rel="noreferrer">{p.source_name ?? "Open source"} ↗</a> : "Not supplied"}</span>)}</div></section>}
      <div className={"intentBlock"}><div><p className={"kicker"}>NEED A LITTLE INSPIRATION?</p><h3>Start with a <em>popular search.</em></h3></div><div>{intents.map(item => <button key={item} onClick={() => submitSearch(item)}>{item}<ArrowUpRight size={13}/></button>)}</div></div>
    </section>
    <section className={"intelligence"} id="intelligence"><div className={"intelVisual"}><div className={"orbit"}/><div className={"orbitTwo"}/><div className={"intelCore"}><Sparkles size={34}/><span>NEXORA<br/>INTELLIGENCE</span></div><div className={"floatTag"}><i/> VERIFIED DATA FIRST</div><div className={"floatMetric"}><span>THE SIGNAL</span><b>Clarity over clutter.</b></div></div>
      <div className={"intelCopy"}><p className={"kicker"}>BUYING WITH CLARITY / 02</p><h2>Better information.<br/><em>More confident decisions.</em></h2><p>NEXORA brings product research, side-by-side comparisons and price context together to help you evaluate your options before you buy.</p><div className={"featureList"}>{principles.map(p => { const Icon = p.icon; return <div className={"feature"} key={p.n}><span>{p.n}</span><i><Icon size={17}/></i><div><h3>{p.title}</h3><p>{p.text}</p></div></div>; })}</div></div>
    </section>
    <section className={"dealsSection"} id="deal-radar"><div className={"dealsPanel"}><div className={"dealsCopy"}><p className={"kicker"}>OFFER DISCOVERY / 03</p><h2>Find offers.<br/><em>Know the details.</em></h2><p>Explore published offers with clear retailer information. We prioritise source checks and transparent details over unverified discount claims.</p><a href="#method">How we verify offers <ArrowUpRight size={15}/></a></div><div className={"radarVisual"}><div className={"radarCircle"}><span/><i/><i/><i/><b><AudioLines size={24}/></b></div><div className={"radarCaption"}><span>SOURCE-CHECKED OFFERS</span><b><i/> {deals.length ? deals.length + " verified offers available" : "NO VERIFIED OFFERS YET"}</b></div>{deals.length > 0 && <div className={"liveDeals"}>{deals.map(deal => <article key={deal.id}><span>{deal.merchant_name}</span><b>{deal.title}</b><small>{deal.current_price_inr === null ? "Price not supplied" : "₹" + deal.current_price_inr.toLocaleString("en-IN")}</small><a href={deal.offer_url} target="_blank" rel="noreferrer">View offer ↗</a></article>)}</div>}</div></div></section>
    <section className={"methodSection"} id="method"><div className={"methodHead"}><p className={"kicker"}>OUR EDITORIAL STANDARD / 04</p><h2>Clarity comes first.<br/><em>At every step.</em></h2><p>We aim to make product information easier to assess, with visible sources, clear commercial disclosures and honest data limitations.</p></div><div className={"methodPoints"}><div><ShieldCheck/><b>Source-aware information</b><span>Product claims need a source and a freshness check.</span></div><div><BadgeCheck/><b>Clear commercial labels</b><span>Affiliate and sponsored placements will be disclosed.</span></div><div><Clock3/><b>Freshness matters</b><span>Prices and availability must carry a checked-at context.</span></div></div></section>
    <section className={"disclosureSection"} id="disclosures"><p className={"kicker"}>SHOP WITH CLARITY</p><h2>Know what sits behind every link.</h2><div><article><b>Affiliate links</b><p>Some links may earn NEXORA a commission if you purchase, at no additional cost to you. Affiliate relationships will be clearly labelled.</p></article><article><b>Sponsored placements</b><p>Paid placements will be identified as sponsored. Commercial relationships will not be presented as independent verification.</p></article><article><b>Prices and alerts</b><p>Prices and availability can change. Listings must show their source and verification time. WhatsApp alerts will require explicit opt-in and support STOP to unsubscribe.</p></article></div></section>
    <section className={"newsletter"}><div><p className={"kicker"}>SHOPPING UPDATES</p><h2>Useful updates. <em>Only by choice.</em></h2><p>Optional alerts are planned as opt-in updates. You stay in control of what you receive.</p></div><a href="#discover">Explore NEXORA <ArrowUpRight size={16}/></a></section>
    <footer className={"footer"}>
      <div className="footer-promo">
        <div className="footer-promo-copy"><span className="footer-eyebrow">THE SMARTER WAY TO SHOP</span><h2>Find your next <em>favourite.</em></h2><p>Explore products, compare verified offers and make confident buying decisions.</p></div>
        <a href="#discover">Explore products <ArrowUpRight size={16}/></a>
      </div>
      <div className="footerTop">
        <div className="footerBrand">
          <a className="brand footer-brand-lockup" href="#top" aria-label="NEXORA home"><Brand3D size={68}/><span className="brandWord">NEXORA<small>DISCOVER BETTER · SHOP SMARTER</small></span></a>
          <p>One place for smarter discoveries across technology, fashion, beauty and everyday essentials.</p>
          <span className="footerBrandTag">AN INITIATIVE BY BASARI</span>
          <div className="footer-social-note">Made for smarter shopping in India.</div>
        </div>
        <div className="footerCol"><b>SHOP</b><a href="#categories">All categories</a><a href="#deals">Latest deals</a><a href="#discover">Find a product</a><a href="#discover">Compare products</a><a href="#intelligence">Price intelligence</a></div>
        <div className="footerCol"><b>HELP & SUPPORT</b><a href="/about">About NEXORA</a><a href="/contact">Contact us</a><a href="/help-center">Help centre</a><a href="/faq">FAQs</a><a href="/delivery-returns">Delivery & returns guide</a></div>
        <div className="footerCol"><b>POLICIES</b><a href="/shopping-disclaimer">Shopping disclaimer</a><a href="/affiliate-disclosure">Affiliate disclosure</a><a href="/privacy-policy">Privacy policy</a><a href="/terms-of-use">Terms of use</a><a href="/sitemap">Sitemap</a></div>
        <div className="footerCol footer-address"><b>BRAND & COMPANY</b><strong>NEXORA by BASARI</strong><span>Village Post Basari</span><span>District Chhatarpur</span><span>Madhya Pradesh 471105</span><span>India</span><span className="footer-address-note">Proudly rooted in India</span></div>
      </div>
      <div className="footerBottom"><span>© 2026 NEXORA BY BASARI. ALL RIGHTS RESERVED.</span><span>DISCOVER BETTER · SHOP SMARTER</span><a href="#top" onClick={e => {e.preventDefault();window.scrollTo({top:0,behavior:"smooth"});}}>BACK TO TOP ↑</a></div>
    </footer>
  </main>;
}