import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const roster = JSON.parse(readFileSync(new URL("../../roster.json", import.meta.url), "utf8"));
const policy = JSON.parse(readFileSync(new URL("../permissions.json", import.meta.url), "utf8"));
const ids = Array.from({ length: 30 }, (_, index) => `AG${String(index + 1).padStart(2, "0")}`);

test("roster contains exactly 30 unique, fully described agent roles", () => {
  assert.equal(roster.agents.length, 30);
  assert.deepEqual(roster.agents.map((agent) => agent.id).sort(), ids);
  assert.equal(new Set(roster.agents.map((agent) => agent.name)).size, 30);
  for (const agent of roster.agents) {
    assert.ok(agent.name?.trim(), `${agent.id} needs a name`);
    assert.ok(agent.role?.trim(), `${agent.id} needs a role`);
    assert.ok(agent.department?.trim(), `${agent.id} needs a department`);
    assert.ok(agent.mission?.trim(), `${agent.id} needs a mission`);
    assert.ok(agent.reviewer?.trim(), `${agent.id} needs an independent review rule`);
  }
});

test("six departments assign every agent exactly once with matching leadership", () => {
  assert.equal(roster.teams.length, 6);
  const assigned = roster.teams.flatMap((team) => team.agent_ids);
  assert.equal(assigned.length, 30);
  assert.deepEqual([...assigned].sort(), ids);
  assert.equal(new Set(assigned).size, 30);
  for (const team of roster.teams) {
    assert.equal(team.agent_ids.length, 5, `${team.department} must contain five roles`);
    for (const id of team.agent_ids) {
      const agent = roster.agents.find((item) => item.id === id);
      assert.ok(agent, `Unknown roster ID ${id}`);
      assert.equal(agent.department, team.department);
      assert.equal(agent.team_lead, team.team_lead);
    }
  }
});

test("permission policy covers exactly the roster and has no empty or duplicate grants", () => {
  assert.deepEqual(Object.keys(policy.roles).sort(), ids);
  for (const [id, capabilities] of Object.entries(policy.roles)) {
    assert.ok(capabilities.length > 0, `${id} must have explicit capabilities`);
    assert.equal(new Set(capabilities).size, capabilities.length, `${id} has duplicate capabilities`);
    for (const capability of capabilities) {
      assert.equal(typeof capability, "string");
      assert.ok(capability.trim());
      assert.ok(!policy.hard_denies.includes(capability), `${id} must not be granted hard-denied ${capability}`);
    }
  }
});

test("default policy keeps production, deployment, spending, secrets and customer data denied", () => {
  for (const key of ["production", "remote_database", "deploy", "external_spend", "public_posting", "secret_access", "customer_personal_data"]) {
    assert.equal(policy.defaults[key], false, `${key} must default to false`);
  }
  assert.equal(policy.defaults.approved_spend_usd, 0);
  for (const capability of [
    "production.write", "production.deploy", "d1.remote.migrate", "secrets.read",
    "secrets.write", "payments.execute", "purchase.execute", "public.publish",
    "customer_pii.read", "credential.export", "permission.escalate"
  ]) {
    assert.ok(policy.hard_denies.includes(capability), `Missing hard deny: ${capability}`);
  }
});
