import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, CircleHelp, Laptop, ShieldCheck, Smartphone } from "lucide-react";

type DeviceType = "all" | "smartphones" | "laptops";
type Confidence = "all" | "confirmed" | "expected" | "rumour";
type LaunchEntry = {
  id: string; slug: string; product_name: string; brand: string; device_type: "smartphones" | "laptops";
  launch_date: string | null; launch_date_status: "official" | "expected" | "unconfirmed";
  price_inr: number | null; price_status: "official" | "expected" | "not_announced";
  information_status: "confirmed" | "expected" | "rumour"; summary: string | null;
  source_name: string; source_url: string; verified_at: string;
};

export default function LaunchTracker() {
  const [device, setDevice] = useState<DeviceType>("all");
  const [confidence, setConfidence] = useState<Confidence>("all");
  const [entries, setEntries] = useState<LaunchEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      try {
        const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\\/+$/, "");
        const params = new URLSearchParams({ device, status: confidence, limit: "30" });
        const response = await fetch(base + "/api/v1/launches?" + params.toString(), { signal: controller.signal, headers: { Accept: "application/json" } });
        if (!response.ok) { setUnavailable(true); setEntries([]); return; }
        const payload = await response.json();
        if (payload.success === true && Array.isArray(payload.data)) {
          setEntries(payload.data.filter((entry: LaunchEntry) => entry && typeof entry.id === "string" && typeof entry.source_url === "string" && entry.source_url.startsWith("https://")));
          setUnavailable(false);
        } else { setUnavailable(true); setEntries([]); }
      } catch (error) {
        if (!controller.signal.aborted) { setUnavailable(true); setEntries([]); }
      } finally { if (!controller.signal.aborted) setLoading(false); }
    };
    void load();
    return () => controller.abort();
  }, [device, confidence]);

  const deviceOptions: { value: DeviceType; label: string }[] = [
    { value: "all", label: "All devices" }, { value: "smartphones", label: "Smartphones" }, { value: "laptops", label: "Laptops" },
  ];
  const confidenceOptions: { value: Confidence; label: string }[] = [
    { value: "all", label: "All status" }, { value: "confirmed", label: "Confirmed" }, { value: "expected", label: "Expected" }, { value: "rumour", label: "Rumours" },
  ];
  const statusLabel = (status: LaunchEntry["information_status"]) => status === "confirmed" ? "CONFIRMED" : status === "expected" ? "EXPECTED" : "RUMOUR";
  const dateLabel = (entry: LaunchEntry) => !entry.launch_date ? "Date not announced" : new Date(entry.launch_date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + (entry.launch_date_status === "official" ? " · Official date" : " · Expected date");

  return <section className="launchTracker" id="launch-tracker" aria-labelledby="launch-tracker-title">
    <div className="launchTrackerTop">
      <div className="launchTrackerIntro">
        <span className="launchEyebrow"><CalendarDays size={14}/> THE NEXORA LAUNCH DESK / 05</span>
        <h2 id="launch-tracker-title">What’s next in <em>tech.</em></h2>
        <p>Track upcoming smartphones and laptops, compare launch details and separate official announcements from market expectations.</p>
      </div>
      <div className="launchTrackerSignal"><span className="launchSignalDot"/> SOURCE STANDARD</div>
    </div>
    <div className="launchTrackerControls">
      <div className="launchFilterGroup" aria-label="Filter device type">
        {deviceOptions.map(option => <button type="button" key={option.value} className={device === option.value ? "active" : ""} aria-pressed={device === option.value} onClick={() => setDevice(option.value)}>{option.label}</button>)}
      </div>
      <label className="launchStatusSelect">INFORMATION STATUS
        <select value={confidence} onChange={event => setConfidence(event.target.value as Confidence)}>
          {confidenceOptions.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
        </select>
      </label>
    </div>
    <div className="launchLegend">
      <span><i className="confirmed"/> <b>Confirmed</b> Official brand announcement</span>
      <span><i className="expected"/> <b>Expected</b> Credible reporting, not official</span>
      <span><i className="rumour"/> <b>Rumour</b> Unconfirmed information</span>
    </div>
    {loading ? <div className="launchEmptyState" role="status"><div className="launchEmptyIcon"><CalendarDays size={30}/></div><h3>Checking verified launch entries…</h3><p>Loading published records from the NEXORA launch catalogue.</p></div> : entries.length > 0 ? <div className="launchEntriesGrid">{entries.map(entry => <article className="launchEntryCard" key={entry.id}>
      <div className="launchEntryTop"><span className={"launchStatusBadge " + entry.information_status}>{statusLabel(entry.information_status)}</span><span>{entry.device_type === "smartphones" ? <Smartphone size={13}/> : <Laptop size={13}/>} {entry.device_type === "smartphones" ? "SMARTPHONE" : "LAPTOP"}</span></div>
      <small className="launchEntryBrand">{entry.brand}</small><h3>{entry.product_name}</h3>
      <p>{entry.summary || "Further product details have not been supplied by the source."}</p>
      <div className="launchEntryFacts"><span><CalendarDays size={13}/> {dateLabel(entry)}</span><strong>{entry.price_inr === null ? "Price not announced" : "₹" + entry.price_inr.toLocaleString("en-IN") + (entry.price_status === "official" ? " · Official" : " · Expected")}</strong></div>
      <div className="launchEntrySource"><span>Source: {entry.source_name} · Checked {new Date(entry.verified_at).toLocaleDateString("en-IN")}</span><a href={entry.source_url} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={13}/></a></div>
    </article>)}</div> : <div className="launchEmptyState" role="status">
      <div className="launchEmptyIcon">{device === "laptops" ? <Laptop size={30}/> : device === "smartphones" ? <Smartphone size={30}/> : unavailable ? <CircleHelp size={30}/> : <CalendarDays size={30}/>}</div>
      <span className="launchEmptyKicker">{unavailable ? "LAUNCH DATA NOT CONNECTED" : "NO VERIFIED ENTRIES PUBLISHED"}</span>
      <h3>{unavailable ? "Launch data is temporarily unavailable." : "We’re preparing the launch calendar."}</h3>
      <p>{unavailable ? "The launch catalogue API or database migration is not ready yet. Please check back after the data service is configured." : "No published entries currently match these filters. Launch details will appear after their dates, prices and source links are checked. Rumours and expectations remain separate from official announcements."}</p>
      <div className="launchEmptyChecks"><span><ShieldCheck size={14}/> Official source required</span><span><CircleHelp size={14}/> Unconfirmed details labelled</span></div>
    </div>}
    <div className="launchTrackerFoot"><span>NO FABRICATED DATES · NO ASSUMED PRICES</span><a href="#method">How NEXORA checks information <ArrowUpRight size={13}/></a></div>
  </section>;
}
