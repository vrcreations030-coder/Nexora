import { useEffect, useState } from "react";
type QuickViewProduct = { id:string; slug:string; name:string; brand?:string|null; category:string; short_description?:string|null; image_url?:string|null; price_inr?:number|null; availability?:string; source_name?:string|null; source_url?:string|null; affiliate_url?:string|null; verified_at?:string|null };
type PriceHistoryPoint = { price_inr:number; source_name:string; checked_at:string };
type PriceWatch = { product:QuickViewProduct; target_price_inr:number; created_at:string };
import Brand3D from "./components/Brand3D";
import LaunchTracker from "./components/LaunchTracker";
import { Activity, ArrowUpRight, AudioLines, BadgeCheck, BarChart3, BellRing, Bookmark, Clock3, Cpu, Filter, Flame, Gamepad2, GitCompareArrows, Headphones, Heart, House, Search, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Tablet, Zap, X, Share2, Bell, Moon, Sun, Mic, Command, ChevronDown } from "lucide-react";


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
const heroSlides = [
  { eyebrow: "SMARTPHONE SPOTLIGHT", title: "Find your next\n5G upgrade.", description: "Explore phones by budget, brand and the features that matter — with source-checked listings.", query: "5G smartphones under 15000", cta: "Explore 5G phones" },
  { eyebrow: "THE WINTER EDIT", title: "Layer up.\nSpend smarter.", description: "Discover jackets, hoodies, shoes and seasonal essentials across popular Indian stores.", query: "Winter jackets hoodies and shoes", cta: "Explore winter picks" },
  { eyebrow: "EVERYDAY TECH", title: "Better sound.\nBetter value.", description: "Compare earbuds, headphones and audio essentials before choosing your next pair.", query: "Wireless earbuds under 2000", cta: "Explore audio picks" }
];
const searchAliases: Record<string, string> = { ifone: "iPhone", iphnoe: "iPhone", samsng: "Samsung", samung: "Samsung", onepls: "OnePlus", redme: "Redmi", realmi: "Realme", boat: "boAt", filpkart: "Flipkart", myntraa: "Myntra" };
function correctSearchQuery(value: string): string {
  return value.split(/(\s+)/).map((part) => searchAliases[part.toLowerCase()] ?? part).join("");
}

const principles = [
  { n: "01", icon: BadgeCheck, title: "Evidence before hype", text: "Specifications, prices and availability should be traceable to a source — never filled in just to complete a card." },
  { n: "02", icon: BarChart3, title: "Compare what matters", text: "Put the important differences side by side, from battery and display to codec support and charging." },
  { n: "03", icon: BellRing, title: "Know when prices move", text: "Follow a product and get an alert when a verified price crosses the target you choose." },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [headerHidden, setHeaderHidden] = useState(false);
  const [, setOpenMega] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [savedProducts, setSavedProducts] = useState<QuickViewProduct[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(null);
  const [priceHistory, setPriceHistory] = useState<PriceHistoryPoint[]>([]);
  const [priceHistoryLoading, setPriceHistoryLoading] = useState(false);
  const [priceHistoryMessage, setPriceHistoryMessage] = useState("");
  const [priceWatches, setPriceWatches] = useState<PriceWatch[]>([]);
  const [targetPriceInput, setTargetPriceInput] = useState("");
  const [finderQuery, setFinderQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [products, setProducts] = useState<Array<{id:string;slug:string;name:string;brand:string|null;category:string;short_description:string|null;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;source_url:string|null;affiliate_url:string|null;verified_at:string|null}>>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareSnapshots, setCompareSnapshots] = useState<Array<{id:string;slug:string;name:string;brand:string|null;category:string;short_description:string|null;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;source_url:string|null;affiliate_url:string|null;verified_at:string|null}>>([]);
  const [deals, setDeals] = useState<Array<{id:string;title:string;description:string|null;product_name:string|null;merchant_name:string;offer_url:string;affiliate_url:string|null;current_price_inr:number|null;original_price_inr:number|null;image_url:string|null;verified_at:string}>>([]);
  const [trendingProducts, setTrendingProducts] = useState<Array<{id:string;slug:string;name:string;brand:string|null;category:string;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;affiliate_url:string|null;verified_at:string|null}>>([]);
  const [selectedOfferProduct, setSelectedOfferProduct] = useState<{slug:string;name:string} | null>(null);
  const [retailerOffers, setRetailerOffers] = useState<Array<{id:string;retailer_name:string;current_price_inr:number|null;original_price_inr:number|null;product_url:string;affiliate_url:string|null;image_url:string|null;availability:string;verified_at:string}>>([]);
  const [offersLoading, setOffersLoading] = useState(false);
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [dealCompareIds, setDealCompareIds] = useState<string[]>([]);
  const [selectedBank, setSelectedBank] = useState("all");
  const [activeMood, setActiveMood] = useState("all");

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
  useEffect(() => {
    const timer = window.setInterval(() => setActiveHeroSlide((current) => (current + 1) % heroSlides.length), 5600);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("nexora-theme");
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
      const recent = JSON.parse(window.localStorage.getItem("nexora-recent-searches") ?? "[]");
      if (Array.isArray(recent)) setRecentSearches(recent.filter((item): item is string => typeof item === "string").slice(0, 5));
      const savedItems = JSON.parse(window.localStorage.getItem("nexora-saved-products") ?? "[]");
      if (Array.isArray(savedItems)) setSavedProducts(savedItems.filter((item): item is QuickViewProduct => item && typeof item.id === "string" && typeof item.name === "string").slice(0, 50));
      const watches = JSON.parse(window.localStorage.getItem("nexora-price-watches") ?? "[]");
      if (Array.isArray(watches)) setPriceWatches(watches.filter((item): item is PriceWatch => item && item.product && typeof item.product.id === "string" && Number.isFinite(item.target_price_inr) && item.target_price_inr > 0).slice(0, 50));
    } catch { /* Storage can be unavailable in private browsing. */ }
  }, []);
  useEffect(() => {
    if (!quickViewProduct) { setTargetPriceInput(""); return; }
    const existing = priceWatches.find((watch) => watch.product.id === quickViewProduct.id);
    setTargetPriceInput(existing ? String(existing.target_price_inr) : "");
  }, [quickViewProduct, priceWatches]);
  useEffect(() => {
    if (!products.length || !priceWatches.length) return;
    const reached = priceWatches.find((watch) => {
      const latest = products.find((product) => product.id === watch.product.id);
      return latest && latest.price_inr !== null && latest.price_inr <= watch.target_price_inr;
    });
    if (reached) setNotice("Price watch reached: " + reached.product.name + " is listed at or below your ₹" + reached.target_price_inr.toLocaleString("en-IN") + " target in the latest verified catalogue check.");
  }, [products, priceWatches]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem("nexora-theme", theme); } catch { /* Theme still works for this session. */ }
  }, [theme]);
  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 72 || currentY < previousY - 5) setHeaderHidden(false);
      else if (currentY > previousY + 8 && currentY > 150) { setHeaderHidden(true); setOpenMega(null); }
      previousY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setSearchOpen(true); document.getElementById("header-search")?.focus(); }
      if (event.key === "Escape") { setSearchOpen(false); setOpenMega(null); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const magneticNodes = Array.from(document.querySelectorAll<HTMLElement>(".nx-magnetic"));
    const resetMagnetic = () => magneticNodes.forEach((node) => { node.style.transform = ""; });
    const onPointerMove = (event: PointerEvent) => {
      document.querySelectorAll<HTMLElement>(".heroRetail, .footer").forEach((node) => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
        node.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
      });
      magneticNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (event.clientX < rect.left - 30 || event.clientX > rect.right + 30 || event.clientY < rect.top - 30 || event.clientY > rect.bottom + 30) { node.style.transform = ""; return; }
        const dx = (event.clientX - rect.left - rect.width / 2) / Math.max(rect.width, 1);
        const dy = (event.clientY - rect.top - rect.height / 2) / Math.max(rect.height, 1);
        node.style.transform = "translate(" + (dx * 5) + "px," + (dy * 4) + "px)";
      });
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onPointerMove); resetMagnetic(); };
  }, []);
  const visibleCategories = categories.filter((c) => activeCategory === "all" || c.id === activeCategory);
  const submitSearch = async (value: string, categoryId?: string) => {
    const raw = value.trim();
    if (!raw) { setNotice("Type what you are looking for — for example, best phone under ₹30,000."); return; }
    const clean = correctSearchQuery(raw);
    setQuery(clean);
    setSearchOpen(false);
    setRecentSearches((old) => {
      const next = [clean, ...old.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
      try { window.localStorage.setItem("nexora-recent-searches", JSON.stringify(next)); } catch { /* Search still proceeds without persistence. */ }
      return next;
    });
    setSearching(true);
    setHasSearched(true);
    setNotice(clean !== raw ? `Showing results for “${clean}”.` : "");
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
      setCompareSnapshots((previous) => [
        ...previous.filter((item) => compareIds.includes(item.id) && !payload.data.some((next: {id:string}) => next.id === item.id)),
        ...payload.data.filter((item: {id:string}) => compareIds.includes(item.id)),
      ]);
      if (payload.data.length === 0) setNotice("No verified products match this search yet. We only show products after source verification.");
    } catch {
      setNotice("Live catalogue is not connected yet. The search interface is ready; D1 and verified product sources still need to be connected.");
    } finally {
      setSearching(false);
      document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
    }
  };
  const toggleCompareProduct = (product: {id:string;slug:string;name:string;brand:string|null;category:string;short_description:string|null;image_url:string|null;price_inr:number|null;availability:string;source_name:string|null;source_url:string|null;affiliate_url:string|null;verified_at:string|null}) => {
    if (compareIds.includes(product.id)) {
      setCompareIds((previous) => previous.filter((id) => id !== product.id));
      setCompareSnapshots((previous) => previous.filter((item) => item.id !== product.id));
      return;
    }
    if (compareIds.length >= 3) {
      setNotice("You can compare up to three products at a time. Remove one to add another.");
      return;
    }
    setCompareIds((previous) => [...previous, product.id]);
    setCompareSnapshots((previous) => [...previous.filter((item) => item.id !== product.id), product]);
  };
  const startVoiceSearch = () => {
    type VoiceResult = { transcript: string };
    type VoiceRecognition = {
      lang: string;
      interimResults: boolean;
      onresult: ((event: { results: ArrayLike<ArrayLike<VoiceResult>> }) => void) | null;
      onerror: (() => void) | null;
      start: () => void;
    };
    type VoiceConstructor = new () => VoiceRecognition;
    const voiceWindow = window as Window & { SpeechRecognition?: VoiceConstructor; webkitSpeechRecognition?: VoiceConstructor };
    const Recognition = voiceWindow.SpeechRecognition ?? voiceWindow.webkitSpeechRecognition;
    if (!Recognition) { setNotice("Voice search is not supported by this browser. Please type your search."); return; }
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const spokenQuery = event.results[0]?.[0]?.transcript ?? "";
      if (spokenQuery) { setQuery(spokenQuery); void submitSearch(spokenQuery); }
    };
    recognition.onerror = () => setNotice("Voice search could not start. Please type your search.");
    recognition.start();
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
  const toggleProductSaved = (product: QuickViewProduct) => setSavedProducts((old) => {
    const next = old.some((item) => item.id === product.id) ? old.filter((item) => item.id !== product.id) : [product, ...old].slice(0, 50);
    try { window.localStorage.setItem("nexora-saved-products", JSON.stringify(next)); } catch { setNotice("This browser could not save your wishlist. You can still browse this product."); }
    return next;
  });
  const savePriceWatch = (product: QuickViewProduct) => {
    const target = Number(targetPriceInput);
    if (!Number.isFinite(target) || target <= 0) { setNotice("Enter a valid target price greater than ₹0."); return; }
    const next = [{ product, target_price_inr: Math.round(target), created_at: new Date().toISOString() }, ...priceWatches.filter((watch) => watch.product.id !== product.id)].slice(0, 50);
    setPriceWatches(next);
    try { window.localStorage.setItem("nexora-price-watches", JSON.stringify(next)); }
    catch { setNotice("This browser could not save your price watch. Please check browser storage settings."); return; }
    setNotice("Price target saved on this device. NEXORA checks it when you search the verified catalogue; background monitoring is not active.");
  };
  const removePriceWatch = (id: string) => {
    const next = priceWatches.filter((watch) => watch.product.id !== id);
    setPriceWatches(next);
    try { window.localStorage.setItem("nexora-price-watches", JSON.stringify(next)); } catch { setNotice("Price watch removed for this session, but browser storage could not be updated."); }
  };
  const loadPriceHistory = async (product: QuickViewProduct) => {
    setPriceHistory([]);
    setPriceHistoryMessage("");
    setPriceHistoryLoading(true);
    try {
      let base = import.meta.env.VITE_API_BASE_URL ?? ""; while (base.endsWith("/")) base = base.slice(0, -1);
      const response = await fetch(base + "/api/v1/products/" + encodeURIComponent(product.slug) + "/prices?limit=90", { headers: { Accept: "application/json" } });
      const payload = await response.json();
      if (!response.ok || payload.success !== true || !Array.isArray(payload.data)) throw new Error("Price history is not available.");
      const points = payload.data.filter((point: PriceHistoryPoint) => Number.isFinite(point.price_inr) && point.price_inr >= 0 && typeof point.checked_at === "string");
      setPriceHistory(points);
      if (!points.length) setPriceHistoryMessage("No verified historical price records are available for this product yet.");
    } catch {
      setPriceHistoryMessage("Price history service is not connected yet. No estimated or invented chart is shown.");
    } finally {
      setPriceHistoryLoading(false);
    }
  };
  const compareProducts = compareIds
    .map((id) => products.find((product) => product.id === id) ?? compareSnapshots.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const featuredDeal = deals.find((deal) => deal.image_url && deal.current_price_inr !== null) ?? deals[0] ?? null;
  const featuredSavings = featuredDeal?.original_price_inr !== null && featuredDeal?.current_price_inr !== null && featuredDeal?.original_price_inr !== undefined && featuredDeal?.current_price_inr !== undefined && featuredDeal.original_price_inr > featuredDeal.current_price_inr
    ? featuredDeal.original_price_inr - featuredDeal.current_price_inr
    : null;
  const featuredSavingsPercent = featuredSavings !== null && featuredDeal?.original_price_inr
    ? Math.round((featuredSavings / featuredDeal.original_price_inr) * 100)
    : null;
  const activeSlide = heroSlides[activeHeroSlide] ?? heroSlides[0]!;
  const matchesBudget = (price: number | null, original: number | null = null) => {
    if (budgetFilter === "all") return true;
    if (price === null) return false;
    if (budgetFilter === "under499") return price < 500;
    if (budgetFilter === "under999") return price < 1000;
    if (budgetFilter === "under10000") return price < 10000;
    if (budgetFilter === "halfOff") return original !== null && original > price && ((original-price)/original)*100 >= 50;
    if (budgetFilter === "seventyOff") return original !== null && original > price && ((original-price)/original)*100 >= 70;
    return true;
  };
  const visibleDeals = deals.filter(deal => matchesBudget(deal.current_price_inr, deal.original_price_inr));
  const visibleTrending = trendingProducts.filter(product => matchesBudget(product.price_inr));
  const comparedDeals = deals.filter(deal => dealCompareIds.includes(deal.id));
  const shareDeal = (title: string, price: number | null, url: string) => {
    const message = title + (price === null ? "" : " — ₹" + price.toLocaleString("en-IN")) + " | Check this offer on NEXORA: " + url;
    window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };
  return <main className={"site"}>
    <div className="trendTicker" aria-label="Popular shopping searches"><div className="tickerLead"><span className="tickerPulse"/> SHOPPING INSPIRATION</div><div className="tickerTrack"><div className="tickerItems">{["Winter jackets & hoodies","Budget smartphones","Trending sneakers","Winter skincare","Wireless earbuds","Laptop launch watch","Beauty & makeup","Winter jackets & hoodies","Budget smartphones","Trending sneakers","Winter skincare","Wireless earbuds","Laptop launch watch","Beauty & makeup"].map((item,i)=><button key={item+"-"+i} onClick={()=>submitSearch(item)}><b>{String(i+1).padStart(2,"0")}</b>{item}<ArrowUpRight size={11}/></button>)}</div></div><span className="tickerStatus">SEARCH IDEAS</span></div>
    <header className={"header" + (headerHidden ? " header-hidden" : "")} id="top">
      <a className={"brand"} href="/" aria-label="NEXORA home"><Brand3D size={44}/><span className={"brandWord"}>NEXORA<small>THE RED EDITION</small></span></a>
      <form className="headerSearch" onSubmit={(e)=>{e.preventDefault();void submitSearch(query);}} role="search"><Search size={18}/><input id="header-search" aria-label="Search products and deals" autoComplete="off" value={query} onFocus={()=>setSearchOpen(true)} onChange={e=>{setQuery(e.target.value);setSearchOpen(true);}} placeholder="Search products, brands, budgets and deals"/><kbd className="searchShortcut"><Command size={11}/> K</kbd><button type="button" className="voiceSearchButton" aria-label="Voice search" onClick={startVoiceSearch}><Mic size={16}/></button><button type="submit">Search</button>
        {searchOpen && <div className="searchSuggestPanel"><div className="searchSuggestHead"><span>{query ? "SEARCH SUGGESTION" : "RECENT & TRENDING"}</span><button type="button" onClick={()=>setSearchOpen(false)} aria-label="Close suggestions"><X size={14}/></button></div>{(query ? [query, ...intents.slice(0,3)] : [...recentSearches,...intents.slice(0,4)]).filter((item,index,array)=>item && array.indexOf(item)===index).slice(0,6).map((item,index)=><button type="button" className="searchSuggestItem" key={item+index} onClick={()=>void submitSearch(item)}><Search size={13}/><span>{item}</span><ArrowUpRight size={13}/></button>)}</div>}
      </form>
      <div className={"headerActions"}><button className="themeToggle" type="button" onClick={()=>setTheme(value=>value==="light"?"dark":"light")} aria-label="Toggle light and dark theme" title="Toggle theme">{theme==="light"?<Moon size={17}/>:<Sun size={17}/>}</button><button className={"iconButton"} onClick={() => setNotice(savedProducts.length ? savedProducts.length + " products saved on this device. Open the Saved products section in Discover to view them." : saved.length ? saved.length + " saved category shortcuts. Save a product to build your wishlist." : "Your saved list is empty. Save a product or category to find it here.")} aria-label="Saved items"><Bookmark size={18}/><span>{saved.length + savedProducts.length}</span><small>Saved</small></button><a className={"headerCta nx-magnetic"} href="#deals"><Flame size={16}/> Hot Deals</a></div>
    </header>
    <nav className={"shopNav" + (headerHidden ? " nav-hidden" : "")} aria-label="Shop categories" id="categories"><div className="shopNavInner">
      <details className="megaNavItem"><summary>Mobiles <ChevronDown size={12}/></summary><div className="megaMenuPanel"><div className="megaMenuGroups"><section><b>Shop by type</b><button onClick={()=>void submitSearch("5G smartphones","phones")}>5G smartphones</button><button onClick={()=>void submitSearch("Budget phones","phones")}>Budget phones</button><button onClick={()=>void submitSearch("Camera phones","phones")}>Camera phones</button></section><section><b>Popular brands</b><button onClick={()=>void submitSearch("Apple iPhone","phones")}>Apple</button><button onClick={()=>void submitSearch("Samsung phones","phones")}>Samsung</button><button onClick={()=>void submitSearch("OnePlus phones","phones")}>OnePlus</button></section></div><aside><span>THE NEXORA EDIT</span><strong>Phone finder</strong><p>Compare verified listings by budget and features.</p><button onClick={()=>void submitSearch("Smartphones","phones")}>Explore mobiles <ArrowUpRight size={13}/></button></aside></div></details>
      <details className="megaNavItem"><summary>Laptops <ChevronDown size={12}/></summary><div className="megaMenuPanel"><div className="megaMenuGroups"><section><b>Shop by use</b><button onClick={()=>void submitSearch("Student laptops","laptops")}>Student laptops</button><button onClick={()=>void submitSearch("Gaming laptops","laptops")}>Gaming laptops</button><button onClick={()=>void submitSearch("Creator laptops","laptops")}>Creator laptops</button></section><section><b>Explore</b><button onClick={()=>void submitSearch("Performance laptops","laptops")}>Performance laptops</button><button onClick={()=>void submitSearch("Thin and light laptops","laptops")}>Thin & light</button><button onClick={()=>void submitSearch("Laptop launches","laptops")}>Laptop launches</button></section></div><aside><span>THE NEXORA EDIT</span><strong>Find your setup</strong><p>Explore work, study, gaming and creator laptops.</p><button onClick={()=>void submitSearch("Laptops","laptops")}>Explore laptops <ArrowUpRight size={13}/></button></aside></div></details>
      <details className="megaNavItem"><summary>Audio & Wearables <ChevronDown size={12}/></summary><div className="megaMenuPanel"><div className="megaMenuGroups"><section><b>Connected tech</b><button onClick={()=>void submitSearch("Smartwatches","wearables")}>Smartwatches</button><button onClick={()=>void submitSearch("Fitness bands","wearables")}>Fitness bands</button><button onClick={()=>void submitSearch("Smart accessories","wearables")}>Smart accessories</button></section><section><b>Audio</b><button onClick={()=>void submitSearch("TWS earbuds","audio")}>TWS earbuds</button><button onClick={()=>void submitSearch("Neckbands","audio")}>Neckbands</button><button onClick={()=>void submitSearch("Headphones","audio")}>Headphones</button></section></div><aside><span>THE NEXORA EDIT</span><strong>Everyday tech</strong><p>Discover useful connected devices and audio.</p><button onClick={()=>void submitSearch("Wearables and audio")}>Explore picks <ArrowUpRight size={13}/></button></aside></div></details>
      <details className="megaNavItem"><summary>Creator Setup <ChevronDown size={12}/></summary><div className="megaMenuPanel"><div className="megaMenuGroups"><section><b>Desk essentials</b><button onClick={()=>void submitSearch("Monitors")}>Monitors</button><button onClick={()=>void submitSearch("Keyboards")}>Keyboards</button><button onClick={()=>void submitSearch("Webcams")}>Webcams</button></section><section><b>Create more</b><button onClick={()=>void submitSearch("Microphones")}>Microphones</button><button onClick={()=>void submitSearch("Lighting")}>Lighting</button><button onClick={()=>void submitSearch("Streaming gear")}>Streaming gear</button></section></div><aside><span>THE NEXORA EDIT</span><strong>Build a workspace</strong><p>Browse creator and productivity essentials.</p><button onClick={()=>void submitSearch("Creator setup")}>Explore setup <ArrowUpRight size={13}/></button></aside></div></details>
      <details className="megaNavItem"><summary>Fashion <ChevronDown size={12}/></summary><div className="megaMenuPanel"><div className="megaMenuGroups"><section><b>Clothing</b><button onClick={()=>void submitSearch("Winter jackets","fashion")}>Winter jackets</button><button onClick={()=>void submitSearch("Hoodies","fashion")}>Hoodies</button><button onClick={()=>void submitSearch("Jeans","fashion")}>Jeans</button></section><section><b>Style</b><button onClick={()=>void submitSearch("Sneakers","footwear")}>Sneakers</button><button onClick={()=>void submitSearch("Casual shoes","footwear")}>Casual shoes</button><button onClick={()=>void submitSearch("Innerwear","fashion")}>Innerwear</button></section></div><aside><span>THE NEXORA EDIT</span><strong>The winter edit</strong><p>Seasonal fashion and everyday style picks.</p><button onClick={()=>void submitSearch("Fashion and winter wear","fashion")}>Explore fashion <ArrowUpRight size={13}/></button></aside></div></details>
      <details className="megaNavItem"><summary>Home Upgrades <ChevronDown size={12}/></summary><div className="megaMenuPanel"><div className="megaMenuGroups"><section><b>Home & kitchen</b><button onClick={()=>void submitSearch("Kitchen appliances","home")}>Kitchen appliances</button><button onClick={()=>void submitSearch("Cleaning appliances","home")}>Cleaning</button><button onClick={()=>void submitSearch("Smart home","home")}>Smart home</button></section><section><b>Personal care</b><button onClick={()=>void submitSearch("Winter skincare","beauty")}>Winter skincare</button><button onClick={()=>void submitSearch("Beauty","beauty")}>Beauty</button><button onClick={()=>void submitSearch("Grooming")}>Grooming</button></section></div><aside><span>THE NEXORA EDIT</span><strong>Upgrade everyday</strong><p>Useful finds for home, kitchen and self-care.</p><button onClick={()=>void submitSearch("Home upgrades","home")}>Explore home <ArrowUpRight size={13}/></button></aside></div></details>
      <a className="navHotLink" href="#deals"><Flame size={14}/> Hot Deals</a>
      <a className="launchNavLink" href="#launch-tracker"><Clock3 size={13}/> Launch tracker</a>
    </div></nav>
    <section className="hero heroRetail" aria-label="Featured shopping campaigns">
      <img className={"heroImage"} src="/images/nexora-hero.png" alt="NEXORA shopping campaign backdrop"/>
      <div className={"heroVeil"}/>
      <div className="heroCampaign" key={activeHeroSlide}>
        <div className="eyebrow"><span className="eyebrowLine"/> {activeSlide.eyebrow} <span className="eyebrowNo">NEXORA / INDIA</span></div>
        <h1>{activeSlide.title.split("\n").map((line,index)=><span key={line}>{line}{index===0&&<br/>}</span>)}</h1>
        <p className="heroLead">{activeSlide.description}</p>
        <button className="heroGrabDeal nx-magnetic" onClick={()=>void submitSearch(activeSlide.query)}>{activeSlide.cta} <ArrowUpRight size={17}/></button>
        <div className="heroSlideControls" aria-label="Campaign slides">
          {heroSlides.map((slide,index)=><button key={slide.eyebrow} className={activeHeroSlide===index?"active":""} aria-label={`Show campaign ${index+1}`} onClick={()=>setActiveHeroSlide(index)}/>)}
          <span>0{activeHeroSlide+1} / 0{heroSlides.length}</span>
        </div>
        <div className="heroMeta"><span><ShieldCheck size={14}/> Source-checked listings</span><span><BarChart3 size={14}/> Compare store offers</span></div>
      </div>
      <aside className="heroDealOfDay" aria-label="Deal of the day">
        <div className="dealDayTop"><span><i/> DEAL OF THE DAY</span><small>{featuredDeal ? "VERIFIED OFFER" : "CURATED DISCOVERY"}</small></div>
        {featuredDeal ? <>
          <div className="dealDayImage">{featuredDeal.image_url ? <img src={featuredDeal.image_url} alt={featuredDeal.product_name ?? featuredDeal.title}/> : <ShoppingBag size={34}/>}</div>
          <div className="dealDayInfo"><small>{featuredDeal.merchant_name}</small><h2>{featuredDeal.product_name ?? featuredDeal.title}</h2>
            <div className="dealDayPrices"><strong>{featuredDeal.current_price_inr === null ? "Check store price" : "₹"+featuredDeal.current_price_inr.toLocaleString("en-IN")}</strong>{featuredDeal.original_price_inr !== null && featuredDeal.current_price_inr !== null && featuredDeal.original_price_inr > featuredDeal.current_price_inr && <del>₹{featuredDeal.original_price_inr.toLocaleString("en-IN")}</del>}</div>
            {featuredSavingsPercent !== null && <span className="dealSavings">SAVE {featuredSavingsPercent}% · ₹{featuredSavings?.toLocaleString("en-IN")}</span>}
            <small className="dealVerifiedAt">Source checked {new Date(featuredDeal.verified_at).toLocaleDateString("en-IN")}</small>
            <a href={featuredDeal.affiliate_url ?? featuredDeal.offer_url} target="_blank" rel="sponsored nofollow noreferrer" className="dealDayButton">Check verified deal <ArrowUpRight size={15}/></a>
          </div>
        </> : <div className="dealDayEmpty"><div className="dealDayEmptyIcon"><ShoppingBag size={26}/></div><h2>Your next deal discovery.</h2><p>Verified retailer offers will appear here when live partner data is connected. No guessed prices or countdowns.</p><a href="#deals">Explore deal section <ArrowUpRight size={14}/></a></div>}
      </aside>
    </section>
    <section className="storyCategorySection" aria-label="Shop categories">
      <div className="storyHeading"><span>THE NEXORA SHORTLIST</span><b>Explore by category</b></div>
      <div className="storyCategoryRail">{categories.slice(0,8).map((category,index)=><button key={category.id} className="storyCategory" onClick={()=>{setActiveCategory(category.id);void submitSearch(category.title,category.id);}}><span className="storyImage"><img src={category.image} alt="" loading="lazy"/><i>{String(index+1).padStart(2,"0")}</i></span><b>{category.title}</b></button>)}</div>
    </section>
    <section className="popularSearchStrip" aria-label="Popular searches">
      <div><span className="popularSearchLabel">POPULAR SEARCHES</span><b>What are you shopping for?</b></div>
      <div className="popularSearchPills">{intents.map(item=><button key={item} onClick={()=>void submitSearch(item)}>{item}<ArrowUpRight size={12}/></button>)}</div>
    </section>
<LaunchTracker />
    <section className="dealFinderSection" aria-label="Smart deal finder"><div className="dealFinderCopy"><span>THE NEXORA FINDER</span><h2>Tell us what you need.<br/><em>Find a smarter match.</em></h2><p>Searches your verified NEXORA catalogue. Results depend on available, source-checked listings.</p></div><form className="dealFinderForm" onSubmit={(event)=>{event.preventDefault();void submitSearch(finderQuery);}}><label htmlFor="deal-finder-query">What are you shopping for?</label><div className="dealFinderInput"><Search size={17}/><input id="deal-finder-query" value={finderQuery} onChange={event=>setFinderQuery(event.target.value)} placeholder="e.g. winter jacket under ₹1500"/><button type="submit" disabled={!finderQuery.trim()}>Find matches <ArrowUpRight size={14}/></button></div><div className="dealFinderChips">{["Best phone under ₹20,000","Winter jacket under ₹1,500","Earbuds under ₹2,000","Skincare under ₹500"].map(item=><button type="button" key={item} onClick={()=>{setFinderQuery(item);void submitSearch(item);}}>{item}</button>)}</div><small>Catalogue-powered search · No invented prices or recommendations</small></form></section>
    <section className="moodFilterSection" aria-label="Shop by mood and budget">
      <div className="moodFilterHeading"><span>QUICK DISCOVERY</span><b>What are you in the mood for?</b></div>
      <div className="moodFilterRail">
        <button className={activeMood==="all"?"moodActive":""} onClick={()=>{setActiveMood("all");setBudgetFilter("all");}}>All picks</button>
        <button className={activeMood==="loot"?"moodActive":""} onClick={()=>{setActiveMood("loot");setBudgetFilter("seventyOff");}}>Loot Deals · 70%+ <ArrowUpRight size={12}/></button>
        <button className={activeMood==="under499"?"moodActive":""} onClick={()=>{setActiveMood("under499");setBudgetFilter("under499");}}>Under ₹499</button>
        <button className={activeMood==="under999"?"moodActive":""} onClick={()=>{setActiveMood("under999");setBudgetFilter("under999");}}>Under ₹999</button>
        <button className={activeMood==="under10000"?"moodActive":""} onClick={()=>{setActiveMood("under10000");setBudgetFilter("under10000");}}>Under ₹10,000</button>
        <button className={activeMood==="student"?"moodActive":""} onClick={()=>{setActiveMood("student");void submitSearch("Student essentials");}}>Student essentials</button>
        <button className={activeMood==="gifts"?"moodActive":""} onClick={()=>{setActiveMood("gifts");void submitSearch("Gift ideas");}}>Best gifts</button>
      </div>
    </section>
    <section className="bankOfferSection" aria-label="Payment and bank offer filter">
      <div className="bankOfferIntro"><span>PAYMENT BENEFITS</span><b>Check your bank offer</b><small>Choose a payment method to check for verified extra savings.</small></div>
      <div className="bankOfferControls"><label htmlFor="bank-filter">Payment method</label><select id="bank-filter" value={selectedBank} onChange={event=>setSelectedBank(event.target.value)}><option value="all">All payment methods</option><option value="hdfc">HDFC Bank</option><option value="sbi">SBI Card</option><option value="icici">ICICI Bank</option><option value="axis">Axis Bank</option><option value="upi">UPI</option></select><span className="bankOfferNotice">{selectedBank==="all"?"Listed prices shown without assumed bank discounts.":"No verified "+selectedBank.toUpperCase()+" offer data is connected yet. Listed prices remain unchanged."}</span></div>
    </section>
    <section className="budgetFilterSection" aria-label="Smart budget filters">
      <div className="budgetFilterHeading"><span className="homeEyebrow">SHOP SMARTER</span><b>Find deals within your budget</b></div>
      <div className="budgetFilterChips">
        {[["all","All deals"],["under499","Under ₹499"],["under999","Under ₹999"],["under10000","Under ₹10,000"],["halfOff","50%+ off"]].map(([value,label])=><button key={value} className={budgetFilter===value?"active":""} onClick={()=>setBudgetFilter(value ?? "all")}>{label}</button>)}
      </div>
    </section>
    <section className="homeDeals" id="deals">
      <div className="homeSectionHeading"><div><span className="homeEyebrow">DEALS & OFFERS</span><h2>Offers worth <em>a closer look.</em></h2><p>Explore published offers with retailer details and the latest available source checks.</p></div><a href="#discover">Explore catalogue <ArrowUpRight size={15}/></a></div>
      {visibleDeals.length ? <div className="homeDealGrid">{visibleDeals.slice(0,8).map(deal=><article className="homeDealCard" key={deal.id}><div className="homeDealImage">{deal.image_url ? <img src={deal.image_url} alt={deal.product_name ?? deal.title}/> : <ShoppingBag size={34}/>}<span>{deal.original_price_inr !== null && deal.current_price_inr !== null && deal.original_price_inr > deal.current_price_inr ? Math.round((deal.original_price_inr-deal.current_price_inr)/deal.original_price_inr*100)+"% OFF" : "VERIFIED OFFER"}</span><small className="storeBadge">{deal.merchant_name}</small></div><div className="homeDealInfo"><small>{deal.merchant_name}</small><h3>{deal.product_name ?? deal.title}</h3><strong>{deal.current_price_inr === null ? "Check store price" : "₹"+deal.current_price_inr.toLocaleString("en-IN")}</strong>{deal.original_price_inr !== null && deal.current_price_inr !== null && deal.original_price_inr > deal.current_price_inr && <del>₹{deal.original_price_inr.toLocaleString("en-IN")}</del>}<small className="verifiedStamp">Verified {new Date(deal.verified_at).toLocaleDateString("en-IN")}</small><div className="dealCardActions"><a href={deal.affiliate_url ?? deal.offer_url} target="_blank" rel="sponsored nofollow noreferrer">Check deal <ArrowUpRight size={14}/></a><button aria-label="Price drop alert" onClick={()=>setNotice("Price-drop alerts require login and alert storage, which are planned for a later step.")}><Bell size={15}/></button><button aria-label="Share on WhatsApp" onClick={()=>shareDeal(deal.product_name ?? deal.title,deal.current_price_inr,deal.affiliate_url ?? deal.offer_url)}><Share2 size={15}/></button></div><label className="cardCompare"><input type="checkbox" checked={dealCompareIds.includes(deal.id)} onChange={e=>setDealCompareIds(old=>e.target.checked?(old.length<3?[...old,deal.id]:old):old.filter(id=>id!==deal.id))}/> Compare</label></div></article>)}</div> : <div className="homeEmptyState"><ShoppingBag size={22}/><b>Your next deal discovery starts here</b><span>Verified retailer offers will appear here as catalogue and partner data becomes available.</span></div>}
    </section>
    <section className="trendingHome" id="trending">
      <div className="homeSectionHeading"><div><span className="homeEyebrow">LATEST CATALOGUE ADDITIONS</span><h2>Recently added <em>products.</em></h2><p>Browse the latest products added to our source-checked catalogue.</p></div><a href="#discover">Browse catalogue <ArrowUpRight size={15}/></a></div>
      {visibleTrending.length ? <div className="trendingProductGrid">{visibleTrending.map(product=><article className="trendingProductCard" key={product.id}><div className="trendingProductImage">{product.image_url ? <img src={product.image_url} alt={product.name}/> : <Smartphone size={34}/>}<span>JUST ADDED</span></div><div className="trendingProductInfo"><small>{product.brand ?? product.category}</small><h3>{product.name}</h3><strong>{product.price_inr === null ? "Price unavailable" : "₹"+product.price_inr.toLocaleString("en-IN")}</strong><span className="productStore">{product.source_name ?? "Verified retailer listing"}</span><div className="dealCardActions"><button onClick={()=>void openRetailerCompare(product)}>Compare stores <ArrowUpRight size={14}/></button><button aria-label="Price drop alert" onClick={()=>setNotice("Price-drop alerts require login and alert storage, planned for a later step.")}><Bell size={15}/></button><button aria-label="Share on WhatsApp" onClick={()=>shareDeal(product.name,product.price_inr,window.location.origin+"/#trending")}><Share2 size={15}/></button></div></div></article>)}</div> : <div className="homeEmptyState"><Activity size={22}/><b>New catalogue additions are on the way</b><span>We only publish product listings when supporting source information is available. Retailer feeds are required to populate this section.</span></div>}
    </section>
    {comparedDeals.length > 0 && <section className="dealComparePanel"><div className="homeSectionHeading"><div><span className="homeEyebrow">QUICK COMPARISON</span><h2>Compare selected deals</h2><p>Up to three verified offers side by side.</p></div><button onClick={()=>setDealCompareIds([])}>Clear selection</button></div><div className="dealCompareGrid">{comparedDeals.map(deal=><article key={deal.id}><b>{deal.product_name ?? deal.title}</b><span>{deal.merchant_name}</span><strong>{deal.current_price_inr===null?"Price unavailable":"₹"+deal.current_price_inr.toLocaleString("en-IN")}</strong>{deal.original_price_inr!==null&&deal.current_price_inr!==null&&deal.original_price_inr>deal.current_price_inr&&<del>₹{deal.original_price_inr.toLocaleString("en-IN")}</del>}<a href={deal.affiliate_url??deal.offer_url} target="_blank" rel="sponsored nofollow noreferrer">Check offer ↗</a></article>)}</div></section>}
    {selectedOfferProduct && <section className="retailerComparePanel" id="retailer-comparison"><div className="homeSectionHeading"><div><span className="homeEyebrow">RETAILER PRICE COMPARISON</span><h2>{selectedOfferProduct.name}</h2><p>Review available offers for this product across participating stores.</p></div><button onClick={()=>setSelectedOfferProduct(null)}>Close</button></div>{offersLoading ? <div className="homeEmptyState">Checking verified retailer offers…</div> : retailerOffers.length ? <div className="retailerOfferList">{retailerOffers.map(offer=><article key={offer.id}><div><b>{offer.retailer_name}</b><small>Checked {new Date(offer.verified_at).toLocaleString("en-IN")}</small></div><strong>{offer.current_price_inr === null ? "Price unavailable" : "₹"+offer.current_price_inr.toLocaleString("en-IN")}</strong><span>{offer.availability.replaceAll("_"," ")}</span><a href={offer.affiliate_url ?? offer.product_url} target="_blank" rel="sponsored nofollow noreferrer">Visit store <ArrowUpRight size={14}/></a></article>)}</div> : <div className="homeEmptyState"><b>No verified retailer offers yet</b><span>As partner feeds are connected, Amazon, Flipkart, Myntra and other supported stores will appear here.</span></div>}</section>}
    <section className={"trustStrip"}><div><span>01</span>NO MADE-UP SPECS</div><div><span>02</span>TRANSPARENT AFFILIATE LINKS</div><div><span>03</span>SHOPPER-FIRST COMPARISONS</div><div><span>04</span>INDIA-FOCUSED DISCOVERY</div></section>

    <section className="seasonEdit" aria-label="Curated shopping collections"><div className="seasonEditHead"><div><span>SEASONAL & EDITORIAL PICKS</span><h2>Explore the latest <em>collections.</em></h2></div><p>Seasonal selections across technology, fashion, beauty and everyday living.</p></div><div className="seasonEditGrid"><button className="seasonTile seasonTileWinter" onClick={()=>{setActiveCategory("fashion");void submitSearch("Winter jackets hoodies sweaters and winter wear","fashion");}}><span>WINTER STYLE</span><strong>Layer up.<br/>Step out.</strong><small>Jackets · Hoodies · Shoes <ArrowUpRight size={14}/></small></button><button className="seasonTile seasonTileTech" onClick={()=>{setActiveCategory("phones");void submitSearch("Trending smartphones and gadgets","phones");}}><span>TECHNOLOGY PICKS</span><strong>Smarter tech.<br/>Better value.</strong><small>Phones · Audio · Laptops <ArrowUpRight size={14}/></small></button><button className="seasonTile seasonTileBeauty" onClick={()=>{setActiveCategory("beauty");void submitSearch("Winter skincare beauty and makeup","beauty");}}><span>BEAUTY & PERSONAL CARE</span><strong>Your daily<br/>feel-good.</strong><small>Skincare · Makeup · Care <ArrowUpRight size={14}/></small></button></div></section>
    <section className={"discover"} id="discover">
      <div className={"sectionTop"}><div><p className={"kicker"}>DISCOVER / 01</p><h2>Explore products that <em>fit your life.</em></h2><p className={"sectionLead"}>Browse by category, search for a specific product and compare the details that matter.</p></div><span className={"sectionMark"}>N / 01</span></div>
      <div className={"filterBar"}><span><Filter size={14}/> BROWSE BY CATEGORY</span><div>{["all", ...categories.map(c => c.id)].map((id) => <button key={id} className={activeCategory === id ? "filterActive" : ""} onClick={() => setActiveCategory(id)}>{id === "all" ? "All categories" : categories.find(c => c.id === id)?.title}</button>)}</div><label className={"sortControl"}>SORT <select value={sortOrder} onChange={(e) => { setSortOrder(e.target.value); if (hasSearched) void submitSearch(query); }}><option value="newest">Recently verified</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select></label></div>
      <div className={"categoryGrid"}>{visibleCategories.map((c, i) => <article className={"categoryCard"} key={c.id}><div className={"categoryImageWrap"}><img src={c.image} alt={c.title} loading="lazy"/><div className={"imageShade"}/><span className={"categoryNumber"}>0{i + 1}</span><button className={saved.includes(c.id) ? "savedButton" : "saveButton"} aria-label="Save category" onClick={() => toggleSaved(c.id)}><Heart size={16} fill={saved.includes(c.id) ? "currentColor" : "none"}/></button><div className={"categoryImageTitle"}><span>{c.eyebrow}</span><h3>{c.title}</h3></div></div><div className={"categoryInfo"}><p>{c.description}</p><button onClick={() => { setActiveCategory(c.id); void submitSearch(c.title, c.id); }}>Explore category <ArrowUpRight size={15}/></button></div></article>)}</div>
      {searching && <div className="nx-skeleton-grid" role="status" aria-label="Loading verified products">{Array.from({length:4},(_,index)=><div className="nx-skeleton-card" key={index}><div className="nx-skeleton nx-skeleton-image"/><div className="nx-skeleton nx-skeleton-line"/><div className="nx-skeleton nx-skeleton-line short"/><div className="nx-skeleton nx-skeleton-button"/></div>)}</div>}
      {savedProducts.length > 0 && <section className="savedProductsPanel"><div className="resultsHeading"><div><p className="kicker">YOUR DEVICE-ONLY WISHLIST</p><h3>Saved products</h3></div><span>{savedProducts.length} saved</span></div><div className="savedProductsGrid">{savedProducts.map(product=><article key={product.id}><button className="savedProductMain" onClick={()=>setQuickViewProduct(product)}>{product.image_url?<img src={product.image_url} alt=""/>:<ShoppingBag size={22}/>}<span><b>{product.name}</b><small>{product.price_inr==null?"Price not supplied":"₹"+product.price_inr.toLocaleString("en-IN")}</small></span></button><button className="savedRemoveButton" onClick={()=>toggleProductSaved(product)} aria-label="Remove saved product"><X size={14}/></button></article>)}</div><small>Wishlist is stored only in this browser on this device. No account or cloud sync is active.</small></section>}
      {priceWatches.length > 0 && <section className="priceWatchPanel" aria-label="Your price watches"><div className="resultsHeading"><div><p className="kicker">PRICE WATCH / ON THIS DEVICE</p><h3>Target price alerts</h3></div><span>{priceWatches.length} watching</span></div><div className="priceWatchGrid">{priceWatches.map((watch) => { const latest = [...products, ...trendingProducts].find((item) => item.id === watch.product.id); const current = latest ? latest.price_inr : watch.product.price_inr; const reached = current !== null && current !== undefined && current <= watch.target_price_inr; return <article key={watch.product.id}><div className="priceWatchProduct">{watch.product.image_url ? <img src={watch.product.image_url} alt="" /> : <ShoppingBag size={22}/>}<span><b>{watch.product.name}</b><small>Target · ₹{watch.target_price_inr.toLocaleString("en-IN")}</small></span></div><div className="priceWatchCurrent"><small>{latest ? "Latest catalogue price" : "Last saved price"}</small><b>{current == null ? "Not supplied" : "₹"+current.toLocaleString("en-IN")}</b><em className={reached ? "priceWatchReached" : ""}>{reached ? "Target reached" : "Waiting for a lower price"}</em></div><button className="priceWatchRemove" onClick={()=>removePriceWatch(watch.product.id)} aria-label={"Remove price watch for "+watch.product.name}><X size={14}/></button></article>; })}</div><small className="priceWatchDisclaimer">Saved in this browser only. Prices are checked when you run a catalogue search; no background monitoring, push or WhatsApp alerts are active.</small></section>}
      {hasSearched && !searching && products.length > 0 && <section className={"resultsPanel"} aria-live="polite"><div className={"resultsHeading"}><div><p className={"kicker"}>VERIFIED MATCHES</p><h3>Search results</h3></div><span>{products.length} products</span></div><div className={"resultsGrid"}>{products.map((product) => <article className={"resultCard"} key={product.id}><div className={"resultImage"}>{product.image_url ? <img src={product.image_url} alt={product.name} loading="lazy"/> : <Smartphone size={28}/>}</div><div className={"resultDetails"}><span>{product.brand ?? product.category}</span><h4>{product.name}</h4><p>{product.short_description ?? "Verified product listing"}</p><div className={"resultMeta"}>{product.price_inr === null ? "Price not supplied" : "₹" + product.price_inr.toLocaleString("en-IN")} · {product.availability.replaceAll("_"," ")}</div><small><BadgeCheck size={12}/> Source checked {product.verified_at ? new Date(product.verified_at).toLocaleDateString("en-IN") : "date unavailable"}</small>{product.source_url && <a href={product.source_url} target="_blank" rel="noreferrer">View source ↗</a>}{product.affiliate_url && <a href={product.affiliate_url} target="_blank" rel="sponsored nofollow noreferrer">Affiliate link · disclosed ↗</a>}</div><div className="resultCardActions"><button className="quickViewButton" onClick={()=>setQuickViewProduct(product)}>Quick view</button><button className="saveProductButton" aria-label={savedProducts.some(item=>item.id===product.id)?"Remove from wishlist":"Save to wishlist"} onClick={()=>toggleProductSaved(product)}><Heart size={14} fill={savedProducts.some(item=>item.id===product.id)?"currentColor":"none"}/>{savedProducts.some(item=>item.id===product.id)?"Saved":"Save"}</button><button className={"compareToggle"} onClick={() => toggleCompareProduct(product)}>{compareIds.includes(product.id) ? "Added ✓" : "Compare +"}</button></div></article>)}</div></section>}
      {notice && <div className={"notice"} role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
      {compareIds.length > 0 && <div className={"compareTray"}><span>{compareIds.length} of 3 products selected</span><button disabled={compareIds.length < 2} onClick={() => document.getElementById("compare-results")?.scrollIntoView({behavior:"smooth"})}>Compare now</button><button onClick={() => { setCompareIds([]); setCompareSnapshots([]); }}>Clear</button></div>}
      {compareProducts.length >= 2 && <section className={"comparisonPanel"} id="compare-results"><div className={"resultsHeading"}><div><p className={"kicker"}>SIDE BY SIDE</p><h3>Product comparison</h3></div><span>Only verified fields shown</span></div><div className={"comparisonTable"}><div className={"comparisonLabel"}>PRODUCT</div>{compareProducts.map(p => <b key={p.id}>{p.name}</b>)}<div className={"comparisonLabel"}>BRAND</div>{compareProducts.map(p => <span key={p.id}>{p.brand ?? "Not supplied"}</span>)}<div className={"comparisonLabel"}>CATEGORY</div>{compareProducts.map(p => <span key={p.id}>{p.category}</span>)}<div className={"comparisonLabel"}>CURRENT PRICE</div>{compareProducts.map(p => <span key={p.id}>{p.price_inr === null ? "Not supplied" : "₹" + p.price_inr.toLocaleString("en-IN")}</span>)}<div className={"comparisonLabel"}>AVAILABILITY</div>{compareProducts.map(p => <span key={p.id}>{p.availability.replaceAll("_"," ")}</span>)}<div className={"comparisonLabel"}>VERIFIED SOURCE</div>{compareProducts.map(p => <span key={p.id}>{p.source_url ? <a href={p.source_url} target="_blank" rel="noreferrer">{p.source_name ?? "Open source"} ↗</a> : "Not supplied"}</span>)}</div></section>}
    </section>
    {quickViewProduct && <div className="quickViewBackdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setQuickViewProduct(null);}}><section className="quickViewModal" role="dialog" aria-modal="true" aria-labelledby="quick-view-title"><button className="quickViewClose" onClick={()=>setQuickViewProduct(null)} aria-label="Close quick view"><X size={19}/></button><div className="quickViewImage">{quickViewProduct.image_url?<img src={quickViewProduct.image_url} alt={quickViewProduct.name}/>:<ShoppingBag size={44}/>}</div><div className="quickViewDetails"><span className="homeEyebrow">{quickViewProduct.brand??quickViewProduct.category}</span><h2 id="quick-view-title">{quickViewProduct.name}</h2><p>{quickViewProduct.short_description??"Verified catalogue listing. Additional product details will appear when supplied by the source."}</p><strong>{quickViewProduct.price_inr==null?"Price not supplied":"₹"+quickViewProduct.price_inr.toLocaleString("en-IN")}</strong><span className="quickViewAvailability">Availability: {(quickViewProduct.availability??"unknown").replaceAll("_"," ")}</span>{quickViewProduct.source_name&&<small>Source: {quickViewProduct.source_name}</small>}{quickViewProduct.verified_at&&<small>Checked: {new Date(quickViewProduct.verified_at).toLocaleString("en-IN")}</small>}<div className="quickViewActions"><button onClick={()=>toggleProductSaved(quickViewProduct)}><Heart size={15} fill={savedProducts.some(item=>item.id===quickViewProduct.id)?"currentColor":"none"}/>{savedProducts.some(item=>item.id===quickViewProduct.id)?"Saved to wishlist":"Save product"}</button><button onClick={()=>void loadPriceHistory(quickViewProduct)}><BarChart3 size={15}/> Price history</button>{quickViewProduct.source_url&&<a href={quickViewProduct.source_url} target="_blank" rel="noreferrer">View source <ArrowUpRight size={14}/></a>}{quickViewProduct.affiliate_url&&<a href={quickViewProduct.affiliate_url} target="_blank" rel="sponsored nofollow noreferrer">Shop via affiliate link <ArrowUpRight size={14}/></a>}</div><div className="priceWatchForm"><label htmlFor="price-watch-target">Alert me when price reaches (₹)</label><input id="price-watch-target" type="number" min="1" step="1" inputMode="numeric" placeholder="Enter target price" value={targetPriceInput} onChange={event=>setTargetPriceInput(event.target.value)}/><button onClick={()=>savePriceWatch(quickViewProduct)}><Bell size={14}/>{priceWatches.some(watch=>watch.product.id===quickViewProduct.id)?"Update price target":"Set price alert"}</button></div>{(priceHistoryLoading||priceHistoryMessage||priceHistory.length>0)&&<section className="priceHistoryPanel" aria-live="polite"><div className="priceHistoryHeading"><b>Verified price history</b><small>{priceHistory.length ? priceHistory.length+" recorded checks" : "Historical records"}</small></div>{priceHistoryLoading?<p>Loading verified price records…</p>:priceHistory.length>0?<><div className="priceHistoryStats"><span>Lowest recorded<strong>₹{Math.min(...priceHistory.map(point=>point.price_inr)).toLocaleString("en-IN")}</strong></span><span>Highest recorded<strong>₹{Math.max(...priceHistory.map(point=>point.price_inr)).toLocaleString("en-IN")}</strong></span></div><div className="priceHistoryList">{priceHistory.slice(-8).reverse().map((point,index)=><div key={point.checked_at+"-"+index}><span>{new Date(point.checked_at).toLocaleDateString("en-IN")} · {point.source_name}</span><b>₹{point.price_inr.toLocaleString("en-IN")}</b></div>)}</div><small className="priceHistoryFootnote">Lowest/highest values reflect only the recorded verified checks shown here, not an all-time price guarantee.</small></>:<p>{priceHistoryMessage}</p>}</section>}</div></section></div>}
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
    <nav className="mobileBottomNav" aria-label="Quick shopping navigation">
      <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><House size={19}/><span>Home</span></button>
      <button onClick={()=>{document.getElementById("header-search")?.focus();window.scrollTo({top:0,behavior:"smooth"});}}><Search size={19}/><span>Search</span></button>
      <button className="mobileDealsTab" onClick={()=>document.getElementById("deals")?.scrollIntoView({behavior:"smooth"})}><Flame size={19}/><span>Hot Deals</span></button>
      <button onClick={()=>{document.getElementById(compareIds.length>=2?"compare-results":"discover")?.scrollIntoView({behavior:"smooth"});if(compareIds.length<2)setNotice("Select at least two verified products to compare.");}}><GitCompareArrows size={19}/><span>Compare</span></button>
      <button onClick={()=>{setNotice(saved.length?saved.length+" saved category shortcuts in this preview.":"Your saved list is empty. Save a category to find it here.");document.getElementById("discover")?.scrollIntoView({behavior:"smooth"});}}><Bookmark size={19}/><span>Saved</span></button>
    </nav>
  </main>;
}