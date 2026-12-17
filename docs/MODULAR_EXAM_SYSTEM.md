# Nexolab CBT — Modular Examination Product Specification

## Product and commercial direction

Nexolab Studio develops **custom CBT systems per school** and deploys them on agreed school-specific or third-party hosting. This is **not a self-service SaaS**. School management chooses the capabilities they need. The public Horizon Academy demo remains fictional and browser-only; live schools require an independent backend.

## The five examination services

| Product area | School use case | Key experiences | Commercial deployment |
| --- | --- | --- | --- |
| **Independent practice** | Students revise school subjects any day | Untimed practice, topic question banks, explanations, self-progress, unlimited attempts | Student accounts, subject assignments, question-bank management and longitudinal analytics |
| **Internal school mock exams** | Rehearsal before promotional, terminal or entrance exams | Timed mock, candidate schedule, optional result embargo, class leaderboard and performance gaps | Admin-approved exam windows, server-authoritative timing, assigned cohorts, reports |
| **WAEC-style preparation** | SS3 preparation before external exams | Subject selection, candidate practice, revision reports, timed mock presets | Licensed questions if applicable; syllabus-aligned material; no affiliation claim |
| **NECO-style preparation** | SS3 preparation before external exams | Subject selection, candidate practice, revision reports, timed mock presets | Licensed questions if applicable; syllabus-aligned material; no affiliation claim |
| **Digital school examinations** | Replace paper-based internal exams | Teacher-authored question bank, exam builder, scheduled paper, student runner, secure grading, results release | Full authentication, reliable storage, permissioned results, verified backup/restore, load testing |

**WAEC/NECO notices:** These are *preparation experiences*, not official examination systems, registration portals, accredited testing centres, or past-paper licenses. The demo uses original sample questions.

## What has been implemented in the sales demo

- Role-specific Exam Programmes entry point on admin, teacher and student dashboards.
- Catalogue with practice, school mock, WAEC-style, NECO-style and digital examination categories.
- Distinct sample exams with 4 subject banks (Basic Science, English Language, Mathematics, Biology).
- Candidate selection of subjects for WAEC/NECO-style preparation.
- Admin/teacher creation of a custom school mock or digital exam from preloaded content.
- Admin/teacher publish/unpublish controls for sample exams.
- Browser-only demonstration attempts, timing, answer saving, flags, resume and local grading.
- Results with explanations, history, and demonstration CSV export.
- A shared CBT runner; practice mode is untimed; timed modes submit when their sample timer expires.

**Demo limitations:** No actual school records, multi-user database, sign-in protection, class assignments, restricted answer keys, tamper-proof timing, official question banks, or protected results. Browser storage is not secure. Demo publishing is cosmetic and role switching is illustrative.

## How a school's custom project should be scoped

A school chooses one or more **capability bundles**, not SaaS subscription tiers:

1. **Practice-only installation:** school subjects, managed question bank, progress review.
2. **Mock preparation installation:** practice + timed school mock scheduling and results analysis.
3. **WAEC/NECO preparation installation:** candidate subject banks, timed simulation and revision analytics.
4. **Full school examination installation:** paper-to-CBT migration, teacher/admin workflow, secure exams, scoring, approved result release and support.
5. **Combined examination installation:** school practice + internal mocks + external exam preparation + digital school exams.

Price per school based on enrolment, infrastructure, question conversion, hosting, number of subjects, peak concurrent exam users, training, on-site support, ongoing maintenance and legal content licensing.

## Proposed production architecture (not deployed)

**Client:** reusable React/TypeScript design system with student/teacher/admin portals.  
**Backend:** separate Supabase project (or school-contracted backend) with authentication, Postgres, RLS, server endpoints, audit logs and storage.  
**School isolation:** dedicated deployments/databases where practical; never share LegacySchool production keys or school records.  
**Question management:** versioned banks, topic/subject/class tags, import validation, unpublished answer keys.  
**Exam configuration:** `type`, `subject_ids`, `classes`, `start_at`, `end_at`, `duration_seconds`, `attempt_limit`, `release_policy`, `status`.  
**Exam attempt:** one authoritative start time, randomized order persisted, answer upserts, heartbeat, idempotent final submission.  
**Grading:** server-only correctness access, transactional scoring, marking overrides with audit record, optional teacher-reviewed subjective questions.  
**Results:** moderated releases, per-school exports, integrity checks, student-level privacy.  
**Operations:** backup and restore tests, concurrency/load tests, offline/connectivity failover policy, audit trails and child-data notices.

## Suggested production milestones

**A. Pilot design and rights** — verify permission for LegacySchool-derived UI/code, agree demo school and minimum deployment contract.  
**B. Working backend** — build school-scoped authentication, question banks, papers, student assignment and durable attempts.  
**C. Mock + practice** — candidate practice and supervised internal mock with server-controlled timing.  
**D. Digital exam delivery** — formal exams, protected grading, release and export, examiner permissions.  
**E. Exam readiness** — test real school-sized candidate loads and Nigerian low-bandwidth conditions; document school training and support.  
**F. Sales rollout** — school-specific quote, written hosting and data terms, demo and post-launch support.

No school should be told that the current browser demo is a secure production examination platform. Use it to show the intended experience and scope a future implementation.
