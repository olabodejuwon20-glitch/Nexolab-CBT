# Nexolab CBT

**A simple, school-customised CBT examination demonstration by Nexolab Studio.**

This is a **custom school project**, not a self-service SaaS product. This repository contains a fictional, backend-free sales demo. Real deployments require their own secure school backend, hosting, authentication and exam administration.

## The three experiences

### 1. Student subject practice
Students choose a subject, answer original demonstration questions at their own pace, and instantly review scores and explanations. The eventual commercial question banks will be supplied through **appropriately licensed professional providers**. No copyrighted WAEC/NECO past questions are bundled with this demo.

### 2. School-organised mock exams
Administrators create and open timed school mocks before main examinations. Students see only mocks the school has opened. Staff can review automatically scored attempts, enter a final demonstration mark and release or withhold the result.

### 3. Main school examinations
This is **not** a permanent student menu mode. The school's administrator creates the examination as a hidden draft and publishes it only when examination day arrives. Students then see a corresponding card on their homepage. Staff can close it and control when results appear.

## Demo roles
- **Student:** Home, Practice, School Mocks, My Results.
- **Admin / Teacher:** Overview, Exams, Questions, Marking.

A role switcher makes it easy to demonstrate both views during a school presentation. This is **not authentication**.

## Design principles
- Few navigation items and no confusing product categories.
- Clear, generous white surfaces with a blue accent.
- Immediate subject access and straightforward exam selection.
- Distracting dashboard widgets and discontinued programme screens removed.
- Existing working CBT timer, answers, question navigator and result workflows reused, with their styling isolated.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173/. For verification:

```bash
npm run build
npm test
```

## Demo caveats

All users, schools, questions, grades, admin actions and exams are examples stored **in the current browser**. Changes do not synchronise across devices. Real exams require server-authoritative scheduling, authenticated students and staff, protected answer keys, reliable persistence and grading, privacy compliance, and testing under concurrent candidate load. Do not use this demo to conduct real school examinations.

LegacySchool is a visual/technical reference only; permission to commercialise co-developed code must be established before reuse in client systems. LegacySchool's own product and business remain independent of Nexolab Studio's service.
