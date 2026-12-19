import { useMemo, useState } from "react";
import { Activity, ArrowLeft, Bot, CheckCircle2, ChevronRight, CircleAlert, Clock3, Command, LockKeyhole, Search, ShieldCheck, Users } from "lucide-react";
import roster from "../../agents/roster.json";
import "./agent-command-centre.css";

type Agent = { id: string; name: string; role: string; team: string; lead: string };
type RosterAgent = { id: string; name: string; role: string; department: string; team_lead: string };
type RosterTeam = { department: string; team_lead: string; agent_ids: string[] };
const rosterAgents = roster.agents as RosterAgent[];
const rosterTeams = roster.teams as RosterTeam[];
const agents: Agent[] = rosterAgents.map((agent) => ({
  id: agent.id,
  name: agent.name,
  role: agent.role,
  team: agent.department,
  lead: agent.team_lead,
}));
const teams = rosterTeams.map((team) => team.department);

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
    <section className="acc-warning"><CircleAlert size={18}/><div><b>Honest runtime status</b><span>These are {agents.length} defined specialist roles, not {agents.length} currently running AI sessions. The task queue and draft-only runner are implemented on this development branch; live model execution requires an owner-configured provider. Nothing here changes production.</span></div></section>
    <section className="acc-stats">
      <article><Users/><strong>{agents.length}</strong><span>ROLE DEFINITIONS</span></article>
      <article><Activity/><strong>{teams.length.toString().padStart(2,"0")}</strong><span>DEPARTMENTS</span></article>
      <article><ShieldCheck/><strong>01</strong><span>SHARED GOVERNANCE</span></article>
      <article><Clock3/><strong>0</strong><span>LIVE WORKERS</span></article>
    </section>
    <section className="acc-section-head"><div><span>TEAM DIRECTORY</span><h2>People & responsibilities</h2></div><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search agents or roles"/></label></section>
    <div className="acc-filters"><button className={selectedTeam==="All departments"?"active":""} onClick={()=>setSelectedTeam("All departments")}>All · {agents.length}</button>{teams.map((team,i)=><button key={team} className={selectedTeam===team?"active":""} onClick={()=>setSelectedTeam(team)}>{String(i+1).padStart(2,"0")} · {team}</button>)}</div>
    <section className="acc-grid">{visible.map(agent=><article className="acc-agent" key={agent.id}><div className="acc-agent-top"><span>{agent.id}</span><i>DEFINED ROLE</i></div><div className="acc-agent-name"><span><Bot size={17}/></span><div><b>{agent.name}</b><small>{agent.role}</small></div></div><div className="acc-agent-foot"><span>{agent.team}</span><small>Lead: {agent.lead}</small></div></article>)}</section>
    {!visible.length && <div className="acc-empty">No matching agent found.</div>}
    <section className="acc-gates"><div><CheckCircle2/><div><b>Protected by default</b><span>Production writes, merges, deployments, remote database migrations, secret access and spending remain blocked without explicit owner approval.</span></div></div><div><ShieldCheck/><div><b>Independent review</b><span>Agents cannot approve their own work. Every draft must be reviewed and verified before it can be considered for release.</span></div></div><div><ChevronRight/><div><b>Next build milestone</b><span>Connect a secure task API and provider configuration, then add authenticated owner controls and live audit events.</span></div></div></section>
    <footer className="acc-footer">NEXORA · TECHNOLOGY. DECODED. <span>DEVELOPMENT BRANCH ONLY</span></footer>
  </main>;
}
