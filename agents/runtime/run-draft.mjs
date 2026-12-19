#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateDraft } from "./model-client.mjs";
import { validateTaskSet, dependenciesSatisfied } from "./queue-core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const roster = JSON.parse(fs.readFileSync(path.join(root, "agents/roster.json"), "utf8"));
const prompts = JSON.parse(fs.readFileSync(path.join(root, "agents/prompts/agent-instructions.json"), "utf8"));
const agents = new Map(roster.agents.map(a => [a.id, a]));
const stateDir = path.resolve(process.cwd(), ".nexora-agent-state");
const stateFile = path.join(stateDir, "tasks.json");
const auditFile = path.join(stateDir, "audit.jsonl");
const [taskId, agentId] = process.argv.slice(2);

if (!taskId || !agentId || !fs.existsSync(stateFile)) {
  console.error("Usage: node agents/runtime/run-draft.mjs <NEX-ID> <AGENT-ID> (seed the local queue first)");
  process.exitCode = 2;
} else {
  const tasks = JSON.parse(fs.readFileSync(stateFile, "utf8"));
  const errors = validateTaskSet(tasks, agents);
  if (errors.length) throw new Error("Stored task queue failed validation: " + errors.join(" | "));
  const task = tasks.find(t => t.id === taskId);
  const agent = agents.get(agentId);
  const prompt = prompts.agents.find(p => p.agent_id === agentId);
  if (!task || !agent || !prompt) {
    console.error("Unknown task or agent.");
    process.exitCode = 1;
  } else if (task.agent_id !== agentId || task.status !== "IN_PROGRESS") {
    console.error("Task must be claimed by its assigned agent before draft generation.");
    process.exitCode = 1;
  } else if (!dependenciesSatisfied(task, tasks)) {
    console.error("Task dependencies are incomplete; refusing model execution.");
    process.exitCode = 1;
  } else {
    try {
      const result = await generateDraft({ systemPrompt: prompt.system_prompt, task });
      const outputDir = path.join(stateDir, "outputs");
      fs.mkdirSync(outputDir, { recursive: true });
      const safeTaskId = taskId.replace(/[^A-Z0-9-]/g, "_");
      const safeAgentId = agentId.replace(/[^A-Z0-9-]/g, "_");
      const outputFile = path.join(outputDir, safeTaskId + "-" + safeAgentId + ".md");
      const body = "# " + taskId + " — " + agent.name + "\n\n" + result.content + "\n\n---\nModel: " + result.model + "\nGenerated: " + new Date().toISOString() + "\nStatus: DRAFT — independent review required.\n";
      fs.writeFileSync(outputFile, body, { mode: 0o600 });
      fs.appendFileSync(auditFile, JSON.stringify({ at: new Date().toISOString(), action: "MODEL_DRAFT_CREATED", task_id: taskId, agent_id: agentId, model: result.model, output: path.relative(stateDir, outputFile) }) + "\n", { mode: 0o600 });
      console.log("Draft saved locally: " + path.relative(process.cwd(), outputFile));
      console.log("No repository files were changed and no task was auto-approved.");
    } catch (error) {
      console.error("DRAFT NOT CREATED: " + error.message);
      process.exitCode = 1;
    }
  }
}
