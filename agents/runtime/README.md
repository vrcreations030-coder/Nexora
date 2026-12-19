# NEXORA Agent Runtime — Pilot Foundation

## What exists now
- 30 named specialist role definitions in `agents/roster.json`.
- Team charter and permission boundaries in `agents/OPERATING_CHARTER.md`.
- A Node.js policy guard that lists agents and validates task envelopes.

## Run on a local checkout
Requires Node.js 22+; no third-party package is needed.

```bash
node agents/runtime/guard.mjs list
node agents/runtime/guard.mjs validate agents/runtime/examples/pilot-task.json
```

The guard checks agent identity, required task fields, reviewer separation, branch restrictions, declared write paths and blocked production actions. It does not execute an AI model, grant credentials, or perform GitHub/Cloudflare operations.

## Five-agent pilot
| Agent | Pilot responsibility |
|---|---|
| AG01 Kittu | task orchestration and daily report |
| AG02 Kanistha Chaudhary | operations board and handoffs |
| AG05 Rishabh Shrivas | engineering coordination and technical review |
| AG21 Ashish Awasthi | security review |
| AG23 Aditya Raj | QA and test evidence |

The pilot starts in draft/read-only mode. Upgrade-branch writes require a separately scoped task and explicit owner approval. Production main, Cloudflare deployment, remote D1 migrations, secrets, external spend and public communications remain blocked.

## Next runtime milestones
1. Add durable task storage with append-only audit events.
2. Add provider adapter interface and per-agent model/tool allowlists.
3. Add isolated execution workers and timeout/token/cost ceilings.
4. Add reviewer gates and evaluation tests.
5. Connect a UI only after the API and authorization model are reviewed.

Never place provider API keys in the repository or in task JSON. Use platform secret storage after the owner approves a provider and access model.
