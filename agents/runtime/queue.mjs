#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateTaskSet, transitionTask, dependenciesSatisfied } from "./queue-core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const roster = JSON.parse(fs.readFileSync(path.join(root, "agents/roster.json"), "utf8"));
const agents = new Map(roster.agents.map((a) => [a.id, a]));
const stateDir = path.resolve(process.cwd(), ".nexora-agent-state");
const stateFile = path.join(stateDir, "tasks.json");
const auditFile = path.join(stateDir, "audit.jsonl");
const seedFile = path.join(root, "agents/runtime/seed-tasks.json");

function readTasks() {
  if (!fs.existsSync(stateFile)) return [];
  const tasks = JSON.parse(fs.readFileSync(stateFile, "utf8"));\n  const errors = validateTaskSet(tasks, agents);\n  if (errors.length) throw new Error("Stored task queue failed validation: " + errors.join(" | "));\n  return tasks;
}
function writeTasks(tasks) {
  fs.mkdirSync(stateDir, { recursive: true });
  const temp = stateFile + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(tasks, null, 2) + "\n", { mode: 0o600 });
  fs.renameSync(temp, stateFile);
}
function audit(event) {
  fs.mkdirSync(stateDir, { recursive: true });
  fs.appendFileSync(auditFile, JSON.stringify({ at: new Date().toISOString(), ...event }) + "\n", { mode: 0o600 });
}
function usage() {
  console.log("NEXORA Agent Task Queue (local pilot; no AI execution)");
  console.log("  node agents/runtime/queue.mjs seed");
  console.log("  node agents/runtime/queue.mjs list");
  console.log("  node agents/runtime/queue.mjs claim <NEX-ID> <AGENT-ID>");
  console.log("  node agents/runtime/queue.mjs move <NEX-ID> <ACTOR-ID> <STATUS> [note]");
}
const [command, id, actor, status, ...noteParts] = process.argv.slice(2);
if (command === "seed") {
  if (fs.existsSync(stateFile)) { console.error("Queue already exists; refusing to overwrite."); process.exitCode = 1; }
  else {
    const tasks = JSON.parse(fs.readFileSync(seedFile, "utf8"));
    const errors = validateTaskSet(tasks, agents);
    if (errors.length) { console.error(errors.join("\n")); process.exitCode = 1; }
    else { writeTasks(tasks); audit({ action: "QUEUE_SEEDED", count: tasks.length }); console.log("Seeded " + tasks.length + " pilot tasks in " + stateFile); }
  }
} else if (command === "list") {
  const tasks = readTasks();
  if (!tasks.length) console.log("Queue is empty. Run the seed command.");
  for (const t of tasks) console.log([t.id, t.status, t.agent_id, agents.get(t.agent_id)?.name, "reviewer=" + t.reviewer, t.goal].join(" | "));
} else if (command === "claim" && id && actor) {
  const tasks = readTasks(), task = tasks.find((t) => t.id === id);
  if (!task) { console.error("Task not found."); process.exitCode = 1; }
  else if (task.agent_id !== actor) { console.error("Only the assigned agent can claim this task."); process.exitCode = 1; }
  else if (!dependenciesSatisfied(task, tasks)) { console.error("Dependencies are not complete; task cannot be claimed."); process.exitCode = 1; }
  else {
    try { const updated = transitionTask(task, "IN_PROGRESS", actor, agents); Object.assign(task, updated, { claimed_by: actor }); writeTasks(tasks); audit({ action: "CLAIM", task_id: id, actor }); console.log("Claimed " + id + " for " + agents.get(actor).name); }
    catch (e) { console.error(e.message); process.exitCode = 1; }
  }
} else if (command === "move" && id && actor && status) {
  const tasks = readTasks(), task = tasks.find((t) => t.id === id);
  if (!task) { console.error("Task not found."); process.exitCode = 1; }
  else {
    try {
      if (["READY", "IN_PROGRESS"].includes(status.toUpperCase()) && !dependenciesSatisfied(task, tasks)) throw new Error("Dependencies are not complete; task cannot be started or requeued.");
      const updated = transitionTask(task, status.toUpperCase(), actor, agents); Object.assign(task, updated); const note = noteParts.join(" "); if (note) task.last_note = note; writeTasks(tasks); audit({ action: "TRANSITION", task_id: id, actor, status: task.status, note }); console.log(id + " -> " + task.status); }
    catch (e) { console.error(e.message); process.exitCode = 1; }
  }
} else { usage(); process.exitCode = command ? 2 : 0; }
