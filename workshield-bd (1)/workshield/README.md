# WorkShield BD (ওয়ার্কশিল্ড বিডি)

**SEU CS Spark 2026 — Preliminary Round Submission**
**Domain:** Domain A — UN SDG 8 (Decent Work and Economic Growth)
**Target:** SDG 8.8 — Protect labour rights and promote safe and secure working environments for all workers.

---

## Overview

Workers in Bangladesh's informal and construction sectors often face unclear employment terms, unverified attendance, unpaid overtime, delayed or short wages, and unsafe working conditions. **WorkShield BD** provides a Bangla-first, role-based platform connecting **Workers, Employers, Safety Officers, and Admins** around transparent employment agreements, attendance & overtime approvals, automated wage calculation with discrepancy detection, photo hazard reporting with verification/reopening, and accountable complaint escalation.

---

## Live Demo Credentials

- **Documentation Page:** `/docs` (or `docs.html`)
- **Password for all seeded accounts:** `demo1234` (one-click fill buttons are also on the login screen)

| Role | Email | Key Workflows to Test |
| :--- | :--- | :--- |
| **Worker** | `worker@workshield.bd` | Site-code check-in/out, overtime request, wage calculation, open salary discrepancy (`৳500` short), photo hazard report, complaint |
| **Employer** | `employer@workshield.bd` | Worksites, worker agreements, attendance/OT approvals, payroll calculation & payment recording, discrepancy resolution |
| **Safety Officer** | `safety@workshield.bd` | Priority hazard queue, hazard resolution, 10-item inspection checklist (create hazard from failed item) |
| **Admin** | `admin@workshield.bd` | User & role access management, confidential complaints, 48h SLA escalations, activity log, analytics |

---

## Setup, Build & Repeatable Tests

### Dependencies

- Zero runtime dependencies (pure HTML/CSS/Vanilla JS, works offline/static).
- For build & automated verification scripts: **Python 3.8+** and **Node.js 18+**.

### Run Locally

```bash
# Option 1: serve directly
python3 -m http.server 8000
# Open http://localhost:8000/ and http://localhost:8000/docs

# Option 2: just open index.html in any browser (file:// works too)
```

### Rebuild index.html from parts/ & Run All Tests

```bash
python3 scripts/build.py
```

Or run checks individually:

```bash
# 1. Verify all EN/BN translation keys match with zero missing keys
python3 scripts/audit_i18n.py

# 2. Run core unit & workflow tests (auth hash, wage math, hazard matrix, 48h SLA)
node scripts/test_core.mjs
```

---

## Third-Party, Simulation & Generative AI Disclosures

- **Third-Party Libraries/APIs:** None at runtime (no external CDNs, packages, or databases).
- **Generative AI Tools:** Generative AI was used to assist with boilerplate code structuring, Bangla/English copy drafting, and code review. All domain logic, SDG 8.8 workflow design, bug verification, automated tests, and deployment were owned and verified by the team.
- **Simulated Features (Clearly Labelled in UI & /docs):**
  - **QR Attendance:** Substituted with a deterministic daily 4-digit site code.
  - **Payments:** Recorded in an in-browser ledger only (no live bKash/bank gateway).
  - **Seed Hazard Photos:** SVG placeholders marked `SIMULATED PHOTO`.
  - **Persistence:** Client-side localStorage stands in for a backend database in this static build (100% synthetic data; no real NIDs or personal records).

---

## Known Limitations & Roadmap

- Client-side localStorage persistence (data is per-browser; production requires a backend API + PostgreSQL and server-side bcrypt/argon2 auth).
- Browser print dialog is used for PDF salary slip export.
- Phase 3 roadmap items (Bangla voice recognition, offline sync, digital worker passport, government welfare integration) are out of scope for this round.

---

## Build, Verify & Push to GitHub

Run these commands in your `workshield/` folder:

```bash
# 1. Rebuild index.html + docs/index.html and run all automated checks
python3 scripts/build.py

# 2. Verify everything passes ("MISSING bn: NONE", "ALL 8 CORE TESTS PASSED")

# 3. Commit and push to your brand-new GitHub repo
git add .
git commit -m "fix: session persistence, checkout button, siteEdit modal, payroll history, and /docs compliance"
git push origin main
```
