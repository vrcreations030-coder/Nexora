
# NEXORA — Complete Project Structure

This document defines the planned repository structure.

Existing files must not be moved or renamed until the corresponding implementation phase is approved.

## 1. Root Structure

```text
nexora/
│
├── public/
│   ├── assets/
│   ├── images/
│   ├── icons/
│   ├── favicon.svg
│   └── _redirects
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── navigation/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── home/
│   │   ├── products/
│   │   ├── search/
│   │   ├── comparison/
│   │   ├── deals/
│   │   ├── price-tracking/
│   │   ├── shopping-advisor/
│   │   ├── content/
│   │   ├── wishlist/
│   │   ├── account/
│   │   └── notifications/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── worker/
│   └── src/
│       ├── routes/
│       ├── middleware/
│       ├── services/
│       ├── validators/
│       ├── security/
│       ├── scheduled/
│       └── index.ts
│
├── database/
│   ├── migrations/
│   ├── seeds/
│   └── schema/
│
├── admin/
│   └── README.md
│
├── shared/
│   ├── contracts/
│   ├── constants/
│   └── schemas/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   └── security/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── database/
│   ├── security/
│   └── deployment/
│
├── scripts/
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .gitignore
├── .nvmrc
├── ARCHITECTURE.md
├── PROJECT_STRUCTURE.md
├── README.md
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 2. Folder Responsibilities

### Frontend — src/
User-facing website, design system, reusable components and product experiences.

### Backend — worker/
Server-side APIs, authentication, authorization, validation and automation.

### Database — database/
D1 schema, versioned migrations and controlled seed data.

### Admin — admin/
Future administration interface and management tools.

### Shared — shared/
Reusable API contracts, constants and validation schemas.

### Tests — tests/
Unit, integration, end-to-end and security testing.

### Documentation — docs/
Technical documentation, API contracts, security policies and deployment instructions.

## 3. Architecture Rules

1. Keep frontend and backend responsibilities separate.
2. Do not expose secrets in browser code.
3. Reuse shared types and validation contracts.
4. Avoid duplicate business logic.
5. Use versioned database migrations.
6. Keep components modular and reusable.
7. Add tests alongside important features.
8. Document important architectural changes.
9. Do not create empty folders just to match this diagram.
10. Add files only when their implementation phase begins.

## 4. Important Implementation Rule

This is the planned target structure, not a command to create every folder immediately.

Existing working files must remain intact until a tested migration plan is ready.

---

NEXORA by BASARI  
Technology. Decoded.
