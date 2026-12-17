# Nexolab CBT

**Nexolab Studio's custom computer-based examination implementation service for schools.**

> **Status:** planning and demo foundation. There is no functioning application or backend in this repository yet.

## Delivery model (not SaaS)

We sell and deliver **school-specific CBT projects**, not a self-service multi-tenant subscription. Outreach is through Gmail, WhatsApp, social media, referrals and in-person presentations. Schools receive a tailored examination solution with agreed hosting, branding, onboarding and support.

### Two separate products

**1. Interactive sales demonstration (build first)**

- Nexolab-branded browser demo, **no backend required**.
- Fictional school, students, classes, exams, questions and results preloaded.
- Interactive teacher, admin and student screens; real in-browser CBT question answering/timer/scoring.
- Clearly labelled as **demo with simulated data**, not a deployable secure real examination system.

**2. Paid school-specific deployment**

- Separate backend and school data, authentication, controlled exam scheduling, answer persistence, reliable grading, result publishing and reporting.
- School-specific or contracted third-party hosting, technical support and staff training.
- Configured from reusable approved components; no need to build the design afresh for every school.

The LegacySchool project is a **visual/technical reference** and intended permitted reuse source; independently commercialising its code requires verifying the relevant rights. LegacySchool itself is a separate future business/product initiative, not this project's public-facing offer.

## Current interactive demo (five optional exam services)

- **School practice:** independent, untimed questions with explanations and unlimited retakes.
- **School mock:** timed internal assessment rehearsal before formal school examinations.
- **WAEC-style preparation:** subject-selectable original sample questions (not official WAEC papers).
- **NECO-style preparation:** subject-selectable original sample questions (not official NECO papers).
- **Digital school exams:** school admin/teacher can create sample exams, add original sample questions, control publish/draft and demonstrate results.

The simulated school has Basic Science, English Language, Mathematics and Biology example banks, a responsive CBT runner, question flags, sample grading, history and demo CSV export. All answers and customisations are in the browser only; no school data or secure backend is involved yet.

See [Modular examination system scope](docs/MODULAR_EXAM_SYSTEM.md).

### Run locally

```bash
npm install
npm run dev
```

To validate the build and tests:

```bash
npm run build
npm test
```

## Docs

- [School-by-school delivery and demo strategy](docs/CUSTOM_SCHOOL_DELIVERY_STRATEGY.md)
- [Feature scope](docs/MVP_SCOPE.md)
- [Production architecture and safety gates](docs/ARCHITECTURE_AND_READINESS.md)

## Technical direction

For the **demo**, a React + TypeScript + Vite app with local seeded data and browser state is enough. For real deployments, use an isolated backend such as Supabase with server-authoritative exams, school-specific permission boundaries and production testing. Never copy LegacySchool `.env`, credentials, production student data or database into this repository.

**Demo first → school outreach → contract → custom production implementation.**
