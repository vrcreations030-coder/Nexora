import test from "node:test";
import assert from "node:assert/strict";
import { getProviderConfig, generateDraft } from "../model-client.mjs";

test("provider is not configured by default", () => assert.throws(() => getProviderConfig({}), /not configured/));
test("rejects non-HTTPS remote model endpoints", () => assert.throws(() => getProviderConfig({NEXORA_AGENT_BASE_URL:"http://example.com/v1",NEXORA_AGENT_MODEL:"m"}), /HTTPS/));
test("allows loopback local model endpoint", () => assert.equal(getProviderConfig({NEXORA_AGENT_BASE_URL:"http://127.0.0.1:1234/v1",NEXORA_AGENT_MODEL:"local"}).model, "local"));
test("sends a text-only draft request without tools", async () => {
 let sent;
 const fakeFetch = async (url, options) => {
  sent = {url, body:JSON.parse(options.body)};
  return {ok:true,json:async()=>({choices:[{message:{content:"Draft result"}}]})};
 };
 const result = await generateDraft({systemPrompt:"Role rules",task:{id:"NEX-1"},env:{NEXORA_AGENT_BASE_URL:"http://127.0.0.1:1234/v1",NEXORA_AGENT_MODEL:"local"},fetchImpl:fakeFetch});
 assert.equal(result.content,"Draft result");
 assert.equal(sent.url,"http://127.0.0.1:1234/v1/chat/completions");
 assert.equal(sent.body.tools,undefined);
 assert.equal(sent.body.max_tokens,1800);
});
