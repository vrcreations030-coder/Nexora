import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const queueScript = path.join(root, "agents/runtime/queue.mjs");

function run(cwd, ...args) {
  return spawnSync(process.execPath, [queueScript, ...args], { cwd, encoding: "utf8" });
}

test("queue refuses to claim or start a task with incomplete dependencies", (t) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "nexora-queue-test-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));

  const seeded = run(cwd, "seed");
  assert.equal(seeded.status, 0, seeded.stderr || seeded.stdout);

  const statePath = path.join(cwd, ".nexora-agent-state", "tasks.json");
  const tasks = JSON.parse(fs.readFileSync(statePath, "utf8"));
  const downstream = tasks.find((task) => task.id === "NEX-PILOT-002");
  downstream.status = "READY";
  fs.writeFileSync(statePath, JSON.stringify(tasks, null, 2));

  const claim = run(cwd, "claim", "NEX-PILOT-002", "AG02");
  assert.notEqual(claim.status, 0);
  assert.match(claim.stderr, /Dependencies are not complete/);

  const directStart = run(cwd, "move", "NEX-PILOT-002", "AG02", "IN_PROGRESS");
  assert.notEqual(directStart.status, 0);
  assert.match(directStart.stderr, /Dependencies are not complete/);
});
