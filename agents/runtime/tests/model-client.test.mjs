import test from "node:test";
import assert from "node:assert/strict";
import { getProviderConfig, generateDraft } from "../model-client.mjs";

const localEnv = { NEXORA_AGENT_BASE_URL: "http://127.0.0.1:1234/v1", NEXORA_AGENT_MODEL: "local" };
const response = (body, headers = {}) => ({
  ok: true,
  status: 200,
  headers: { get: (name) => headers[name.toLowerCase()] ?? null },
  text: async () => body
});

test("provider is not configured by default", () => assert.throws(() => getProviderConfig({}), /not configured/));
test("rejects non-HTTPS remote model endpoints", () => assert.throws(() => getProviderConfig({ NEXORA_AGENT_BASE_URL: "http://example.com/v1", NEXORA_AGENT_MODEL: "m" }), /HTTPS/));
test("allows loopback local model endpoint", () => assert.equal(getProviderConfig(localEnv).model, "local"));
test("rejects URL credentials, query strings and fragments", () => {
  assert.throws(() => getProviderConfig({ ...localEnv, NEXORA_AGENT_BASE_URL: "http://user:pass@127.0.0.1:1234/v1" }), /Credentials/);
  assert.throws(() => getProviderConfig({ ...localEnv, NEXORA_AGENT_BASE_URL: "http://127.0.0.1:1234/v1?token=x" }), /query parameters/);
  assert.throws(() => getProviderConfig({ ...localEnv, NEXORA_AGENT_BASE_URL: "http://127.0.0.1:1234/v1#frag" }), /fragments/);
});
test("sends a text-only draft request and rejects redirects", async () => {
  let sent;
  const fakeFetch = async (url, options) => {
    sent = { url, options, body: JSON.parse(options.body) };
    return response(JSON.stringify({ choices: [{ message: { content: "Draft result" } }] }));
  };
  const result = await generateDraft({ systemPrompt: "Role rules", task: { id: "NEX-1" }, env: localEnv, fetchImpl: fakeFetch });
  assert.equal(result.content, "Draft result");
  assert.equal(sent.url, "http://127.0.0.1:1234/v1/chat/completions");
  assert.equal(sent.options.redirect, "error");
  assert.equal(sent.body.tools, undefined);
  assert.equal(sent.body.max_tokens, 1800);
});
test("rejects provider responses larger than 128 KiB", async () => {
  await assert.rejects(
    () => generateDraft({ systemPrompt: "Role rules", task: { id: "NEX-1" }, env: localEnv, fetchImpl: async () => response("x".repeat(131073)) }),
    /128 KiB/
  );
});
test("rejects malformed provider JSON", async () => {
  await assert.rejects(
    () => generateDraft({ systemPrompt: "Role rules", task: { id: "NEX-1" }, env: localEnv, fetchImpl: async () => response("{not-json") }),
    /invalid JSON/
  );
});
