import { useMemo, useState } from "react";
import { Activity, ArrowLeft, Bot, CheckCircle2, ChevronRight, CircleAlert, Clock3, Command, LockKeyhole, Search, ShieldCheck, Users } from "lucide-react";
import "./agent-command-centre.css";

type Agent = { id: string; name: string; role: string; team: string; lead: string };
const agentRows: Array<[string, string, string, string, string]> = [
  ["AG01","Kittu","Chief of Staff / Orchestrator","Executive Office & Coordination","Kittu"],
  ["AG02","Kanistha Chaudhary","Operations & Delivery Manager","Executive Office & Coordination","Kittu"],
  ["AG03","Bhoopendra Patel","Product Strategy Lead","Executive Office & Coordination","Kittu"],
  ["AG04","Payal Shrivas","UX Research & Design Lead","Executive Office & Coordination","Kittu"],
  ["AG05","Rishabh Shrivas","Engineering Lead","Executive Office & Coordination","Kittu"],
  ["AG06","Gopal Shukla","Merchant Integration Specialist","Product Data & Merchant Intelligence","Bhoopendra Patel"],
  ["AG07","Sachin Patel","Product Catalogue Curator","Product Data & Merchant Intelligence","Bhoopendra Patel"],
  ["AG08","Ankita Mishra","Offer Verification Analyst","Product Data & Merchant Intelligence","Bhoopendra Patel"],
  ["AG09","Nitesh Kumar","Price Intelligence Analyst","Product Data & Merchant Intelligence","Bhoopendra Patel"],
  ["AG10","Vicky Shrivas","Launch & Availability Analyst","Product Data & Merchant Intelligence","Bhoopendra Patel"],
  ["AG11","Aarav Verma","Frontend Engineer","Engineering & Platform","Rishabh Shrivas"],
  ["AG12","Meera Joshi","Backend Engineer","Engineering & Platform","Rishabh Shrivas"],
  ["AG13","Devansh Tiwari","Database Engineer","Engineering & Platform","Rishabh Shrivas"],
  ["AG14","Ishita Rao","API Integration Engineer","Engineering & Platform","Rishabh Shrivas"],
  ["AG15","Arjun Soni","Performance Engineer","Engineering & Platform","Rishabh Shrivas"],
  ["AG16","Kavya Singh","AI Shopping Advisor Engineer","AI Research & Automation","Kittu"],
  ["AG17","Manav Gupta","Semantic Search Engineer","AI Research & Automation","Kittu"],
  ["AG18","Sana Khan","AI Content Researcher","AI Research & Automation","Kittu"],
  ["AG19","Rohit Yadav","Workflow Automation Engineer","AI Research & Automation","Kittu"],
  ["AG20","Tanya Mishra","Agent Quality & Prompt Engineer","AI Research & Automation","Kittu"],
  ["AG21","Ashish Awasthi","Security Lead","Security, Quality & Reliability","Ashish Awasthi"],
  ["AG22","Neha Sharma","Application Security Tester","Security, Quality & Reliability","Ashish Awasthi"],
  ["AG23","Aditya Raj","QA & Test Engineer","Security, Quality & Reliability","Ashish Awasthi"],
  ["AG24","Priya Patel","Accessibility & Mobile QA","Security, Quality & Reliability","Ashish Awasthi"],
  ["AG25","Harsh Vardhan","Reliability & Observability Engineer","Security, Quality & Reliability","Ashish Awasthi"],
  ["AG26","Simran Kaur","Affiliate Operations Manager","Growth, Revenue & Customer Experience","Kanistha Chaudhary"],
  ["AG27","Yash Thakur","SEO & Editorial Specialist","Growth, Revenue & Customer Experience","Kanistha Chaudhary"],
  ["AG28","Diya Sharma","Customer Experience Analyst","Growth, Revenue & Customer Experience","Kanistha Chaudhary"],
  ["AG29","Rahul Mishra","Revenue & Analytics Analyst","Growth, Revenue & Customer Experience","Kanistha Chaudhary"],
  ["AG30","Pooja Verma","Partnerships & Growth Researcher","Growth, Revenue & Customer Experience","Kanistha Chaudhary"]
 ];
const agents: Agent[] = agentRows.map(([id,name,role,team,lead]) => ({id,name,role,team,lead}));
const teams = ["Executive Office & Coordination","Product Data & Merchant Intelligence","Engineering & Platform","AI Research & Automation","Security, Quality & Reliability","Growth, Revenue & Customer Experience"];
export default function AgentCommandCentre() {
  const [selectedTeam,setSelectedTeam] = useState("All departments");
  const [query,setQuery] = useState("");
  const visible = useMemo(() => agents.filter(a => (selectedTeam === "All departments" || a.team === selectedTeam) && (a.id+a.name+a.role+a.team).toLowerCase().includes(query.toLowerCase())),[selectedTeam,query]);
  return <main className="agent-centre">
    <header className="acc-top"><a href="/admin"><ArrowLeft size={16}/> Admin workspace</a><span><LockKeyhole size={14}/> OWNER PREVIEW · SAFE MODE</span></header>
    <section className="acc-hero">
      <div className="acc-kicker"><Command size={15}/> NEXORA / OPERATIONS INTELLIGENCE</div>
      <h1>Agent <em>Command Centre</em></h1>
      <p>One coordinated team. Six specialist departments. Clear responsibilities, controlled permissions and review before release.</p>
      <div className="acc-status"><i/> FOUNDATION READY <b>·</b> MODEL PROVIDER NOT CONFIGURED <b>·</b> NO LIVE WORKERS</div>
    </section>
    <section className="acc-warning"><CircleAlert size={18}/><div><b>Honest runtime status</b><span>These are 30 defined specialist roles, not 30 currently running AI sessions. The task queue and draft-only runner are implemented on this development branch; live model execution requires an owner-configured provider. Nothing here changes production.</span></div></section>
    <section className="acc-stats">
      <article><Users/><strong>30</strong><span>ROLE DEFINITIONS</span></article>
      <article><Activity/><strong>06</strong><span>DEPARTMENTS</span></article>
      <article><ShieldCheck/><strong>01</strong><span>SHARED GOVERNANCE</span></article>
      <article><Clock3/><strong>0</strong><span>LIVE WORKERS</span></article>
    </section>
    <section className="acc-section-head"><div><span>TEAM DIRECTORY</span><h2>People & responsibilities</h2></div><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search agents or roles"/></label></section>
    <div className="acc-filters"><button className={selectedTeam==="All departments"?"active":""} onClick={()=>setSelectedTeam("All departments")}>All · 30</button>{teams.map((team,i)=><button key={team} className={selectedTeam===team?"active":""} onClick={()=>setSelectedTeam(team)}>{String(i+1).padStart(2,"0")} · {team}</button>)}</div>
    <section className="acc-grid">{visible.map(agent=><article className="acc-agent" key={agent.id}><div className="acc-agent-top"><span>{agent.id}</span><i>DEFINED ROLE</i></div><div className="acc-agent-name"><span><Bot size={17}/></span><div><b>{agent.name}</b><small>{agent.role}</small></div></div><div className="acc-agent-foot"><span>{agent.team}</span><small>Lead: {agent.lead}</small></div></article>)}</section>
    {!visible.length && <div className="acc-empty">No matching agent found.</div>}
    <section className="acc-gates"><div><CheckCircle2/><div><b>Protected by default</b><span>Production writes, merges, deployments, remote database migrations, secret access and spending remain blocked without explicit owner approval.</span></div></div><div><ShieldCheck/><div><b>Independent review</b><span>Agents cannot approve their own work. Every draft must be reviewed and verified before it can be considered for release.</span></div></div><div><ChevronRight/><div><b>Next build milestone</b><span>Connect a secure task API and provider configuration, then add authenticated owner controls and live audit events.</span></div></div></section>
    <footer className="acc-footer">NEXORA · TECHNOLOGY. DECODED. <span>DEVELOPMENT BRANCH ONLY</span></footer>
  </main>;
}
