import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const policy = JSON.parse(fs.readFileSync(path.join(root, "agents/runtime/permissions.json"), "utf8"));
const roster = JSON.parse(fs.readFileSync(path.join(root, "agents/roster.json"), "utf8"));
const agents = new Map(roster.agents.map((agent) => [agent.id, agent]));

export function authorize(agentId, capability, context = {}) {
  if (!agents.has(agentId)) return { allowed: false, reason: "Unknown agent." };
  if (policy.hard_denies.includes(capability)) return { allowed: false, reason: "Capability is hard-denied; owner approval and a separate secure workflow are required." };
  if (!policy.roles[agentId]?.includes(capability)) return { allowed: false, reason: "Capability is outside this agent's role allowlist." };
  if (context.production || context.remote_database || context.deploy || context.external_spend) return { allowed: false, reason: "Protected environment or external action is blocked." };
  return { allowed: true, reason: "Capability is present in the role allowlist; this is a policy decision, not proof of runtime isolation." };
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : "";
if (import.meta.url === invokedPath) {
  const [agentId, capability] = process.argv.slice(2);
  if (!agentId || !capability) {
    console.log("Usage: node agents/runtime/policy.mjs <AGENT-ID> <capability>");
    process.exitCode = 2;
  } else {
    const result = authorize(agentId, capability);
    console.log((result.allowed ? "ALLOW " : "DENY ") + agentId + " " + capability + " — " + result.reason);
    if (!result.allowed) process.exitCode = 1;
  }
}
