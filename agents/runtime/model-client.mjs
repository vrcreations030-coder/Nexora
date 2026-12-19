export function getProviderConfig(env = process.env) {
  const baseUrl = env.NEXORA_AGENT_BASE_URL;
  const model = env.NEXORA_AGENT_MODEL;
  if (!baseUrl || !model) throw new Error("Model provider is not configured. Set NEXORA_AGENT_BASE_URL and NEXORA_AGENT_MODEL locally; do not commit credentials.");
  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new Error("Provider URL must be a valid absolute URL.");
  }
  const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && localHosts.has(url.hostname))) {
    throw new Error("Provider URL must use HTTPS, except a loopback local model endpoint.");
  }
  if (url.username || url.password) throw new Error("Credentials must not be embedded in the provider URL.");
  if (url.search || url.hash) throw new Error("Provider URL must not contain query parameters or fragments.");
  if (!model.trim()) throw new Error("Provider model identifier cannot be blank.");
  return { baseUrl: url.toString().replace(/\/+$/, ""), model: model.trim(), apiKey: env.NEXORA_AGENT_API_KEY || "" };
}

export async function generateDraft({ systemPrompt, task, env = process.env, fetchImpl = fetch }) {
  const config = getProviderConfig(env);
  const endpoint = config.baseUrl.endsWith("/chat/completions") ? config.baseUrl : config.baseUrl + "/chat/completions";
  const headers = { "Content-Type": "application/json", "Accept": "application/json" };
  if (config.apiKey) headers.Authorization = "Bearer " + config.apiKey;
  const response = await fetchImpl(endpoint, {
    method: "POST",
    headers,
    redirect: "error",
    body: JSON.stringify({
      model: config.model,
      temperature: 0.2,
      max_tokens: 1800,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Complete this assigned task as a draft only. Do not claim to have used tools or changed files. Return structured work, evidence gaps, risks and reviewer handoff.\\n\\n" + JSON.stringify(task) }
      ]
    }),
    signal: AbortSignal.timeout(90000)
  });
  if (!response.ok) throw new Error("Model provider returned HTTP " + response.status + ".");
  const declaredLength = Number(response.headers?.get?.("content-length") || 0);
  if (declaredLength > 131072) throw new Error("Model provider response exceeded the 128 KiB safety limit.");
  const raw = await response.text();
  if (Buffer.byteLength(raw, "utf8") > 131072) throw new Error("Model provider response exceeded the 128 KiB safety limit.");
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    throw new Error("Model provider returned invalid JSON.");
  }
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) throw new Error("Provider response did not contain a text draft.");
  return { content: content.slice(0, 30000), model: config.model, provider_endpoint: endpoint };
}
