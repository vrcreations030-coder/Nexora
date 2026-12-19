# Model provider adapter (draft-only)

The runtime includes a provider-neutral client for OpenAI-compatible chat-completions endpoints. It is deliberately text-only: no tool/function calling, no file access, no GitHub/Cloudflare actions and no automatic task approval.

Configure locally (never commit these values):
- `NEXORA_AGENT_BASE_URL`: HTTPS provider base URL, or loopback HTTP for a local model server (for example `http://127.0.0.1:1234/v1`).
- `NEXORA_AGENT_MODEL`: exact model identifier supported by that endpoint.
- `NEXORA_AGENT_API_KEY`: optional for local servers; required by many hosted providers.

Run:
```bash
npm run agents:seed
node agents/runtime/queue.mjs claim NEX-PILOT-001 AG01
node agents/runtime/run-draft.mjs NEX-PILOT-001 AG01
```

A successful call writes a local Markdown draft under `.nexora-agent-state/outputs/` and appends an audit event. It does not change repository files or task status. A human/independent reviewer must inspect the draft. If no provider is configured, it stops without making a network request.

Limits: max_tokens 1800, request timeout 90 seconds, provider response capped at 128 KiB, redirects rejected, output clipped to 30,000 characters. The endpoint must use HTTPS unless it is loopback HTTP; credentials must not be embedded in the URL. This adapter is not a sandbox and does not provide 30 simultaneous processes. Model endpoint and credentials must be approved and configured by the owner. Hosted providers receive the task and role prompt, so send only public or synthetic, non-sensitive task data.
