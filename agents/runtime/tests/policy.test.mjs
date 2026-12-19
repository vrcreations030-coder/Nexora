import test from "node:test";
import assert from "node:assert/strict";
import { authorize } from "../policy.mjs";

test("agent is allowed a capability in its role", () => assert.equal(authorize("AG21", "security.review").allowed, true));
test("agent cannot borrow another department capability", () => assert.equal(authorize("AG11", "merchant.research").allowed, false));
test("production deployment is always denied", () => assert.equal(authorize("AG05", "code.review", { deploy: true }).allowed, false));
test("secret access is hard denied", () => assert.equal(authorize("AG01", "secrets.read").allowed, false));
test("unknown agent is denied", () => assert.equal(authorize("AG99", "task.read").allowed, false));
