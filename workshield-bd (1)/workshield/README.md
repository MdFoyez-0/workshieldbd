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

## Setup, Build & Repeatable Tests

### Prerequisites
- **Node.js 18+** (for Express server & core tests)
- **Python 3.8+** (for `scripts/build.py` & `audit_i18n.py`)

### Run Locally (from repository root)

```bash
npm install
npm start
# Open http://localhost:3000/ and http://localhost:3000/docs
```

### Rebuild `index.html` & Run All Tests (from `workshield-bd (1)/workshield/`)

```bash
python3 scripts/build.py
```

Or run checks individually:

```bash
# 1. Verify EN/BN translation symmetry & zero missing keys
python3 scripts/audit_i18n.py

# 2. Run core domain unit tests (auth hash, wage math, hazard matrix, 48h SLA)
node scripts/test_core.mjs
```

**Latest verified test status:**
- `audit_i18n.py`: `410` BN keys / `410` EN keys (`350` used in code), **0 missing, 0 asymmetry**
- `test_core.mjs`: **8/8 core tests passed**
- Syntax checks: `server.js`, `firebase_client.js`, and all 6 inline scripts pass
- `eslint firestore.rules`: **0 errors, 0 warnings** (rules deployed)

---

## Deploying to Vercel

1. Import `MdFoyez-0/workshieldbd` in Vercel (**Add New → Project**).
2. Set **Root Directory** to `workshield-bd (1)/workshield`.
3. Set **Application Preset** to **`Other`** (not `Express`), leaving Build Command and Output Directory blank.
4. Click **Deploy** (future pushes to `main` redeploy automatically).
5. **For Firebase Cloud Sync on Vercel:** copy `firebase-applet-config.json` (public client keys only) into `workshield-bd (1)/workshield/` before pushing, and add your `*.vercel.app` domain under **Firebase Console → Authentication → Settings → Authorized domains**.

---

## Third-Party, Simulation & Generative AI Disclosures

| Item | Details |
| :--- | :--- |
| **Express.js (`^5.3.0`)** | Lightweight Node static server serving the SPA, `/docs`, and public Firebase config. |
| **Firebase JS SDK (`v11.4.0` CDN)** | Google Sign-In authentication and Cloud Firestore persistence in Cloud Mode. |
| **ESLint (`^10.17.0`) & Rules Plugin** | Dev-time linting for `firestore.rules`. |
| **UI / Icons / Charts** | Zero external CSS, UI, icon, or chart libraries — all SVG icons, charts, routing, and i18n are custom inline code. |
| **Generative AI Assistance** | Used for boilerplate scaffolding, Bangla/English UI translation drafting, Firestore rules drafting, and code review/bug checking. Problem definition (SDG 8.8), role workflows, business rules, hazard matrix, synthetic data design, verification, and deployment are owned by the team. |

### Simulated / Labelled Features
- **QR Attendance:** Substituted with a deterministic daily 4-digit site code (clearly labelled in UI & `/docs`).
- **Payments:** Recorded in an in-app ledger only — no live bKash or bank gateway integration.
- **Seed Hazard Photos:** SVG placeholders marked `SIMULATED PHOTO`.
- **Demo Sandbox:** Pre-created `demo1234` accounts use browser `localStorage` and salted djb2 demo hashing solely for instant offline judging.
- **Synthetic Data:** All seeded users, organizations, phone numbers (`01XX-…`), and wages are synthetic; no real NIDs or personal records are included.

---

## Security & Known Limitations

- **Public config vs. private data:** `firebase-applet-config.json` holds only public browser Firebase configuration keys; access control is enforced by `firestore.rules` with verified-email sign-in, ownership checks, role-scoped bounded queries, and separated private user contact docs (`/users/{uid}/private/info`).
- **Review before broad launch:** Firestore security rules should be reviewed and tightened further for multi-tenant production use before sharing broadly with real workers/employers.
- **Photo storage in Cloud Mode:** User-attached hazard and repair photos currently render locally in browser memory/`localStorage` rather than uploading binary files to Cloud Storage.
- **PDF salary slips:** Generated via the browser print dialog rather than a server-side PDF generator.
- **Demo Sandbox scope:** Changes made inside `demo1234` Demo Sandbox accounts stay per-browser; cross-device persistence requires signing in with Google (Cloud Mode).
- **Historical seed dates:** Generated relative to the current date at first load rather than fixed calendar months.
- **Phase 3 roadmap features** (Bangla voice, offline sync queue, digital worker passport, anonymous mode, government integration, risk prediction) remain future work.
