# Nexolab CBT — Scope for Demo and Custom School Delivery

## Business direction

**Operator:** Nexolab Studio. **Business model:** custom project delivery per school, not SaaS. The first release is an interactive sales demo with fictional data, followed by real backend implementations for paying schools. See [delivery strategy](CUSTOM_SCHOOL_DELIVERY_STRATEGY.md).

## Phase 1 — Interactive sales demo (NO backend)

- Branded home/demo lobby with role switcher for **School Admin / Teacher / Student** (role switching is simulated, not authentication).
- Fictional school and student data, 10 original preloaded multiple-choice questions, one sample 10-minute exam.
- Admin overview: school statistics, exam list, candidate summary, results summary.
- Teacher preview: question bank, exam setup, exam scheduling display.
- Student flow: exam lobby, timed question runner, answer selection, question palette, review flags, submit confirmation, grade and results.
- Data in browser state/localStorage; a **Reset Demo** action restores seed state.
- Responsive for laptop, tablet, mobile and projector use.
- Visible **DEMO — SIMULATED DATA** identifier. No user accounts or real student data.

### Demo acceptance

A school proprietor can watch a complete simulated exam and results journey in under 10 minutes without a database or credentials. Refresh and reset behave predictably. No feature is presented as secure real-world exam infrastructure.

## Phase 2 — Real school-specific deployment (backend required)

| Role | Workflow | Minimum success criterion |
| --- | --- | --- |
| School admin | Manage staff/students/classes/exams and result releases | Isolated school access, auditable result controls |
| Teacher | Create and import questions, schedule tests, grade/release where authorised | Access limited to permitted school context |
| Student | See assigned exams, answer, resume, submit and access released results | No answer-key disclosure or unauthorised attempts |
| Nexolab support | Set up hosting, train staff and provide contracted support | Cannot bypass student privacy/security by default |

Required: authentication, school-specific storage/data separation, real question bank, exam creation and assignments, server-controlled exam timing, durable autosave, atomic submission and grading, results release, exports, audit events, backups, low-bandwidth and concurrency tests.

## Explicitly out of scope for demo and first custom installations

Full school ERP, fees, transport, hostel, generic SaaS billing, multi-school self-service marketplace, facial recognition or webcam proctoring, and unsupported offline exams.

## Sales demonstration flow

1. Show the fictional school dashboard.
2. Preview the preloaded Basic Science question bank.
3. Show teacher examination configuration.
4. Switch to student preview and take the 10-minute demo exam (presenter can submit early).
5. Show automatic demo scoring and the sample school results report.
6. Explain clearly that the actual contracted school system uses a real backend and school-specific hosting.

## Production go/no-go

Use permission to reuse relevant LegacySchool code, separate infrastructure/keys/data, school-data protection terms, test verified auth and tenant separation where applicable, grading correctness and idempotence, low-bandwidth resilience, backups/restores, and agreed implementation/support scope before accepting live exams.
