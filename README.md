# Nexolab CBT

A standalone, school-focused **computer-based testing (CBT)** product initiative by **Nexolab Studio**.

> Status: foundation and architecture planning. The application is **not deployed, production-ready, or approved to receive student data**.

## Purpose

Help Nigerian primary and secondary schools conduct digital assessments, administer examinations, and prepare students for computer-based examination environments. Nexolab Studio's optional **Digital Examination & AI Literacy Programme** pairs the CBT service with an introductory student workshop.

## MVP workflows

1. School onboarding and isolated school workspace.
2. School admin sets classes, subjects, teachers, students, exam windows, and release rules.
3. Teachers manage questions and publish examinations.
4. Students access assigned examinations, answer questions, resume safely, and submit.
5. The server validates eligibility, grades objective questions, and holds results until school-authorised release.
6. School admins/teachers review results and export appropriate reports.

See [MVP specification](docs/MVP_SCOPE.md) and [migration/readiness checklist](docs/ARCHITECTURE_AND_READINESS.md).

## Repository strategy

This repository is intentionally separate from the LegacySchool project. Existing LegacySchool source is **technical reference only** until commercial reuse / licensing permission has been verified. Do **not** import its `.env`, production database, keys, user data, or history.

## Security baseline

- Independent Supabase project and isolated deployments.
- School-scoped authorization and database row-level security.
- Server-authoritative timing, eligibility, grading, attempt limits, and publication.
- No service-role keys in the browser, codebase, or git history.
- Child/student data privacy, retention, and exam-proctoring controls reviewed before any school pilot.
- Feature assertions only after passing end-to-end and concurrency tests.

## Development

Initial branch: `feat/cbt-foundation`. Create a focused React + TypeScript + Vite + Supabase app only after verifying software reuse rights and selecting which components can be legally incorporated.

**No student data or real exam scores should be used in demos until the relevant controls pass.**
