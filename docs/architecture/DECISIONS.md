NEXORA — Architecture Decision Records

Platform: NEXORA by BASARI
Status: Approved Project Decisions
Purpose: Preserve important architectural and business decisions.

1. Product Identity

- Product Name: NEXORA
- Parent Company: BASARI
- Tagline: Technology. Decoded.
- Parent Company Tagline: Building Beyond Boundaries.
- Positioning: AI-powered Technology Commerce & Intelligence Platform.

2. Technology Stack

- Frontend: React + TypeScript + Vite
- UI Icons: Lucide React
- 3D Graphics: Three.js where appropriate
- Backend: Cloudflare Workers
- Database: Cloudflare D1
- Hosting: Cloudflare Pages
- Version Control: GitHub

Technology changes require a documented reason and approval.

3. Account and Guest Access

- User login is optional.
- Guest browsing must remain fully available.
- Core discovery and product browsing must not require registration.
- Account-only features must have appropriate authentication and authorization.

4. OTP Verification

- Mobile number verification will use OTP.
- OTP must have an expiry period.
- OTP resend and verification attempts must be rate-limited.
- OTP must never be stored in plaintext.
- Paid OTP services require explicit approval.

5. WhatsApp Notifications

- Notifications will be delivered as a daily deal digest.
- WhatsApp messages require explicit user opt-in.
- Consent and frequency information must be clearly disclosed.
- Users must be able to unsubscribe using STOP or an equivalent mechanism.
- Only verified deals may be included.
- Paid WhatsApp services require explicit approval.

6. Security and Privacy

- No secrets or API keys in frontend code or GitHub.
- Server-side authorization is mandatory.
- Sensitive APIs must use validation and rate limiting.
- User data must be protected.
- Account data deletion must be supported.
- Security requirements must be tested before production launch.

7. Evidence-First Intelligence

- Never publish fabricated prices, discounts, specifications, stock status or offers.
- Important claims must have identifiable sources.
- Deal records must include source and verification timestamps.
- Uncertain or conflicting information must be flagged.
- Critical uncertain content must require administrative review.

8. Cost and Infrastructure

- Free-tier-first development is preferred.
- GitHub and Cloudflare services should be used where suitable.
- No paid API, subscription or infrastructure activation without explicit user approval.
- Free-tier limits must be considered before designing automated workloads.

9. Brand Identity and Roots

Parent Company: BASARI

Our Roots:

Village & Post – Basari
District – Chhatarpur
Madhya Pradesh – 471105
India

Purpose: Brand identity and roots representation.

This information must not be presented as a registered office claim.

10. Development and Deployment

- Architecture and implementation must remain documented.
- Important changes require review.
- Production deployment requires explicit approval.
- Successful compilation alone does not mean production readiness.
- Testing, security review and deployment checks are mandatory.

11. Change Management

Any change to these locked decisions must:

1. Identify the existing decision.
2. Explain why a change is necessary.
3. Describe its technical, financial and security impact.
4. Receive approval before implementation.
5. Be documented in this file.

---

NEXORA by BASARI
Technology. Decoded.
