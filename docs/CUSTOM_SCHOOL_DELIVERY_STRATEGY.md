# Nexolab Studio — Custom School CBT Delivery Strategy

**Decision:** Nexolab CBT is a **school-by-school custom deployment service**, **not a SaaS**. Nexolab Studio conducts sales, builds each school implementation and provides delivery/support. The future LegacySchool SaaS remains separate.

## Commercial operating model

1. Reach school proprietors through personalised Gmail, WhatsApp, social media, referrals and scheduled demonstrations.
2. Show a reusable **interactive demonstration** with **synthetic preloaded exams, questions, students, and results**.
3. Qualify the school (number of students/devices, classes/subjects, connection/power, exam schedule, branding and support).
4. Scope and quote a **school-specific CBT implementation**, including infrastructure, training, maintenance and support.
5. On agreement/payment per written milestones, configure the actual school system with a **real backend**, real roles, secure exam data and agreed hosting.
6. Train school staff, run a pilot, resolve issues and hand over with documented support terms.
7. Offer a complimentary AI literacy demonstration or workshop if feasible and agreed; not required for CBT operations.

**Sales contract:** custom project delivery/implementation, not per-tenant self-service SaaS subscription. Repeat deployments should reuse the approved codebase, design system and tested components, with configuration and controlled extensions per school.

## Two product surfaces

### A. Sales demo (first priority)

- Hosted as a **safe static demonstration** under Nexolab Studio.
- Reuse the LegacySchool **visual design and interaction patterns** where rights permit.
- Use preloaded fictional school identity, class, subject, teacher, student and objective questions.
- Demonstrate **school admin, teacher and student** experiences.
- Working in-browser CBT: question selection, countdown, navigation, marking for review, confirmation, scoring and results.
- Preloaded demo data; answers and results may live in browser state/storage. No login/real backend required.
- Clear persistent **DEMO / SIMULATED DATA** label; resetting the browser resets data.
- Demo must never claim secure multiuser exam delivery, persisted real student data, anti-cheat guarantees or live server-authoritative grading.

### B. Paid school installation (after signed agreement)

- Real backend, authentication and school records.
- Real school-specific question bank and teacher/student data.
- Configured exam lifecycle, scheduling, safe answer persistence, grading, release and reporting.
- **School-specific hosting** (school-controlled or third-party managed hosting, as contracted). Do not presume a shared multi-tenant SaaS.
- Per-school environment, database/project and scoped permissions unless a documented alternative is agreed.
- School branding and tailored workflows. Nexolab Studio may provide ongoing support under a separate agreement.

## Visual reuse boundary

Use LegacySchool as a visual/UI reference and permitted reusable code source — **not** as a shared production database. Confirm licensing and co-founder code reuse rights before copying files or producing white-labelled deployments. Do not import existing tenant records, credentials, secrets or business relationships. Distinguish independently authored new code from code reused from LegacySchool.

## Demo content outline

**Fictional school:** Horizon Academy (demo only)  
**Demo users:** school admin, one teacher, one student (role-switcher; not authentication)  
**Subject:** Basic Science  
**Preloaded questions:** 10 original, non-copyrighted multiple-choice questions with correct indices and explanations  
**Exam:** Introductory CBT Challenge, 10 minutes  
**Demo flow:** school overview → question bank → exam setup → student's exam lobby → CBT runner → submission → results dashboard → sample report  
**Design:** preserve the trusted LegacySchool layout language, adjusted to a clean Nexolab Studio demo identity.

## Delivery milestones

**Milestone 1 — Demo:** branded, responsive, clickable web demo with authentic CBT interactions and synthetic data.  
**Milestone 2 — Outreach:** live demo URL, short walkthrough video, PDF proposal, quote/requirements form, and prospect tracker.  
**Milestone 3 — First contract:** requirements call, written scope/rights, hosting choice, milestones, upfront deposit and refund terms.  
**Milestone 4 — Production:** isolated backend, permissions, security, end-to-end/load testing, staff onboarding, pilot exam and launch.  
**Milestone 5 — Future:** independently raise funds and launch LegacySchool as its own product on a separate commercial plan.

## Recommended pricing method

Quote **per school project**, not as a universal SaaS tier. Include build/configuration, student count and exam load, migration/import, hosting charges, onboarding/training, onsite travel, support period and change requests. A pilot rate can be offered only after costs and delivery obligations are verified.

## Non-negotiable quality checks

For real deployments: server-side eligibility and timing; school data segregation; answer-key confidentiality; reliable resumable autosave and submission; result permissions; secure credentials; backups and restoration; accessibility and realistic load tests; child data privacy and data-processing terms. Do not use demo shortcuts in production.
