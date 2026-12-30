# WorkShield BD (ওয়ার্কশিল্ড বিডি)

**SEU CS Spark 2026 — Preliminary Round Submission**
**Domain:** Domain A — UN SDG 8 (Decent Work and Economic Growth)
**Target:** SDG 8.8 — Protect labour rights and promote safe and secure working environments for all workers.

---

## Overview

Workers in Bangladesh's informal and construction sectors often face unclear employment terms, inaccurate attendance records, unpaid overtime, delayed or short wages, and unsafe working conditions. **WorkShield BD** is a Bangla-first, role-based workforce safety and rights platform connecting **Workers, Employers, Safety Officers, and Admins** around transparent employment agreements, attendance & overtime verification, automated wage calculation with discrepancy detection, photo-backed hazard reporting with corrective-action tracking, and accountable complaint escalation.

The platform runs in **dual mode**:
- **Firebase Cloud Sync (Live):** Real multi-device persistence powered by **Google Sign-In + Cloud Firestore** with deployed role-scoped security rules (`firestore.rules`).
- **Instant Demo Sandbox (Offline/Local):** Pre-created `demo1234` accounts running in browser `localStorage` so evaluators can test every role immediately without registration or email verification.

---

## Links & Documentation

- **Live App (Vercel):** _Replace with your deployed `https://<your-project>.vercel.app` URL_
- **Documentation Page:** `/docs` (or `docs.html` / `docs/index.html`)
- **Demo Video (≤ 3 min):** _Replace with your public YouTube / Google Drive link_
- **GitHub Repository:** `https://github.com/MdFoyez-0/workshieldbd`

---

## Demo Credentials (No Signup Required)

Password for every seeded Demo Sandbox account: **`demo1234`** (one-click fill buttons are available on the login screen).

| Role | Email | Key Workflows to Test |
| :--- | :--- | :--- |
| **Worker** | `worker@workshield.bd` | Daily site-code check-in/out with break deduction, attendance & OT disputes, wage view & printable slip, **seeded open salary discrepancy (`৳500` short)**, photo hazard report, routed complaints with accept/close & reopen |
| **Employer** | `employer@workshield.bd` | Worksites & worker management, employment agreements with revision/versioning, approval queue (pending OT, disputed records, agreement change requests), payroll with allowances/deductions/due date/partial & overdue tracking, discrepancy resolution |
| **Safety Officer** | `safety@workshield.bd` | Priority hazard queue (incl. critical hazard with emergency banner), corrective-action deadline & optional repair photo, 10-item bilingual inspection checklist (create hazard directly from failed items), site analytics |
| **Admin** | `admin@workshield.bd` | Platform monitoring, user & role access management, confidential complaints, 48h SLA escalations, activity log, aggregate analytics, Cloud/Demo runtime health |

**Additional seeded accounts** (same password `demo1234`, spanning two synthetic organizations):
`employer2@workshield.bd`, `safety2@workshield.bd`, `rahima@workshield.bd`, `jamal@workshield.bd`, `sabina@workshield.bd`, `mostafa@workshield.bd`, `anwara@workshield.bd`.

**Cloud Starter Data:** When signed in with Google (Cloud Mode), click **Seed Starter Data** in the top bar to populate a sample synthetic organization, worksite, hazard, and complaint in Firestore.
**Demo Reset:** Open the **Profile** page and click **Reset demo data** to restore the pristine local sandbox dataset.

---

## Feature Coverage

### Phase 1 — Core Requirements (15/15 Complete)
- Authentication and role-based access control (4 roles with distinct navigation & routes)
- Worker, Employer, Safety Officer, and Admin dashboards with KPIs
- Worksite management (CRUD + assigned safety officers + org→site map)
- Basic employment agreements (wage type, rate, hours/day, OT multiplier, worker acceptance)
- Attendance and working hours tracking (daily site-code check-in/out, late flags, CSV export)
- Overtime request and employer approval flow
- Automatic wage calculation (`base = approved attendance × rate`, `OT = approved OT × (rate/8) × multiplier`, monthly prorated on 26 days)
- Payment recording and worker acknowledgement
- Automatic salary discrepancy detection (flags any `≥ ৳1` gap with difference & percentage)
- Hazard reporting with photographs (camera/gallery attach, client-side downscale to 640px)
- Transparent rule-based hazard priority classification (3×8 severity × category matrix)
- Complaint submission and status tracking timeline
- Hazard resolution, verification, and reopening with full audit timeline
- Pure-SVG dashboard charts (14-day hours, attendance rate, payroll by site, hazard priorities & 6-week trend, complaint breakdowns)
- Complete Bangla-first bilingual interface (`bn`/`en`, Bangla numerals, lakh-grouped `৳` currency)

### Phase 2 — Advanced Features (8/8 Included)
- Independent worker mode (self-registration without an existing workplace invitation)
- Simulated QR attendance (deterministic daily 4-digit site code, clearly labelled)
- Printable PDF salary slips (print-styled per payment)
- 10-item bilingual safety inspection checklist with one-click hazard creation from failed items
- Automatic 48-hour complaint escalation SLA
- Role-aware in-app notifications with unread badge & click-through routing
- Confidential complaint reporting (restricted to admin-only queues)
- Advanced role analytics views

### Stage 1–7 Platform Upgrades (Added)
- **Stage 1 — Public landing page & registration:** Bilingual landing page (hero, problems solved, core features, how it works, worker & employer benefits, SDG 8.8 alignment) and tabbed registration for both **Workers** (independent or joining a site) and **Employers** (creates organization + first worksite).
- **Stage 2–3 — Agreement revision & versioning:** Workers can request modifications to proposed terms; employers issue updated versions with revision history.
- **Stage 4 — Attendance breaks & disputes:** Break-minutes deduction on check-out and worker dispute submission for rejected attendance/OT records.
- **Stage 5 — Allowances, deductions, due dates & partial payments:** Net payroll calculations incorporate allowances and deductions, track due dates and overdue alerts, support partial payment status, and let workers dispute payment records.
- **Stage 6 — Critical hazard emergency & repair evidence:** Emergency alert banner on critical hazards, corrective-action deadlines, and optional repair evidence photo upload on resolution.
- **Stage 7 — Complaint routing queues & closure:** 8 complaint categories routed to Payroll, Attendance, Safety, or Confidential Review queues, with worker accept/close and reopen controls.
- **Cloud Sync:** Firebase Google Sign-In and Cloud Firestore persistence with bounded role-scoped queries (`limit(50)`), separate private contact subcollection (`/users/{uid}/private/info`), and verified-email rules enforcement.

### Phase 3 — Future Roadmap (Not Built)
Bangla voice recognition · full offline sync queue · digital worker passport · anonymous reporting safeguards · multi-organization management UI · government/labour-welfare integration · ML risk prediction.

---

## Project Structure

```text
.
├── server.js                          # Express 5 server (port 3000) serving SPA, /docs & public Firebase config
├── package.json                       # Scripts & dependencies (express, eslint, rules linter)
├── firebase-applet-config.json        # Public Firebase client config (no private secrets)
├── firebase-blueprint.json            # Firestore collections & schema reference
├── firestore.rules                    # Deployed Firestore security rules
├── security_spec.md                   # Security design specification
├── eslint.config.mjs                  # ESLint config for Firestore security rules
└── workshield-bd (1)/workshield/
    ├── index.html                     # Assembled app (built from parts/ by scripts/build.py)
    ├── firebase_client.js             # Zero-build ES module for Google Auth + Cloud Firestore
    ├── docs.html                      # Live documentation page (/docs)
    ├── docs/index.html                # Mirror of docs.html generated by build.py
    ├── vercel.json                    # Static Vercel routing (/docs -> /docs.html)
    ├── parts/
    │   ├── a_head.html                # HTML head & CSS (incl. landing page & responsive styles)
    │   ├── b_core.js.html             # Parallel BN/EN i18n dictionary (410 keys each) & utilities
    │   ├── c_data.js.html             # Domain logic, wage engine, hazard matrix, SLA & synthetic seed
    │   ├── d_shell.js.html            # Landing page, topbar, login/Google Sign-In & tabbed registration
    │   ├── e_worker.js.html           # Worker views, hazards, routed complaints & profile
    │   ├── f_employer.js.html         # Employer sites, agreements, approvals & payroll
    │   └── g_admin.js.html            # Safety officer, inspections, admin, analytics & hash router
    └── scripts/
        ├── build.py                   # Concatenates parts/ -> index.html, mirrors docs, runs checks
        ├── audit_i18n.py              # Verifies EN/BN key symmetry & zero missing keys
        └── test_core.mjs              # Node unit tests for core domain logic
