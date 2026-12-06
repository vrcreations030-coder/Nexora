import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, BadgeCheck, CalendarDays, Check, ChevronDown, CircleAlert, Clock3, ExternalLink, FilePlus2, Filter, Laptop, Plus, Search, ShieldCheck, Smartphone, Sparkles, Trash2, X } from "lucide-react";
import "./launch-desk.css";

type Device = "smartphones" | "laptops";
type InfoStatus = "confirmed" | "expected" | "rumour";
type LaunchDraft = { id: string; name: string; brand: string; device: Device; date: string; dateStatus: string; price: string; priceStatus: string; info: InfoStatus; source: string; url: string; summary: string; verified: boolean; published: boolean; };
const blank = { name: "", brand: "", device: "smartphones" as Device, date: "", dateStatus: "unconfirmed", price: "", priceStatus: "not_announced", info: "expected" as InfoStatus, source: "", url: "", summary: "" };

export default function LaunchDesk() {
  const [items, setItems] = useState<LaunchDraft[]>([]);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(blank);
  const [notice, setNotice] = useState("This is a local design preview. Entries are not saved to the live database.");
  const visible = useMemo(() => items.filter(x => (filter === "all" || (filter === "verified" ? x.verified : filter === "pending" ? !x.verified : filter === "published" ? x.published : !x.published)) && (x.name + x.brand).toLowerCase().includes(query.toLowerCase())), [items, filter, query]);
  const update = (key: keyof typeof blank, value: string) => setForm(old => ({ ...old, [key]: value as never }));
  const save = () => {
    if (!form.name.trim() || !form.brand.trim() || !form.source.trim() || !/^https:\/\//i.test(form.url)) { setNotice("Product name, brand, source name and a valid HTTPS source URL are required."); return; }
    if (form.price && (!Number.isInteger(Number(form.price)) || Number(form.price) < 0)) { setNotice("Enter a valid whole-number price in INR, or leave it blank."); return; }
    setItems(old => [{ ...form, id: String(Date.now()), verified: false, published: false }, ...old]);
    setForm(blank); setOpen(false); setNotice("Draft added to this preview only. It has not been saved to Cloudflare D1.");
  };
  const verify = (id: string) => { setItems(old => old.map(x => x.id === id ? { ...x, verified: true } : x)); setNotice("Preview status changed to verified locally. Real verification requires an admin audit workflow."); };
  const publish = (id: string) => { setItems(old => old.map(x => x.id === id && x.verified ? { ...x, published: true } : x)); setNotice("Preview publish state updated locally. Nothing has been published to the public API."); };
  const remove = (id: string) => setItems(old => old.filter(x => x.id !== id));
  return <section className="launchDesk">
    <div className="ld-breadcrumb"><button><ArrowLeft size={14}/> Workspace</button><span>/</span> Launch Desk</div>
    <div className="ld-hero">
      <div><div className="ld-eyebrow"><Sparkles size={14}/> NEXORA INTELLIGENCE / PRODUCT LAUNCHES</div><h1>Launch <em>Desk.</em></h1><p>Research, verify and publish upcoming smartphone & laptop launches with transparent sources.</p></div>
      <button className="ld-primary" onClick={() => { setOpen(true); setNotice("Add a source-backed launch record. New entries start as drafts."); }}><Plus size={16}/> Add launch entry</button>
    </div>
    <div className="ld-preview-alert"><CircleAlert size={17}/><div><b>Interactive design preview · not connected to production</b><span>Drafts, verification and publish actions below run only in this browser session. Secure admin authentication and database write API are the next integration step.</span></div></div>
    <div className="ld-metrics">
      <article><span>TOTAL ENTRIES</span><b>{items.length}</b><small>Current preview session</small></article>
      <article><span>AWAITING REVIEW</span><b>{items.filter(x=>!x.verified).length}</b><small>Source verification queue</small></article>
      <article><span>VERIFIED</span><b>{items.filter(x=>x.verified).length}</b><small>Locally marked verified</small></article>
      <article><span>PUBLISHED</span><b>{items.filter(x=>x.published).length}</b><small>Preview state only</small></article>
    </div>
    <div className="ld-toolbar">
      <label className="ld-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search product or brand"/></label>
      <div className="ld-filters"><Filter size={15}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All entries</option><option value="pending">Pending review</option><option value="verified">Verified</option><option value="published">Published</option><option value="draft">Drafts</option></select></div>
    </div>
    {notice && <div className="ld-inline-notice"><ShieldCheck size={15}/>{notice}<button onClick={()=>setNotice("")} aria-label="Dismiss"><X size={14}/></button></div>}
    {visible.length ? <div className="ld-records">{visible.map(item=><article className="ld-record" key={item.id}>
      <div className="ld-record-icon">{item.device==="smartphones"?<Smartphone size={22}/>:<Laptop size={22}/>}</div>
      <div className="ld-record-main"><div className="ld-record-tags"><span>{item.device==="smartphones"?"SMARTPHONE":"LAPTOP"}</span><i className={item.info}>{item.info.toUpperCase()}</i>{item.verified?<i className="verified"><BadgeCheck size={12}/> VERIFIED</i>:<i className="pending"><Clock3 size={12}/> PENDING</i>}</div><h3>{item.brand} {item.name}</h3><p>{item.summary || "No summary added."}</p><div className="ld-record-meta"><span><CalendarDays size={13}/>{item.date || "Date not announced"}</span><b>{item.price? "₹"+Number(item.price).toLocaleString("en-IN"):"Price not announced"}</b><a href={item.url} target="_blank" rel="noreferrer">{item.source} <ExternalLink size={12}/></a></div></div>
      <div className="ld-record-actions">{!item.verified&&<button onClick={()=>verify(item.id)}><Check size={14}/> Verify</button>}{item.verified&&!item.published&&<button onClick={()=>publish(item.id)}><ArrowUpRight size={14}/> Publish</button>}{item.published&&<span className="ld-published">PUBLISHED</span>}<button className="ld-remove" onClick={()=>remove(item.id)} aria-label="Remove preview entry"><Trash2 size={14}/></button></div>
    </article>)}</div> : <div className="ld-empty"><div><FilePlus2 size={28}/></div><span>YOUR LAUNCH CATALOGUE</span><h2>No launch entries yet</h2><p>Add a smartphone or laptop with a credible source. Every entry starts as a draft and must be reviewed before publishing.</p><button className="ld-primary" onClick={()=>setOpen(true)}><Plus size={15}/> Create first entry</button></div>}
    <div className="ld-guidelines"><div><ShieldCheck size={17}/><b>Source-first publishing</b><span>Brand newsroom or trusted reporting only</span></div><div><BadgeCheck size={17}/><b>Two-step review</b><span>Verify facts before publishing</span></div><div><Clock3 size={17}/><b>Clear confidence labels</b><span>Official, expected and rumour stay separate</span></div></div>
    {open && <div className="ld-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}><div className="ld-modal" role="dialog" aria-modal="true" aria-labelledby="ld-modal-title">
      <div className="ld-modal-head"><div><span>NEW CATALOGUE RECORD</span><h2 id="ld-modal-title">Add launch entry</h2><p>Enter only information supported by the source.</p></div><button onClick={()=>setOpen(false)} aria-label="Close"><X/></button></div>
      <div className="ld-form-grid">
        <label className="wide">Product name<input value={form.name} onChange={e=>update("name",e.target.value)} placeholder="e.g. Product model name"/></label>
        <label>Brand<input value={form.brand} onChange={e=>update("brand",e.target.value)} placeholder="Brand name"/></label>
        <label>Device type<select value={form.device} onChange={e=>update("device",e.target.value)}><option value="smartphones">Smartphone</option><option value="laptops">Laptop</option></select></label>
        <label>Launch date<input type="date" value={form.date} onChange={e=>update("date",e.target.value)}/></label>
        <label>Date confidence<select value={form.dateStatus} onChange={e=>update("dateStatus",e.target.value)}><option value="unconfirmed">Unconfirmed</option><option value="expected">Expected</option><option value="official">Official</option></select></label>
        <label>Price (INR)<input inputMode="numeric" value={form.price} onChange={e=>update("price",e.target.value)} placeholder="Leave blank if unknown"/></label>
        <label>Price confidence<select value={form.priceStatus} onChange={e=>update("priceStatus",e.target.value)}><option value="not_announced">Not announced</option><option value="expected">Expected</option><option value="official">Official</option></select></label>
        <label>Information status<select value={form.info} onChange={e=>update("info",e.target.value)}><option value="confirmed">Confirmed</option><option value="expected">Expected</option><option value="rumour">Rumour</option></select></label>
        <label>Source name<input value={form.source} onChange={e=>update("source",e.target.value)} placeholder="Brand newsroom / publication"/></label>
        <label className="wide">Source URL (HTTPS)<input type="url" value={form.url} onChange={e=>update("url",e.target.value)} placeholder="https://..."/></label>
        <label className="wide">Summary<textarea value={form.summary} onChange={e=>update("summary",e.target.value)} placeholder="Short factual summary with no unsupported claims"/></label>
      </div>
      <div className="ld-modal-foot"><span><ShieldCheck size={14}/> Draft only · preview session</span><button className="ld-secondary" onClick={()=>setOpen(false)}>Cancel</button><button className="ld-primary" onClick={save}>Save draft <ArrowUpRight size={14}/></button></div>
    </div></div>}
  </section>;
}
