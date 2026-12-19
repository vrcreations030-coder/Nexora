import test from "node:test";
import assert from "node:assert/strict";
import { validateTaskRecord, validateTaskSet, transitionTask, dependenciesSatisfied } from "../queue-core.mjs";

const agents = new Map(["AG01","AG02","AG05","AG21","AG23"].map(id => [id, { id }]));
const task = { id:"NEX-TEST-1", agent_id:"AG05", reviewer:"AG21", goal:"test", scope_paths:["agents/runtime"], output:"report", acceptance:["works"], target_branch:"ai-upgrade/phase-0-foundation", status:"READY", production_access:false, remote_d1_migration:false, deploy:false, external_spend:false };

test("accepts a correctly scoped pilot task", () => assert.deepEqual(validateTaskRecord(task, agents), []));
test("rejects self-review", () => assert.ok(validateTaskRecord({...task, reviewer:"AG05"}, agents).some(x => x.includes("Self-review"))));
test("rejects production access", () => assert.ok(validateTaskRecord({...task, production_access:true}, agents).some(x => x.includes("blocked"))));
test("rejects absolute and traversal scope paths", () => {
  assert.ok(validateTaskRecord({...task, scope_paths:["/etc/passwd"]}, agents).some(x => x.includes("repository-relative")));
  assert.ok(validateTaskRecord({...task, scope_paths:["agents/../.env"]}, agents).some(x => x.includes("repository-relative")));
  assert.ok(validateTaskRecord({...task, scope_paths:["agents\\runtime"]}, agents).some(x => x.includes("repository-relative")));
});
test("only the accountable agent can start work", () => assert.throws(() => transitionTask(task, "IN_PROGRESS", "AG02", agents), /accountable agent/));
test("assigned agent can submit for review", () => assert.equal(transitionTask({...task, status:"IN_PROGRESS"}, "REVIEW", "AG05", agents).status, "REVIEW"));
test("only independent reviewer can verify", () => assert.throws(() => transitionTask({...task, status:"REVIEW"}, "VERIFIED", "AG05", agents), /independent reviewer/));
test("reviewer can verify and coordinator can close", () => {
  const verified = transitionTask({...task, status:"REVIEW"}, "VERIFIED", "AG21", agents);
  assert.equal(transitionTask(verified, "DONE", "AG01", agents).status, "DONE");
});
test("completed work cannot be reopened", () => assert.throws(() => transitionTask({...task, status:"DONE"}, "READY", "AG01", agents), /Invalid transition/));
test("dependency gate keeps downstream tasks blocked until prerequisites are done", () => {
  const downstream = { id:"NEX-TEST-2", dependencies:["NEX-TEST-1"] };
  assert.equal(dependenciesSatisfied(downstream, [{id:"NEX-TEST-1",status:"REVIEW"}]), false);
  assert.equal(dependenciesSatisfied(downstream, [{id:"NEX-TEST-1",status:"DONE"}]), true);
});
test("task set rejects duplicate IDs, missing dependencies and cycles", () => {
  const a = {...task, dependencies:["NEX-TEST-2"]};
  const b = {...task, id:"NEX-TEST-2", agent_id:"AG23", reviewer:"AG05", dependencies:["NEX-TEST-1"]};
  assert.ok(validateTaskSet([a,b], agents).some(x => x.includes("cycle")));
  assert.ok(validateTaskSet([task, task], agents).some(x => x.includes("duplicate task ID")));
  assert.ok(validateTaskSet([{...task, dependencies:["NEX-MISSING"]}], agents).some(x => x.includes("missing dependency")));
});
