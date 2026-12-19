# NEXORA Agent Runtime — Foundation & Five-Role Pilot

## Implemented foundation
- 30 specialist role definitions across six departments in `agents/roster.json`.
- 30 role-specific instruction templates in `agents/prompts/agent-instructions.json`.
- Per-agent capability allowlists and global hard-deny rules in `agents/runtime/permissions.json`.
- Operating charter and permission boundaries in `agents/OPERATING_CHARTER.md`.
- Task-envelope validation and a separate capability policy check.
- Local task queue CLI with role-aware claims, status transitions, dependency checks and append-only JSONL audit events.
- Five initial pilot tasks for Kittu, Kanistha, Rishabh, Ashish and Aditya.
- Automated tests for task ownership, reviewer separation, transition rules, provider configuration and blocked production actions.
- Provider-neutral, text-only model adapter and draft-only runner. It requires an owner-configured compatible endpoint, rejects redirects and malformed JSON, and caps provider responses at 128 KiB.
- Pilot threat model covering prompt injection, endpoint trust, secret exposure, task scope and residual risks (`agents/runtime/THREAT_MODEL.md`).

## Commands (Node.js 22+, no third-party package for the agent runtime)
```bash
npm run agents:list
npm run agents:validate
npm run agents:test
node agents/runtime/policy.mjs AG21 security.review
node agents/runtime/policy.mjs AG11 merchant.research # expected DENY
npm run agents:seed
npm run agents:queue
node agents/runtime/queue.mjs claim NEX-PILOT-001 AG01
node agents/runtime/queue.mjs move NEX-PILOT-001 AG01 REVIEW "Sprint breakdown drafted"
```

The queue is local to the checkout in `.nexora-agent-state/`, which is gitignored. It is not a hosted multi-user board. Seeding refuses to overwrite an existing queue. Tasks cannot be claimed or started while dependencies are incomplete.

## Five-role pilot responsibilities
| Agent | Pilot responsibility |
|---|---|
| AG01 Kittu | orchestration and sprint breakdown |
| AG02 Kanistha Chaudhary | operations and handoffs |
| AG05 Rishabh Shrivas | architecture and engineering review |
| AG21 Ashish Awasthi | security threat model |
| AG23 Aditya Raj | QA and test coverage |

## Status flow and authority
`BACKLOG → READY → IN_PROGRESS → REVIEW → VERIFIED → DONE` (or `BLOCKED`).
Only the accountable agent can start/submit work; only the independent reviewer can verify; only AG01 can close verified work. The local queue is a coordination prototype, not a security boundary against a malicious local machine user.

## Not activated / remaining work
The 30 entries are specialist role definitions, not 30 running AI model processes. The five-role pilot is a task plan, not five running model processes. No provider is configured and no model calls are active. Provider-backed execution, isolated workers, hosted shared task storage, per-agent credentials, authenticated owner controls and live telemetry remain future milestones. A mobile-first role directory exists at `/agent-command-centre`; it reads the canonical roster but is not yet connected to the local queue or a hosted task API. No secrets belong in Git. Production main, Cloudflare deploys, remote D1 migrations, purchases, contracts and public communications remain owner-approval-only.
