# Architecture and Production Readiness

## Initial technology recommendation

- **Client:** React, TypeScript, Vite, React Router; responsive accessible CBT experience.
- **Backend:** Supabase Auth, PostgreSQL, RLS, Edge Functions and Storage.
- **Testing:** Vitest/unit tests and Playwright end-to-end tests; integration tests against a disposable test database.
- **Deploy:** Separate preview/staging and production environments; no shared LegacySchool backend.

This is a proposal, not an implemented stack in this repository.

## Core data entities

School; Membership/Role; Student; Teacher; Class; Subject; Enrollment; Question; Exam; ExamQuestion; ExamAssignment; ExamAttempt; ExamAnswer; ExamResult; ResultRelease; AuditEvent.

Use UUIDs and school_id foreign keys as appropriate. Define explicit authorisation for every read/write, including SECURITY DEFINER functions, storage, and API endpoints.

## Non-negotiable exam invariants

1. Exam access requires authenticated student + active school membership + assignment + valid exam window.
2. Timer expiry is computed on the server using persisted start/end timestamps.
3. Answers can only be written to the caller's active, unsubmitted attempt within permitted time.
4. Answers and question order must be deterministic per attempt; answer keys remain server-only before authorised release.
5. Submission/grading is atomic, idempotent, and has explicit failure paths.
6. Attempt/retake limits and result-release rules are enforced on the server.
7. School A cannot read/write any data from School B regardless of forged IDs.
8. Administrators cannot inadvertently access privileged Supabase secrets in client builds.

## Security and privacy plan

- Do not copy LegacySchool `.env`, secrets, production database, or tenant records.
- Store secrets only in platform secret managers; publishable browser keys may be public only with proper RLS.
- Audit existing LegacySchool public-repo exposure separately and rotate any compromised privileged keys.
- Conduct threat modelling for answer-key leaks, forged exam submissions, RLS bypass, and elevated admin access.
- Document school data-processing agreements, minimisation, retention, deletion, parental/school consent, and support access.
- Launch proctoring only after consent, privacy and reliability review.

## Delivery stages

**A. Foundation:** legal reuse permission, feature inventory, design tokens, base project, schema proposal.  
**B. Exam workflow:** school auth/onboarding, question bank, author/schedule, candidate runner, grading/results.  
**C. Reliability:** RLS, unit/integration/E2E, concurrency, low-bandwidth, backups.  
**D. Pilot:** synthetic demo, one controlled school mock assessment, feedback and support documentation.

## Existing reference

Source repository: `olabodejuwon20-glitch/legacy-schools-067ce6af`. Reference files include `src/pages/student/ExamInterface.tsx`, `src/pages/teacher/TestBuilder.tsx`, `src/pages/admin/QuestionBank.tsx`, and `supabase/functions/grade-exam-attempt/index.ts`. These paths are analysis references, not automatically licensed dependencies.

## Current state

This new repository started with a README only. No functioning application has been migrated or deployed.
