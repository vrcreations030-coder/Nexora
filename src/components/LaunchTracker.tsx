import { useState } from "react";
import { ArrowUpRight, CalendarDays, CircleHelp, Laptop, ShieldCheck, Smartphone } from "lucide-react";

type DeviceType = "all" | "smartphones" | "laptops";
type Confidence = "all" | "confirmed" | "expected" | "rumour";

export default function LaunchTracker() {
  const [device, setDevice] = useState<DeviceType>("all");
  const [confidence, setConfidence] = useState<Confidence>("all");
  const deviceOptions: { value: DeviceType; label: string }[] = [
    { value: "all", label: "All devices" },
    { value: "smartphones", label: "Smartphones" },
    { value: "laptops", label: "Laptops" },
  ];
  const confidenceOptions: { value: Confidence; label: string }[] = [
    { value: "all", label: "All status" },
    { value: "confirmed", label: "Confirmed" },
    { value: "expected", label: "Expected" },
    { value: "rumour", label: "Rumours" },
  ];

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
    <div className="launchEmptyState" role="status">
      <div className="launchEmptyIcon">{device === "laptops" ? <Laptop size={30}/> : device === "smartphones" ? <Smartphone size={30}/> : <CalendarDays size={30}/>}</div>
      <span className="launchEmptyKicker">NO VERIFIED ENTRIES PUBLISHED</span>
      <h3>We’re preparing the launch calendar.</h3>
      <p>{device === "laptops" ? "Laptop" : device === "smartphones" ? "Smartphone" : "Smartphone and laptop"} launch entries will appear here after their dates, pricing and source links are checked. {confidence === "all" ? "Rumours and expectations will always be labelled separately from confirmed announcements." : "The selected status filter is ready; no entries currently meet the publication standard."}</p>
      <div className="launchEmptyChecks"><span><ShieldCheck size={14}/> Official source required</span><span><CircleHelp size={14}/> Unconfirmed details labelled</span></div>
    </div>
    <div className="launchTrackerFoot"><span>NO FABRICATED DATES · NO ASSUMED PRICES</span><a href="#method">How NEXORA checks information <ArrowUpRight size={13}/></a></div>
  </section>;
}
