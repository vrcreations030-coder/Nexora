# NEXORA Agent Pilot — Threat Model

## Scope and security claim

This document covers the local, text-only five-role pilot: task definitions, local queue state, role prompts, a provider-neutral chat-completions client and Markdown draft outputs. This is a design review, not a certification. The current queue is a coordination prototype; it is not a hostile-user security boundary and does not isolate operating-system processes.

## Assets

- Repository source and the isolated upgrade branch.
- Local provider API key and endpoint configuration.
- Task descriptions, role prompts and generated draft output.
- Local queue state and audit events.
- Production credentials, live customer information and remote infrastructure (explicitly out of scope and denied).

## Trust boundaries

1. Owner configuration to model endpoint: endpoint and credentials are supplied locally by the owner. A hosted provider receives the system prompt and task payload.
2. Repository to local queue: checked-in seed tasks are validated before seeding; local state can still be edited by the local machine user.
3. Model output to repository: model output is stored as a local draft only. It cannot call tools, write repository files, approve tasks or deploy.
4. Upgrade branch to production: no merge, deployment, remote D1 migration, purchase, publication or credential operation is part of this pilot.

## Threats and current mitigations

| Threat | Current mitigation | Residual risk |
|---|---|---|
| Prompt injection in task text or external research | Text-only request; no tool/function calling; prompts tell the model to produce a draft | Model can still produce misleading or unsafe text; reviewer must inspect |
| Model endpoint downgrade or credential URL leakage | HTTPS required for remote endpoints; HTTP limited to loopback; credentials cannot be embedded in URL; redirects rejected | Owner can still configure an untrusted HTTPS provider; endpoint trust is an owner responsibility |
| Oversized or malformed provider response | 128 KiB response ceiling, JSON parse check, output clipped to 30,000 chars | Provider may return semantically malicious or low-quality content |
| Accidental production action | Hard-deny policy, task envelope restrictions, draft-only runner, isolated upgrade branch | Policy checks are application logic, not a true sandbox |
| Path traversal in task scope | Repository-relative POSIX path validation rejects absolute paths, backslashes and parent traversal segments | Local queue user can alter files; actual file-write executor is not enabled |
| Unauthorized task approval | Accountable agent submits; distinct reviewer verifies; coordinator closes | Agent IDs are simulated identities until a trusted hosted identity system exists |
| Audit log alteration | Local append-only JSONL convention and restrictive file mode | Local machine owner or malware can edit/delete the log; not tamper-proof |
| Secret or personal-data disclosure to provider | No secrets or customer PII should be placed in tasks; provider config remains outside Git | No automatic sensitive-data classifier or provider-side retention control is implemented |

## Mandatory operating rules

- Use synthetic or public, non-sensitive task data with hosted model providers.
- Never paste secrets, customer PII, access tokens, private user content or production database records into prompts.
- Keep provider credentials in local environment variables or a secure secret manager; never commit them.
- Treat all model output and retrieved web content as untrusted until independently checked.
- Keep production, remote D1, deployment, payments, purchases, public posting and permission escalation disabled.
- Require independent review before a draft becomes a code change. Require owner approval for production-impacting changes.

## Not yet implemented

- OS/container isolation, filesystem and network sandboxing.
- Authenticated per-agent identities and credentials.
- Hosted multi-user task store and tamper-evident audit service.
- Provider allowlist, spend enforcement and usage accounting.
- Automated secret/PII detection, output provenance and evaluation suite.
- A real 30-agent orchestration service or concurrent worker pool.

## Review checklist for activation

The pilot must not be promoted to autonomous code execution until the missing controls above are implemented and tested, a provider and data-handling policy are approved by the owner, and security/QA reviewers sign off.
