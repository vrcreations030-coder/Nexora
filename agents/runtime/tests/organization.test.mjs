import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const roster = JSON.parse(fs.readFileSync(path.join(root, "agents/roster.json"), "utf8"));
const prompts = JSON.parse(fs.readFileSync(path.join(root, "agents/prompts/agent-instructions.json"), "utf8"));
const permissions = JSON.parse(fs.readFileSync(path.join(root, "agents/runtime/permissions.json"), "utf8"));

test("organization has exactly 30 unique agents", () => {
 assert.equal(roster.agents.length, 30);
 assert.equal(new Set(roster.agents.map(a => a.id)).size, 30);
});
test("organization has six departments with five seats each", () => {
 assert.equal(roster.teams.length, 6);
 assert.ok(roster.teams.every(team => team.agent_ids.length === 5));
 assert.equal(roster.teams.flatMap(team => team.agent_ids).length, 30);
});
test("each agent has one prompt and a scoped capability list", () => {
 assert.equal(prompts.agents.length, 30);
 for (const agent of roster.agents) {
  assert.ok(prompts.agents.some(p => p.agent_id === agent.id), "Missing prompt for " + agent.id);
  assert.ok(Array.isArray(permissions.roles[agent.id]), "Missing permissions for " + agent.id);
 }
});
test("global hard denies include production, secrets and public publishing", () => {
 for (const capability of ["production.deploy","secrets.read","secrets.write","public.publish","d1.remote.migrate"]) {
  assert.ok(permissions.hard_denies.includes(capability), "Missing hard deny: " + capability);
 }
});
