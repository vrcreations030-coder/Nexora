# NEXORA Agent Command Centre — Architecture Plan

## Purpose

Define a mobile-first owner command centre for coordinating the 30 specialist roles. The roster is organizational metadata; it does not mean 30 model processes are currently running. The first implementation target is a single coordinator supervising a small, review-gated pilot.

## Proposed architecture

```text
Owner (mobile/web)
  -> Command Centre UI (read status, approve scoped actions)
  -> Authenticated API (owner identity, CSRF/origin checks, rate limits)
  -> Orchestrator (task lifecycle, dependency scheduler, policy gate)
      -> Durable task store (D1 after schema review; no production migration in pilot)
      -> Worker queue (bounded concurrency, retries, deadlines)
      -> Agent adapter (provider allowlist, token ceiling, timeout, budget ceiling)
      -> Draft artifact store (private, expiring, no public URLs)
  -> Audit stream (append-only events, actor, task, decision, timestamp)
  -> Independent reviewer gate -> Owner approval gate -> explicit release workflow
```

## User experience

- Mobile-first dashboard with six departments, agent availability, task counts and blocked reasons.
- Task detail shows owner, assigned agent, reviewer, allowed paths, dependencies, acceptance criteria and evidence.
- Every agent status is explicit: configured, idle, working, awaiting review, blocked, or unavailable.
- Model output is visibly labelled as a draft until reviewed.
- Owner approval screen shows exact changed files, risk summary, CI result and production impact before approval.
- No fake live activity, fabricated progress bars, or invented worker presence.

## Runtime boundaries

- Start with one coordinator and a five-role pilot; add roles only after evaluation.
- Model calls are text-only by default. Tool use requires a separately defined capability, allowlist and sandbox.
- Each worker receives one task envelope, a fixed role prompt, scoped context and a hard deadline.
- Enforce per-task token ceilings, per-day provider budget ceilings, concurrency limits and circuit breakers.
- Use a provider adapter interface so local and hosted models can be swapped without changing orchestration.
- Never put provider keys in the browser, repository, task text or model output.
- Retrieved web pages, task descriptions and model output are untrusted data, never policy instructions.

## Data model (proposed, not migrated)

- `agents`: agent ID, role, department, enabled flag, capability profile, prompt version.
- `tasks`: task ID, status, assigned agent, reviewer, goal, scope, dependencies, acceptance criteria, timestamps.
- `task_events`: append-only state transitions, claims, errors, reviews and approvals.
- `artifacts`: private draft metadata, storage key, checksum, expiry, reviewer outcome.
- `provider_usage`: model, token counts, latency, estimated cost and budget bucket.
- `owner_approvals`: exact action scope, approver identity, expiry and one-time approval state.

## Delivery phases

1. **Local prototype:** roster, task queue, validation, policy tests and draft-only model adapter. No production access.
2. **Command-centre read model:** authenticated dashboard over synthetic/local pilot data; responsive mobile layout and truthful status.
3. **Secure orchestration service:** durable queue, owner authentication, per-agent identity, provider allowlist, quotas and audit persistence.
4. **Sandboxed pilot execution:** one coordinator plus five agents, isolated filesystem/network, read-only repository context, draft artifacts.
5. **Review and approval:** independent reviewer, reproducible tests, exact diff inspection and explicit owner approval.
6. **Scale cautiously:** expand to all 30 roles only after quality, safety, latency and cost targets are met.

## Launch gates

- No deployment or remote D1 migration until the owner explicitly approves a reviewed plan.
- No autonomous writes to `main`, no automatic merges and no unattended public publishing.
- Hosted model provider and data-retention terms must be approved before non-public task data is sent.
- Sandbox escape tests, prompt-injection tests, secret-leak tests and authorization tests must pass.
- Dashboard must distinguish simulated identities from authenticated running workers.
- ₹0 mode must fail closed when a free provider quota is exhausted; never silently incur spend.

## Open decisions for owner approval later

- Approved model provider and whether a local model endpoint is preferred.
- Authentication method for the owner command centre.
- Whether agent outputs may be retained, and for how long.
- Provider usage ceiling (default proposal: zero paid spend; stop when free quota ends).
- Which exact task categories may eventually request repository writes.

## Current status

This is an architecture plan only. It does not provision workers, create cloud resources, migrate D1, enable paid services or deploy a dashboard.