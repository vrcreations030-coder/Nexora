#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const roster = JSON.parse(fs.readFileSync(path.join(root, "agents/roster.json"), "utf8"));
const byId = new Map(roster.agents.map((agent) => [agent.id, agent]));
const usage = "Usage: node agents/runtime/guard.mjs list | validate <task.json>";

function fail(message) {
  console.error("BLOCKED: " + message);
  process.exitCode = 1;
}

function listAgents() {
  for (const team of roster.teams) {
    console.log("\n" + team.department + " — Lead: " + team.team_lead);
    for (const id of team.agent_ids) {
      const agent = byId.get(id);
      console.log("  " + id + "  " + agent.name + " — " + agent.role);
    }
  }
}

function validateTask(file) {
  const task = JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
  const required = ["id", "agent_id", "goal", "scope_paths", "output", "acceptance", "reviewer", "target_branch", "mode"];
  const missing = required.filter((key) => task[key] === undefined || task[key] === null || task[key] === "");
  if (missing.length) return fail("Missing required fields: " + missing.join(", "));
  const agent = byId.get(task.agent_id);
  if (!agent) return fail("Unknown agent_id: " + task.agent_id);
  if (!Array.isArray(task.scope_paths) || task.scope_paths.length === 0) return fail("scope_paths must be a non-empty array.");
  if (task.target_branch !== "ai-upgrade/phase-0-foundation") return fail("Only the approved upgrade branch is allowed.");
  if (!["read", "draft", "write"].includes(task.mode)) return fail("mode must be read, draft, or write.");
  if (task.mode === "write" && !task.scope_paths.every((p) => typeof p === "string" && !p.startsWith("/") && !p.split("/").includes(".."))) return fail("Write paths must be safe repository-relative paths.");
  if (task.reviewer === task.agent_id) return fail("Self-review is prohibited.");
  if (task.production_access === true || task.remote_d1_migration === true || task.deploy === true || task.external_spend === true) return fail("Production, remote D1, deployment and spend actions require owner approval and are disabled.");
  if (task.mode === "write" && task.owner_approved_write !== true) return fail("Upgrade-branch write requires explicit owner-approved task scope.");
  if (task.mode === "write" && (!Array.isArray(task.allowed_paths) || task.allowed_paths.length === 0)) return fail("Write tasks must declare allowed_paths.");
  if (task.mode === "write" && task.scope_paths.some((p) => !task.allowed_paths.some((allowed) => p === allowed || (allowed.endsWith("/**") && p.startsWith(allowed.slice(0, -3))))) ) return fail("A requested path falls outside allowed_paths.");
  console.log("TASK ACCEPTED FOR " + task.mode.toUpperCase() + " REVIEW");
  console.log("Agent: " + agent.name + " (" + agent.id + ") — " + agent.role);
  console.log("Department: " + agent.department);
  console.log("Reviewer: " + task.reviewer);
  console.log("Branch: " + task.target_branch);
  console.log("Scope: " + task.scope_paths.join(", "));
  console.log("Note: this validates task policy only; it does not start an AI model or execute tools.");
}

const [command, file] = process.argv.slice(2);
if (command === "list") listAgents();
else if (command === "validate" && file) validateTask(file);
else {
  console.log(usage);
  process.exitCode = 2;
}
