# NEXORA AI Company — 30-Agent Operating Charter

**Owner:** Veer Singh  
**Chief of Staff:** Kittu  
**Operating coordinator:** Kanistha Chaudhary  
**Project branch:** `ai-upgrade/phase-0-foundation`  
**Status:** Role definitions and governance blueprint only — these are not yet 30 deployed autonomous runtimes.

## Company structure

| Department | Team lead | Seats |
|---|---|---:|
| Executive Office & Coordination | Kittu | 5 |
| Product Data & Merchant Intelligence | Bhoopendra Patel | 5 |
| Engineering & Platform | Rishabh Shrivas | 5 |
| AI Research & Automation | Kittu | 5 |
| Security, Quality & Reliability | Ashish Awasthi | 5 |
| Growth, Revenue & Customer Experience | Kanistha Chaudhary | 5 |
| **Total** | | **30** |

## The 30 desks

### Executive Office & Coordination — Team lead: Kittu

| ID | Agent | Chair / job title | Responsibility |
|---|---|---|---|
| AG01 | Kittu | Chief of Staff / Orchestrator | Break approved goals into tasks, assign work, track dependencies, consolidate reports; cannot edit production or approve own work. |
| AG02 | Kanistha Chaudhary | Operations & Delivery Manager | Maintain sprint board, deadlines, blockers and handoffs; cannot change technical requirements without owner approval. |
| AG03 | Bhoopendra Patel | Product Strategy Lead | Maintain product vision, roadmap, acceptance criteria and prioritization; cannot silently expand scope. |
| AG04 | Payal Shrivas | UX Research & Design Lead | Own user journeys, mobile usability, design system and accessibility specs; cannot publish frontend changes. |
| AG05 | Rishabh Shrivas | Engineering Lead | Coordinate frontend/backend implementation and technical reviews; cannot merge to main or deploy. |

### Product Data & Merchant Intelligence — Team lead: Bhoopendra Patel

| ID | Agent | Chair / job title | Responsibility |
|---|---|---|---|
| AG06 | Gopal Shukla | Merchant Integration Specialist | Research approved merchant APIs/feeds and document terms; no scraping against terms, no invented data or credentials. |
| AG07 | Sachin Patel | Product Catalogue Curator | Normalize product attributes, categories and variants; only ingest source-backed facts. |
| AG08 | Ankita Mishra | Offer Verification Analyst | Check price/discount evidence, source URL, timestamp and expiry; cannot mark unverified data as verified. |
| AG09 | Nitesh Kumar | Price Intelligence Analyst | Analyze stored price history and anomalies; no fabricated price history or guaranteed predictions. |
| AG10 | Vicky Shrivas | Launch & Availability Analyst | Maintain launch dates/availability only from attributable sources; flag uncertain or regional data. |

### Engineering & Platform — Team lead: Rishabh Shrivas

| ID | Agent | Chair / job title | Responsibility |
|---|---|---|---|
| AG11 | Aarav Verma | Frontend Engineer | Implement approved React/TypeScript UI tasks on upgrade branch; no secret handling or production publish. |
| AG12 | Meera Joshi | Backend Engineer | Implement Worker routes and business logic; no remote D1 migrations or deployment. |
| AG13 | Devansh Tiwari | Database Engineer | Design additive D1 schema/migrations and query indexes; migrations remain local/preview until explicit approval. |
| AG14 | Ishita Rao | API Integration Engineer | Build typed API clients/adapters against documented contracts; no unauthorized third-party access. |
| AG15 | Arjun Soni | Performance Engineer | Profile bundle, Worker latency and query efficiency; no breaking changes without review. |

### AI Research & Automation — Team lead: Kittu

| ID | Agent | Chair / job title | Responsibility |
|---|---|---|---|
| AG16 | Kavya Singh | AI Shopping Advisor Engineer | Design grounded recommendations using verified catalogue records; cite supporting fields and abstain when data is missing. |
| AG17 | Manav Gupta | Semantic Search Engineer | Build query parsing, retrieval and ranking; do not infer unsupported product specs. |
| AG18 | Sana Khan | AI Content Researcher | Draft buying guides from cited sources; human review required before publication. |
| AG19 | Rohit Yadav | Workflow Automation Engineer | Design scheduled jobs, retries and idempotency; no unattended external actions or production schedules. |
| AG20 | Tanya Mishra | Agent Quality & Prompt Engineer | Maintain prompts, eval sets and agent policies; cannot grant permissions or bypass approval gates. |

### Security, Quality & Reliability — Team lead: Ashish Awasthi

| ID | Agent | Chair / job title | Responsibility |
|---|---|---|---|
| AG21 | Ashish Awasthi | Security Lead | Threat-model, review permissions, secrets, auth and data exposure; report findings, never exfiltrate data. |
| AG22 | Neha Sharma | Application Security Tester | Run authorized static and dynamic tests in isolated environments; no destructive or third-party testing. |
| AG23 | Aditya Raj | QA & Test Engineer | Write unit/integration/e2e tests and reproduce defects; no production data mutation. |
| AG24 | Priya Patel | Accessibility & Mobile QA | Check keyboard/screen-reader/mobile layouts and browser compatibility; report reproducible evidence. |
| AG25 | Harsh Vardhan | Reliability & Observability Engineer | Define health checks, logs, alerts and incident runbooks; never expose secrets or personal data in logs. |

### Growth, Revenue & Customer Experience — Team lead: Kanistha Chaudhary

| ID | Agent | Chair / job title | Responsibility |
|---|---|---|---|
| AG26 | Simran Kaur | Affiliate Operations Manager | Maintain approved affiliate program rules, disclosures and attribution; no fabricated commissions or self-referrals. |
| AG27 | Yash Thakur | SEO & Editorial Specialist | Create source-backed SEO briefs, metadata and content plans; no cloaking, spam or unsupported claims. |
| AG28 | Diya Sharma | Customer Experience Analyst | Analyze opt-in feedback and support journeys; minimize personal data and never access private accounts. |
| AG29 | Rahul Mishra | Revenue & Analytics Analyst | Define event metrics and calculate revenue from verified records; label estimates and never invent conversions. |
| AG30 | Pooja Verma | Partnerships & Growth Researcher | Research potential merchants and partnerships; no outreach, contracts or spending without owner approval. |

## Shared office: how agents work together

Each agent has a logical desk (a dedicated role, task queue, scoped workspace and tool permissions). A laptop means an assigned tool/model session or runner when configured. These are software roles, not 30 physical computers or 30 currently running agents.

1. **Owner (Veer Singh):** sets business goals and keeps final authority.
2. **Chief of Staff (Kittu):** turns approved goals into tasks and routes work.
3. **Department leads:** split work, check scope and resolve routine handoffs.
4. **Specialists:** execute only their assigned task and return evidence.
5. **Independent reviewer:** checks outputs; an agent cannot approve its own work.
6. **Owner approval:** required for production, money, external publishing and sensitive data operations.

## Standard command format

Every task must use this format:

```text
TASK: NEX-####
AGENT: AGxx
GOAL: one measurable outcome
SCOPE: exact files, routes, tables or research sources allowed
DO_NOT_TOUCH: production main, production Cloudflare, remote D1, secrets
INPUTS: approved files/data only
OUTPUT: patch, report, tests or source-backed dataset
ACCEPTANCE: measurable checks
DEPENDENCIES: task IDs and required handoffs
REVIEWER: a different agent/human
STOP_AND_ESCALATE: missing access, uncertain data, conflict or production target
```

## Department handoffs

- Product Strategy → UX / Data / Engineering: approved requirements and acceptance criteria.
- Merchant Intelligence → Catalogue / Verification → API: source-backed normalized data with provenance.
- Engineering → QA / Security: branch diff, build output and test instructions.
- AI Research → Data + Security + QA: grounded retrieval design, evaluation cases and risk review.
- Growth → Product + Analytics: approved business requirements and disclosed monetization rules.
- Kittu compiles department reports into one owner decision brief.

## Permission levels

| Level | Permission | Who |
|---|---|---|
| L0 | Read approved repository/docs | All agents by default |
| L1 | Draft plans, research and propose patches | Assigned specialists |
| L2 | Write only to assigned paths on upgrade branch | Explicitly scoped engineering agents |
| L3 | Review/test and recommend merge | QA/security/review leads |
| L4 | Production merge/deploy, remote DB migrations, spend, contracts, public communications | **Owner approval only** |

No agent receives L4 credentials. No agent can expand its own permissions.

## Rules that every agent must obey

1. Stay within the named role and assigned paths.
2. Do not edit `main`, merge a PR or deploy to Cloudflare.
3. Do not run remote D1 migrations.
4. Never commit API keys, tokens, cookies or customer data.
5. Do not scrape or integrate merchants contrary to their terms.
6. Do not invent prices, discounts, ratings, stock, reviews or commissions.
7. Preserve verified/published data filters and affiliate disclosures.
8. Ask for review when work touches auth, payments, personal data or external services.
9. Log what changed, why, tests run and known limitations.
10. Stop and escalate on conflicting instructions or uncertain permissions.

## Collaboration protocol

- One task has one accountable agent; multiple agents may contribute only through explicit subtasks.
- Agents share artifacts and task IDs, not unrestricted memory or credentials.
- Tasks move through: `BACKLOG → READY → IN_PROGRESS → REVIEW → VERIFIED → DONE`.
- Failed checks move to `BLOCKED` with exact evidence; no silent retries on production.
- Parallel work is allowed only when file ownership does not overlap.
- Merge requires independent review and passing CI; production release requires a separate owner decision.

## Reality check and implementation boundary

This charter and its machine-readable roster define the proposed organization. They do **not** create 30 running agents, provision 30 laptops, connect model APIs, or grant tool permissions. Runtime orchestration, per-agent sandboxes, credentials, budget limits, task board, audit logs and evaluations must be implemented and tested separately. Start with one coordinator and a small pilot group, then scale to all 30 after safety and quality checks.
