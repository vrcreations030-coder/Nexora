import { useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, Bell, Bolt, CalendarDays,
  CheckCircle2, ChevronDown, CircleAlert, Clock3, FileCheck2,
  Flame, LayoutDashboard, Menu, MessageCircle, MoreHorizontal, Plus,
  Search, Settings2, Share2, ShieldCheck, ShoppingBag, Sparkles,
  TrendingUp, Users, X
} from "lucide-react";
import "./admin.css";
import Brand3D from "../components/Brand3D";
import LaunchDesk from "./LaunchDesk";

type RangeKey = "7D" | "30D" | "90D";
const samplePosts = [
  { title: "Winter jackets under ₹1,499", category: "Fashion", status: "Published", views: "24.8K", shares: "1,284", trend: "+38%", tone: "mint" },
  { title: "Best ANC earbuds under ₹2,000", category: "Audio", status: "Published", views: "18.2K", shares: "946", trend: "+26%", tone: "blue" },
  { title: "Top moisturizers for winter", category: "Beauty", status: "In review", views: "—", shares: "—", trend: "Pending", tone: "amber" },
  { title: "Sneakers that are trending now", category: "Footwear", status: "Draft", views: "—", shares: "—", trend: "Draft", tone: "violet" },
  { title: "Best phones under ₹15,000", category: "Mobiles", status: "Published", views: "12.6K", shares: "731", trend: "+19%", tone: "blue" }
];
const activity = [
  { icon: CheckCircle2, title: "Deal verification completed", detail: "Product source check · Demo activity", time: "12 min ago", tone: "mint" },
  { icon: FileCheck2, title: "New post waiting for review", detail: "Winter skincare edit · Demo activity", time: "28 min ago", tone: "amber" },
  { icon: TrendingUp, title: "Trending topic detected", detail: "Winter footwear · Demo activity", time: "46 min ago", tone: "violet" }
];
const chartValues: Record<RangeKey, number[]> = {
  "7D": [28, 42, 36, 57, 49, 74, 66, 88, 72, 96, 84, 108],
  "30D": [22, 36, 30, 48, 44, 62, 55, 74, 68, 88, 79, 104],
  "90D": [18, 29, 35, 31, 48, 44, 60, 57, 73, 69, 91, 108]
};

function BrandMark() {
  return <span className="admin-brand-mark" aria-label="NEXORA Three.js brand emblem"><Brand3D size={42} compact /></span>;
}
function TrendChart({ range }: { range: RangeKey }) {
  const values = chartValues[range];
  const points = values.map((v, i) => `${30 + i * 48},${174 - v * 1.28}`).join(" ");
  const area = `30,190 ${points} 558,190`;
  return <svg className="traffic-chart" viewBox="0 0 590 210" role="img" aria-label={`Illustrative traffic trend for ${range}`}>
    <defs><linearGradient id="trafficFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7a7cff" stopOpacity=".34"/><stop offset="100%" stopColor="#7a7cff" stopOpacity="0"/></linearGradient><linearGradient id="trafficLine" x1="0" x2="1"><stop stopColor="#5ce1c0"/><stop offset="100%" stopColor="#8d7cff"/></linearGradient></defs>
    {[34, 78, 122, 166].map(y => <line key={y} x1="30" x2="560" y1={y} y2={y} className="chart-gridline" />)}
    <polygon points={area} fill="url(#trafficFill)" />
    <polyline points={points} fill="none" stroke="url(#trafficLine)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {values.map((v, i) => <circle key={i} cx={30 + i * 48} cy={174 - v * 1.28} r="3.2" fill="#fff" stroke="#8b83ff" strokeWidth="2" />)}
    <g className="chart-labels"><text x="30" y="207">01</text><text x="165" y="207">03</text><text x="300" y="207">05</text><text x="435" y="207">07</text><text x="550" y="207" textAnchor="end">TODAY</text></g>
  </svg>;
}
export default function AdminDashboard() {
  const [range, setRange] = useState<RangeKey>("7D");
  const [activeNav, setActiveNav] = useState("Overview");
  const [query, setQuery] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const filteredPosts = useMemo(() => samplePosts.filter(p => (p.title + p.category + p.status).toLowerCase().includes(query.toLowerCase())), [query]);
  const navGroups = [
    { label: "WORKSPACE", items: [{ name: "Overview", icon: LayoutDashboard }, { name: "Posts & content", icon: FileCheck2 }, { name: "Deal verification", icon: ShieldCheck }, { name: "Trend intelligence", icon: Flame }, { name: "Product catalogue", icon: ShoppingBag }, { name: "Launch desk", icon: CalendarDays }] },
    { label: "GROWTH", items: [{ name: "Audience", icon: Users }, { name: "Shares & engagement", icon: Share2 }, { name: "WhatsApp centre", icon: MessageCircle }] },
    { label: "SYSTEM", items: [{ name: "Activity logs", icon: Activity }, { name: "Settings", icon: Settings2 }] }
  ];
  return <div className="nex-admin">
    <aside className={mobileNav ? "admin-sidebar mobile-open" : "admin-sidebar"}>
      <div className="admin-brand"><BrandMark/><div><b>NEXORA</b><span>COMMAND CENTRE</span></div><button className="sidebar-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button></div>
      <div className="admin-workspace"><span className="workspace-avatar">B</span><div><b>BASARI WORKSPACE</b><small>Owner access · preview</small></div><ChevronDown size={14}/></div>
      <nav className="admin-nav">{navGroups.map(group => <div className="nav-group" key={group.label}><p>{group.label}</p>{group.items.map(item => { const Icon = item.icon; return <button key={item.name} className={activeNav === item.name ? "active" : ""} onClick={() => { setActiveNav(item.name); setMobileNav(false); }}><Icon size={17}/><span>{item.name}</span>{item.name === "Posts & content" && <i>12</i>}</button>; })}</div>)}</nav>
      <div className="sidebar-bottom"><div className="system-health"><span className="health-dot"/><div><b>PREVIEW MODE</b><small>Backend not connected</small></div></div><div className="sidebar-version">NEXORA ADMIN · BUILD 0.1</div></div>
    </aside>
    {mobileNav && <button className="admin-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
    <main className="admin-main">
      <header className="admin-topbar"><div className="admin-top-left"><button className="mobile-menu-trigger" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <b>{activeNav}</b></div></div><div className="admin-top-actions"><span className="preview-pill"><i/> DEMO DATA</span><button className="top-icon" aria-label="Notifications"><Bell size={18}/><i/></button><div className="admin-user"><span>VS</span><div><b>Admin</b><small>Owner preview</small></div><ChevronDown size={14}/></div></div></header>
      <div className="admin-content">{activeNav === "Launch desk" ? <LaunchDesk /> : <>
        <section className="admin-welcome"><div><div className="admin-eyebrow"><Sparkles size={14}/> YOUR SHOPPING INTELLIGENCE HQ</div><h1>Good day, Admin <span>✦</span></h1><p>Here’s what’s happening across your NEXORA ecosystem.</p></div><div className="welcome-actions"><button className="outline-action"><CalendarDays size={15}/> Dec 2026 <ChevronDown size={13}/></button><button className="primary-action" onClick={() => setActiveNav("Posts & content")}><Plus size={16}/> Create new post</button></div></section>
        <div className="demo-notice"><CircleAlert size={15}/><span><b>Preview dashboard:</b> All metrics, posts and activity below are illustrative sample data. Live analytics will appear after the secure admin API and database are connected.</span></div>
        <section className="metric-grid">
          <article className="metric-card metric-indigo"><div className="metric-top"><span>TOTAL POSTS</span><i><FileCheck2 size={17}/></i></div><div className="metric-value">1,284</div><div className="metric-bottom"><span className="metric-change"><ArrowUpRight size={13}/> 12.8%</span><span>vs last month · sample</span></div><div className="metric-spark spark-one"><svg viewBox="0 0 120 38"><polyline points="0,30 15,26 28,29 42,15 55,20 70,10 84,15 98,4 120,7"/></svg></div></article>
          <article className="metric-card metric-orange"><div className="metric-top"><span>PENDING REVIEW</span><i><Clock3 size={17}/></i></div><div className="metric-value">36</div><div className="metric-bottom"><span className="metric-warning"><CircleAlert size={13}/> Needs attention</span><span>sample queue</span></div><div className="metric-spark spark-two"><svg viewBox="0 0 120 38"><polyline points="0,9 15,14 28,8 42,18 55,12 70,24 84,17 98,28 120,31"/></svg></div></article>
          <article className="metric-card metric-green"><div className="metric-top"><span>PUBLISHED POSTS</span><i><CheckCircle2 size={17}/></i></div><div className="metric-value">1,196</div><div className="metric-bottom"><span className="metric-change"><ArrowUpRight size={13}/> 8.4%</span><span>this month · sample</span></div><div className="metric-spark spark-three"><svg viewBox="0 0 120 38"><polyline points="0,32 15,23 28,26 42,18 55,22 70,11 84,15 98,7 120,2"/></svg></div></article>
          <article className="metric-card metric-pink"><div className="metric-top"><span>TOTAL SHARES</span><i><Share2 size={17}/></i></div><div className="metric-value">48.6K</div><div className="metric-bottom"><span className="metric-change"><ArrowUpRight size={13}/> 21.3%</span><span>all channels · sample</span></div><div className="metric-spark spark-four"><svg viewBox="0 0 120 38"><polyline points="0,30 15,18 28,24 42,12 55,17 70,8 84,13 98,4 120,1"/></svg></div></article>
        </section>
        <section className="analytics-grid">
          <article className="admin-panel traffic-panel"><div className="panel-heading"><div><span className="panel-kicker">PERFORMANCE OVERVIEW</span><h2>Traffic & engagement</h2><p>Visitor activity across your shopping pages</p></div><div className="range-switch">{(["7D","30D","90D"] as RangeKey[]).map(r => <button key={r} className={range === r ? "selected" : ""} onClick={() => setRange(r)}>{r}</button>)}</div></div><div className="traffic-total"><b>284,590</b><span><ArrowUpRight size={13}/> 18.6%</span><small>visits · illustrative</small></div><TrendChart range={range}/><div className="chart-legend"><span><i className="legend-purple"/> Page views</span><span><i className="legend-mint"/> Engagement trend</span><small>Sample visualization · not live</small></div></article>
          <article className="admin-panel trending-panel"><div className="panel-heading"><div><span className="panel-kicker">WHAT PEOPLE LOVE</span><h2>Top trending posts</h2><p>Ranked by sample engagement score</p></div><button className="panel-more" aria-label="More trending options"><MoreHorizontal/></button></div><div className="trend-list">{[{n:"01",name:"Winter fashion under ₹999",category:"Fashion",score:"98",color:"trend-lilac"},{n:"02",name:"Budget earbuds worth buying",category:"Audio",score:"94",color:"trend-cyan"},{n:"03",name:"Best skincare for cold weather",category:"Beauty",score:"89",color:"trend-peach"},{n:"04",name:"Sneakers everyone is saving",category:"Footwear",score:"86",color:"trend-green"}].map(t => <div className="trend-row" key={t.n}><b className="trend-number">{t.n}</b><div className={"trend-icon "+t.color}><Flame size={16}/></div><div className="trend-name"><b>{t.name}</b><small>{t.category}</small></div><strong>{t.score}<small> / 100</small></strong></div>)}</div><button className="text-action" onClick={() => setActiveNav("Trend intelligence")}>Explore trend intelligence <ArrowUpRight size={14}/></button></article>
        </section>
        <section className="content-grid">
          <article className="admin-panel posts-panel"><div className="panel-heading"><div><span className="panel-kicker">CONTENT CONTROL</span><h2>Latest posts</h2><p>Monitor publishing and share performance</p></div><button className="text-action" onClick={() => setActiveNav("Posts & content")}>View all <ArrowUpRight size={14}/></button></div><div className="table-tools"><label><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search posts..."/></label><button><span>All status</span><ChevronDown size={13}/></button></div><div className="posts-table-wrap"><table className="posts-table"><thead><tr><th>POST TITLE</th><th>STATUS</th><th>VIEWS</th><th>SHARES</th><th>PERFORMANCE</th></tr></thead><tbody>{filteredPosts.map(post => <tr key={post.title}><td><b>{post.title}</b><small>{post.category}</small></td><td><span className={"status-tag "+post.tone}>{post.status}</span></td><td>{post.views}</td><td>{post.shares}</td><td className={post.trend.startsWith("+") ? "positive" : "muted"}>{post.trend}</td></tr>)}</tbody></table>{filteredPosts.length === 0 && <div className="empty-search">No matching sample posts.</div>}</div></article>
          <article className="admin-panel activity-panel"><div className="panel-heading"><div><span className="panel-kicker">SYSTEM PULSE</span><h2>Recent activity</h2><p>Latest events across your workspace</p></div><button className="panel-more" aria-label="Activity options"><MoreHorizontal/></button></div><div className="activity-list">{activity.map((item, i) => { const Icon = item.icon; return <div className="activity-item" key={item.title}><div className={"activity-icon "+item.tone}><Icon size={15}/></div><div><b>{item.title}</b><p>{item.detail}</p><small>{item.time}</small></div>{i === 0 && <span className="activity-new">NEW</span>}</div>; })}</div><button className="text-action" onClick={() => setActiveNav("Activity logs")}>View activity log <ArrowUpRight size={14}/></button></article>
        </section>
        <section className="bottom-grid">
          <article className="admin-panel category-panel"><div className="panel-heading"><div><span className="panel-kicker">AUDIENCE INTEREST</span><h2>Category performance</h2><p>Sample share of content engagement</p></div></div><div className="category-bars">{[{name:"Fashion & lifestyle",v:88,c:"bar-purple"},{name:"Smartphones",v:72,c:"bar-blue"},{name:"Beauty & skincare",v:64,c:"bar-pink"},{name:"Audio & gadgets",v:53,c:"bar-cyan"},{name:"Home & living",v:39,c:"bar-orange"}].map(b => <div className="category-bar" key={b.name}><span>{b.name}</span><div><i className={b.c} style={{width:b.v+"%"}}/></div><b>{b.v}%</b></div>)}</div></article>
          <article className="admin-panel source-panel"><div className="panel-heading"><div><span className="panel-kicker">AUTOMATION STATUS</span><h2>Source connections</h2><p>Integration readiness overview</p></div><Bolt size={18}/></div><div className="source-row"><span className="source-symbol source-api">API</span><div><b>Product catalogue API</b><small>Awaiting credentials</small></div><span className="source-status waiting">PENDING</span></div><div className="source-row"><span className="source-symbol source-db">DB</span><div><b>Cloudflare D1 database</b><small>Schema setup required</small></div><span className="source-status waiting">PENDING</span></div><div className="source-row"><span className="source-symbol source-aff">AFF</span><div><b>Affiliate networks</b><small>Partner links not supplied</small></div><span className="source-status waiting">PENDING</span></div></article>
        </section>
        <footer className="admin-footer"><span>© 2026 NEXORA BY BASARI</span><span><ShieldCheck size={13}/> ADMIN UI PREVIEW · AUTHENTICATION NOT YET ENABLED</span><a href="/">Open storefront <ArrowUpRight size={13}/></a></footer>
      </> }</div>
    </main>
  </div>;
}
