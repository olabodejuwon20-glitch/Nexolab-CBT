# Nexolab CBT — MVP Scope

## Product positioning

**Operator:** Nexolab Studio  
**Offering:** CBT platform for schools, plus optional complimentary introductory AI literacy workshop.  
**Customers:** Private primary and secondary schools and tutorial centres in Nigeria.  
**Commercial model:** Managed onboarding/implementation and support; validate prices through school pilots.

## Roles and MVP acceptance criteria

| Role | Workflow | Acceptance criteria |
| --- | --- | --- |
| Nexolab operator | Register/activate schools; provide scoped support | Cannot impersonate/read student answers by default; all elevated support is controlled and audited |
| School admin | Set school profile, academic data, teachers, students, exams | Cannot read/update another school's records |
| Teacher | Author/import questions, configure exams, monitor attempts, review results | Can access only assigned school/classes/subjects as approved |
| Student | Sign in, view eligible exams, answer, resume, submit | Only assigned exams visible; no exposure of answer keys before authorised release |

## Required first release

- School-specific login, staff and student onboarding.
- Classes, subjects, enrollment, and teacher assignments.
- Objective question bank with validation, CSV import, and controlled answer-key access.
- Exam creation, scheduling, duration, attempts, status, and assignments.
- Responsive question runner, timer, autosave, reconnect/resume, confirmation and submission.
- Server-authoritative exam window, submission and grading; prevent duplicate grading or unauthorised retakes.
- Result approval, release and basic class/student reports.
- Audit trail for configuration, grade overrides, publication and security-relevant actions.
- Demo school with synthetic users and questions.

## Deferred

- Webcam/AI proctoring and facial recognition.
- Offline exam delivery.
- External official exam question-bank integration until licensing verified.
- Essay AI grading (manual teacher review first).
- Parent portal, fee collection, transportation, hostel, attendance and full school ERP.
- School-branded custom domain and paid self-service checkout.

## School demonstration script

1. Open synthetic demo school; sign in as school admin.
2. Add class, subject, teacher, and demonstration student.
3. Teacher creates 5 objective questions and schedules a 5-minute exam.
4. Student signs in, launches exam, answers, refreshes, resumes, submits.
5. Teacher reviews grade; admin approves result release.
6. Student views published result; admin views school report.
7. Show failure cases: second attempt blocked, other school's data inaccessible.

## Go/no-go gates

- Authorization + RLS verified with two isolated schools.
- Exam start/submit/grade verified end to end, including duplicate/retry cases.
- Simultaneous users and reconnection tested at realistic pilot school size.
- Backup, restore, incident support, and privacy documentation approved.
- Written commercial use rights for any LegacySchool-derived code.
