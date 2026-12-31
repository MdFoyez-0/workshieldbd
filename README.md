# WorkShield BD · ওয়ার্কশিল্ড বিডি

**প্রতিটি পেশায় সম্মান, প্রতিটি কর্মস্থলে নিরাপত্তা।**  
*Dignity in Every Profession. Safety in Every Workplace.*

[Live app](https://workshieldbd.vercel.app/) · [Documentation (`/docs`)](https://workshieldbd.vercel.app/docs) · [GitHub](https://github.com/MdFoyez-0/workshieldbd) · [Problem & solution](#problem-solution) · [Demo & access](#demo-access) · [Run locally](#local-setup) · [Deploy on Vercel](#vercel-deploy)

**SEU CS Spark 2026** · Preliminary Round · Domain A  
**UN SDG 8** · Decent Work and Economic Growth · **Target 8.8** · Labour rights and safe working environments for all workers

## এক নজরে · Overview

মাস শেষে হিসাবের চেয়ে ৫০০ টাকা কম পেলে একজন শ্রমিক কীভাবে বুঝবেন কোথায় গরমিল হয়েছে? WorkShield BD-তে তিনি কাজের চুক্তি, হাজিরা, অনুমোদিত ওভারটাইম এবং পরিশোধের রেকর্ড মিলিয়ে দেখতে পারেন। গরমিল থাকলে সেখান থেকেই আপত্তি জানাতে পারেন। কর্মস্থলে ঝুঁকি দেখলে ছবি দিয়ে রিপোর্ট করা যায় এবং সমাধানের অগ্রগতিও দেখা যায়।

WorkShield BD is a Bangla-first workforce safety and labour rights platform for workers across Bangladesh, including those in informal and construction-sector employment. It connects **Workers**, **Employers**, **Safety Officers**, and **Administrators** around verifiable agreements, attendance, overtime, wage calculations, hazard reporting, confidential complaints, and a built-in bilingual Help assistant.

> **Try the ৳500 case first.** The demo sandbox includes a short payment. Sign in as a worker (`worker@workshield.bd`) to spot the discrepancy, then switch to the employer account (`employer@workshield.bd`) in the same browser to review the payroll record.

<a id="problem-solution"></a>

## Problem & solution · সমস্যা ও সমাধান

### The problem

According to the Bangladesh Bureau of Statistics **Labour Force Survey 2024**, **84.0%** of Bangladesh's employed population — roughly **58 million** out of 71.7 million workers — work in the informal sector ([The Business Standard](https://www.tbsnews.net/infograph/numbers/division-wise-breakdown-84-bangladeshs-workforce-still-informally-employed-1253996)), often without written contracts, transparent overtime records, or enforceable wage protections. Workplace safety remains acute: a **Safety and Rights Society (SRS) 2025 survey** documented **802 worker deaths** across 713 workplace accidents in 2025, including **120 fatalities in the construction sector** ([The Business Standard](https://www.tbsnews.net/bangladesh/fragile-workplace-safety-bangladesh-linked-802-deaths-2025-survey-1323496)).

### Our solution

| Real-world problem | How WorkShield BD solves it |
|---|---|
| Unclear terms & verbal-only work | Digital agreements with wage type, rate, hours/day, OT multiplier, worker acceptance, revision requests, and version history |
| Disputed attendance & unpaid overtime | Site-code check-in/out (QR simulation), break deductions, employer approvals, and CSV export |
| Delayed or short wages | Automatic payroll calculation aligned with the **Bangladesh Labour Act, 2006**, due-date alerts, ৳1+ discrepancy flagging, partial payment tracking, and printable salary slips |
| Unsafe worksites & silenced complaints | Photo-evidenced hazard reports with rule-based priority, 10-item safety inspections, confidential admin-only complaints, and automatic **48-hour SLA escalation** |
| Language & onboarding barriers | Full **Bangla / English** UI plus a grounded floating **Help Assistant** available across the landing page, login screen, and all four role dashboards |

<a id="demo-access"></a>

## Access & demo accounts · প্রবেশাধিকার ও ডেমো

WorkShield BD supports three ways to sign in at [`workshieldbd.vercel.app/#/login`](https://workshieldbd.vercel.app/#/login):

1. **Local Demo Sandbox (Email & Password)** — Instant, browser-local accounts using password **`demo1234`**. No signup required.
2. **Reviewer Admin Demo (1-Click)** — On `#/login`, click **Administrator Login → Open Demo Admin Panel** (or sign in with **`admin@workshield.bd`** / **`demo1234`**). Opens the full Admin Panel using **local synthetic sandbox data only** — safe for judges and reviewers, never accesses live cloud records.
3. **Cloud Workspace & Real Admin Access (Google Sign-In)** — Click **Continue with Google** for role-scoped cloud sync in Firestore. Real cloud **Administrator Access** is strictly restricted via **verified Google Sign-In** (`email_verified == true`) to authorized administrators only (`md.foyez.03f@gmail.com`, `fahimislamrahat1@gmail.com`, and UIDs listed in `/admins/{uid}`). Unauthorized Google accounts are automatically rejected and signed out.

### Demo sandbox accounts (password: `demo1234`)

সাধারণ লগইন ফর্মে নিচের ইমেইল ও ডেমো পাসওয়ার্ড ব্যবহার করুন (অ্যাডমিন প্যানেল ডেমোর জন্য **Administrator Login → ডেমো অ্যাডমিন প্যানেল দেখুন** বাটনেও ক্লিক করা যাবে)। বাংলা ও ইংরেজি বদলাতে ভাষার বাটনে চাপুন।

| Role · ভূমিকা | Demo email | Password | Start here · প্রথমে দেখুন |
|---|---|---|---|
| Admin (Reviewer Demo) · প্রশাসক | `admin@workshield.bd` | `demo1234` | Platform Overview, Users, escalated & confidential Complaints, Activity Log (**1-click on Administrator Login**) |
| Worker · শ্রমিক | `worker@workshield.bd` | `demo1234` | Wages & Salary · মজুরির গরমিল (৳500 case) |
| Employer · নিয়োগকর্তা | `employer@workshield.bd` | `demo1234` | Payroll · বেতন পরিশোধের হিসাব |
| Safety Officer · নিরাপত্তা কর্মকর্তা | `safety@workshield.bd` | `demo1234` | Safety Hazards · ঝুঁকির অগ্রাধিকার |

<details>
<summary>More demo accounts · আরও ডেমো অ্যাকাউন্ট (11 total)</summary>

The sandbox seeds 11 synthetic accounts across two organizations. All use password **`demo1234`**:

- Employer — `employer2@workshield.bd`
- Safety Officer — `safety2@workshield.bd`
- Workers — `rahima@workshield.bd`, `jamal@workshield.bd`, `sabina@workshield.bd`, `mostafa@workshield.bd`, `anwara@workshield.bd`

</details>

<a id="demo-bn"></a>

### ৩ মিনিটে ডেমো

1. **শ্রমিক** হিসেবে **Wages & Salary** খুলুন। প্রাপ্য ও পরিশোধিত টাকার পার্থক্য দেখুন। এরপর হাজিরার ক্যালেন্ডারে একটি দিন বেছে নিয়ে কাজের সময় দেখুন।
2. **নিয়োগকর্তা** হিসেবে **Payroll** খুলে সংশ্লিষ্ট পেমেন্ট দেখুন। **Approvals** থেকে বকেয়া ওভারটাইমের আবেদন দেখুন।
3. **নিরাপত্তা কর্মকর্তা** হিসেবে ড্যাশবোর্ডে ৪৮ ঘণ্টার বেশি সময় ধরে অমীমাংসিত ঝুঁকিগুলো বেছে নিন। **Inspections** থেকে একটি প্রতিবেদন খুলে দেখুন কোন কোন বিষয়ে সমস্যা পাওয়া গেছে।
4. **প্রশাসক** হিসেবে **Complaints** ও **Activity Log** খুলুন। কোন অভিযোগগুলো ঊর্ধ্বতন পর্যায়ে পাঠানো হয়েছে এবং সম্প্রতি কী কাজ হয়েছে দেখুন।

প্রতিবার লগআউট করে একই ব্রাউজারে পরের অ্যাকাউন্টে ঢুকুন। আবার শুরু করতে **Profile → Reset demo data** বেছে নিন।

<a id="demo-en"></a>

### Three-minute walkthrough

1. **Worker** — Open **Wages & Salary** and compare the amount due with the payment received. Select a day in the attendance calendar to inspect recorded hours.
2. **Employer** — Find the payment in **Payroll**. Open **Approvals** to review a pending overtime request.
3. **Safety Officer** — Filter unresolved hazards older than 48 hours. Open an inspection under **Inspections** to review failed checklist items.
4. **Admin** — Review escalated cases under **Complaints** and recent actions in **Activity Log**.

Sign out between roles in the same browser profile. **Profile → Reset demo data** restores the original sample records and discards local edits.

## Dashboards & features · ড্যাশবোর্ড ও বৈশিষ্ট্য

### Worker · শ্রমিক
- **Today’s Attendance** shows a live timer before checkout and net recorded hours afterward.
- **Action Center** links to pending agreements, overtime requests, payment acknowledgements, and wage discrepancies.
- **Monthly view** combines a wage breakdown (with Labour Act section references), interactive attendance calendar, and weekly regular vs. overtime hours comparison.
- **Profile → Change Profile Picture** accepts JPG, PNG, or WebP up to 5 MB (stored locally in the browser).

### Employer · নিয়োগকর্তা
- Review 7-day check-in trends, daily average attendance, and worksite counts.
- Compare estimated base wages with overtime pay and record payroll payments with allowances, deductions, and due dates.
- Handle attendance, overtime, and agreement revision requests alongside non-confidential complaints and hazard priorities.

### Safety Officer · নিরাপত্তা কর্মকর্তা
- Compare unresolved hazards across assigned worksites with stacked bars and priority charts (critical and high counted separately).
- Filter by urgent, aged (>48h), or reopened hazards and track 7-day report vs. resolution trends.
- Run the bilingual **10-item inspection checklist** and convert failed items directly into hazard reports with repair-photo tracking.

### Admin · প্রশাসক (Live Firestore Sync)
- **Dedicated restricted login** (`Administrator Login`) backed by Firebase Auth + `firestore.rules` verification (`md.foyez.03f@gmail.com`, `fahimislamrahat1@gmail.com`, and `/admins/{uid}` allowlist).
- **Real-time updates (`onSnapshot`)** across all admin pages (overview, users, organizations/worksites, hazards, complaints, analytics, and newest-first activity log) with a live sync indicator.
- **Authorized Admins manager** inside **Users** lets verified admins add or revoke Firebase Auth UIDs in `/admins/{uid}` directly from the dashboard.
- **Direct cloud writes** for user activation/deactivation (with rollback on error), hazard assignment/resolution, and complaint responses; local password resets are disabled for Google-backed cloud accounts.

### Bilingual Help Assistant · সহায়ক চ্যাটবট
- Available **everywhere** — landing page, login/register screens, and all four role dashboards (bottom-right on landing & dashboards, top placement on desktop login screens).
- Automatically adapts its welcome message and quick-question chips to the active language (`bn` / `en`) and role (`guest`, `worker`, `employer`, `officer`, `admin`).
- Powered server-side by `/api/chat` (`rag_engine.js`) using **`gemini-3.5-flash-lite`** grounded in `rag_knowledge.json` with graceful timeouts and keyword retrieval fallback.

## Wage calculation & legal references

Calculations align with core standards of the **Bangladesh Labour Act, 2006** ([BEF English compilation](https://bef.org.bd/books/bangladesh-labour-act-2006_english-project-2/)):

- **Standard workday & base pay proration:** Adult workers ordinarily work **8 hours per day** (up to 10 hours with overtime), as per [Section 100 of the Bangladesh Labour Act, 2006](https://bdlaws.minlaw.gov.bd/act-952/section-29427.html). Approved attendance and the agreement rate determine base pay; monthly pay is prorated over **26 working days** (consistent with the 1/208 monthly hourly basis used for overtime calculations under BEF guidance).
- **Overtime pay formula:** `approved OT hours × (rate / 8) × multiplier` — workers are entitled to **twice (2×) the ordinary rate** of basic wage, dearness allowance, and interim wages for overtime work, as per [Section 108 of the Bangladesh Labour Act, 2006](https://bdlaws.minlaw.gov.bd/act-952/section-29435.html).
- **Wage period & payment deadline:** Wage periods may not exceed one month, as per [Section 122 of the Bangladesh Labour Act, 2006](https://bdlaws.minlaw.gov.bd/act-952/act-chapter-print-1040.html), and wages must be paid **before the expiry of the 7th working day** after the wage period ends, on a working day (within 30 working days upon termination), as per [Section 123 of the Bangladesh Labour Act, 2006](http://bdlaws.minlaw.gov.bd/act-952/section-29450.html). Payment due dates and overdue alerts surface in worker and employer payroll views; any difference of **৳1 or more** triggers a discrepancy flag (application tolerance rule).
- **Workplace safety & accident notice:** Hazard reports, corrective deadlines, and verification workflows support formal accident reporting obligations under **Section 80 of the Bangladesh Labour Act, 2006** (notice of accidents causing loss of life or bodily injury; [BEF compilation](https://bef.org.bd/books/bangladesh-labour-act-2006_english-project-2/)).

**Chart interpretation.** The worker chart estimates regular hours by subtracting approved overtime from approved attendance for each day, with a minimum of zero. Separate overtime shifts can make this estimate too low; refer to the payroll record for underlying amounts.

## Data modes & security status · ডেটা ও নিরাপত্তা

| | Demo Sandbox | Firebase Cloud Sync |
|---|---|---|
| Sign-in | Seeded email + `demo1234` | Google Sign-In |
| Storage | Browser `localStorage` | Cloud Firestore (`ai-studio-workshieldbd-e5d15422-98cc-473e-a5ff-e2e5702765c9`) |
| Scope | Sample records in one browser | Role-scoped records; bounded real-time `onSnapshot` listeners for admins |
| Admin access | Local demo account | Verified Google account (`email_verified == true`) checked in `firestore.rules` (`md.foyez.03f@gmail.com`, `fahimislamrahat1@gmail.com`, or `/admins/{uid}`) |

The demo password hashing in the `localStorage` sandbox (`djb2` with per-user salt) is for local demo isolation only and is not used for cloud accounts (cloud accounts use Firebase Authentication). Do not enter real personal passwords in the local demo sandbox.

### Security status (`firestore.rules` vs `security_spec.md`)

`firestore.rules` passed ESLint security-rules validation (`npx eslint firestore.rules`) and was deployed to Firebase project **`gen-lang-client-0852329010`** via `DeployRules` on **2026-12-31**.

| Protection (`security_spec.md`) | Status | Notes |
|---|---|---|
| Identity & PII isolation (`/users/{uid}/private/info`) | Deployed | Enforced in `firestore.rules`; written separately and hydrated only for verified admins |
| Role integrity (no self-assigned `admin` / escalation) | Deployed | Enforced in `firestore.rules` create/update checks on `/users/{uid}` |
| Restricted admin allowlist (`isAdmin()` + `/admins/{uid}`) | Deployed | Allows verified `md.foyez.03f@gmail.com`, `fahimislamrahat1@gmail.com`, and UIDs in `/admins/{uid}`; unauthorized accounts rejected & signed out |
| Immutability of ownership & `createdAt` fields | Deployed | Enforced in `firestore.rules` update guards |
| Server timestamps (`request.time`) | Deployed | Enforced in `firestore.rules`; client writes use `serverTimestamp()` |
| Confidential complaints isolation | Deployed | Enforced in `firestore.rules` (reporter or verified admin only) |
| Terminal state locking (`verified`, `closed`, `acknowledged`) | Deployed | Enforced in `firestore.rules` for non-admins |
| Append-only audit log (`/activity/{actId}`) | Deployed | Enforced in `firestore.rules` (create-only for non-admins) |
| Query safety (owner-scoped `list`, bounded `limit(...)`) | Deployed | Enforced in `firestore.rules` and `firebase_client.js` |
| Live Vercel Firebase config & RAG API (`/api/firebase-config`, `/api/chat`) | Deployed | Verified HTTP 200 on `https://workshieldbd.vercel.app` |
| Automated Firestore Emulator test suite (`Dirty Dozen`) | Pending | 12 adversarial test cases specified in `security_spec.md`; not yet automated in CI |
| Cloud email/password auth migration | Pending | Email/password login currently runs in local `localStorage` sandbox only; cloud mode uses Google Sign-In |

> **Current limits** — Review and test `firestore.rules` in the Firebase Console / Emulator before broad production rollout. The four-digit site code simulates QR attendance. Profile photos remain browser-local. Real-time admin listeners read bounded subsets (`limit(50)`–`limit(100)`).

<a id="local-setup"></a>

## Run locally · লোকাল সেটআপ

### Option A — Full-stack (app + Firebase config + RAG Help Assistant)

Requires **Node.js 18+** and **Python 3** (for rebuilding `index.html`).

~~~bash
git clone https://github.com/MdFoyez-0/workshieldbd.git
cd workshieldbd
npm install
cp .env.example .env   # add GEMINI_API_KEY=<your-key>
npm start
~~~

Open `http://localhost:3000/` (or `http://localhost:3000/#/login`). The Express server (`server.js`) serves the app from `workshield-bd (1)/workshield/`, `/firebase-applet-config.json`, and `/api/chat`.

### Option B — Static demo only (no backend / API key needed)

~~~bash
cd "workshield-bd (1)/workshield"
python3 scripts/build.py
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Open `http://localhost:8000/` (or `http://localhost:8000/#/login`). Stop with **Ctrl+C**.

### Edit, rebuild & verify

Always edit source files under `workshield-bd (1)/workshield/parts/` — `scripts/build.py` regenerates `index.html`, so direct edits to `index.html` will be overwritten.

~~~bash
python3 "workshield-bd (1)/workshield/scripts/build.py"
~~~

Expected output:

~~~text
MISSING bn: NONE
MISSING en: NONE
bn/en asymmetry: NONE
ALL 8 CORE TESTS PASSED
~~~

<a id="vercel-deploy"></a>

## Deploy on Vercel · ভার্সেল ডিপ্লয়মেন্ট

The repository root includes `vercel.json`, `api/firebase-config.js`, and `api/chat.js`. **Do not rename or move `workshield-bd (1)/workshield/`.**

1. Import `MdFoyez-0/workshieldbd` in Vercel.
2. In **Settings → Build and Deployment → Root Directory**, leave the field **empty** (or `.`). Root `vercel.json` automatically sets `"outputDirectory": "workshield-bd (1)/workshield"` and rewrites `/firebase-applet-config.json` → `/api/firebase-config`.
3. In **Settings → Environment Variables**, add **`GEMINI_API_KEY`** (Production & Preview) to enable the floating Help Assistant.
4. In **Firebase Console (`gen-lang-client-0852329010`) → Authentication → Settings → Authorized domains**, add your Vercel hostname (e.g. `workshieldbd.vercel.app`, without `https://`).
5. Redeploy from the `main` branch.

## Source map · কোন ফাইলে কী আছে

Paths in the first table are relative to `workshield-bd (1)/workshield/`.

| File | Responsibility |
|---|---|
| `parts/a_head.html` | HTML head, shared design system, responsive styles, floating assistant & admin portal styles |
| `parts/b_core.js.html` | Bangla and English dictionaries (`425` keys each), icons, dates, currency, and shared utilities |
| `parts/c_data.js.html` | Demo seed, Labour Act wage calculations, hazard priorities, and SLA escalation logic |
| `parts/d_shell.js.html` | Landing page, login, registration, restricted Admin Google Sign-In portal, live sync bootstrap, and shell |
| `parts/e_worker.js.html` | Worker dashboard, attendance, wages (+ legal section reference), hazard reports, complaints, cloud writes, and profile |
| `worker-insights.js` | Worker calendar, monthly pay visualization, and hours charts |
| `parts/f_employer.js.html` | Employer dashboard, worksites, workers, agreements, approvals, and payroll |
| `parts/g_admin.js.html` | Safety Officer & Admin dashboards, live sync indicator, Authorized Admins allowlist UI, inspections, analytics, and routing |
| `firebase_client.js` | Firebase Auth, strict admin verification, bounded `onSnapshot` real-time sync, private email hydration, and CRUD helpers |
| `assistant_widget.js` · `rag_knowledge.json` | Bilingual floating Help Assistant widget (shown everywhere) and knowledge chunks |
| `scripts/build.py` · `audit_i18n.py` · `test_core.mjs` | Assembles `index.html`, audits `bn`/`en` parity, and runs core domain tests |

| Repository root | Responsibility |
|---|---|
| `server.js` · `package.json` | Express server and dependencies (port `3000`) |
| `rag_engine.js` · `api/chat.js` | Server-side Gemini RAG endpoint (`gemini-3.5-flash-lite` + keyword fallback) |
| `api/firebase-config.js` · `vercel.json` | Public Firebase web config endpoint and Vercel root routing/bundling |
| `firebase-applet-config.json` · `firebase-blueprint.json` | Public client configuration and schema reference |
| `firestore.rules` · `security_spec.md` · `eslint.config.mjs` | Deployed Firestore security rules, spec, and lint configuration |

## AI Disclosure

Portions of this project were built with AI assistance (Google AI Studio / Gemini):

- **AI-assisted:** Initial app scaffolding and HTML/CSS/JS generation across `parts/`, `firebase_client.js` real-time sync and admin authorization logic, `firestore.rules` drafting and linting, Vercel serverless config routes (`vercel.json`, `api/firebase-config.js`), the server-side RAG Help Assistant (`rag_engine.js`, `api/chat.js`, `assistant_widget.js`, `rag_knowledge.json`), landing-page illustrations in `assets/images/`, and documentation edits including legal/statistic research lookup.
- **Human team:** Problem selection and domain framing (informal-sector wage transparency and workplace safety under UN SDG 8.8), user-role workflow design, bilingual UX review, dashboard redesign pull requests and feature merges on GitHub, manual testing, authorized admin account configuration, API key/Firebase/Vercel deployment setup, and final editorial approval.

## Documentation & references · ডকুমেন্টেশন

- **Live Documentation page (`/docs` — bilingual BN/EN, all 11 demo logins, security status & disclosures):** [https://workshieldbd.vercel.app/docs](https://workshieldbd.vercel.app/docs) (`workshield-bd (1)/workshield/docs.html`, also linked from the landing footer and Profile page)
- **Security specification & adversarial test cases:** [`security_spec.md`](security_spec.md)
- **Deployed Firestore security rules:** [`firestore.rules`](firestore.rules)
- **Database schema blueprint:** [`firebase-blueprint.json`](firebase-blueprint.json)
- **RAG Help Assistant knowledge base:** [`workshield-bd (1)/workshield/rag_knowledge.json`](workshield-bd%20(1)/workshield/rag_knowledge.json)
- **Subfolder submission notes:** [`workshield-bd (1)/workshield/README.md`](workshield-bd%20(1)/workshield/README.md)

## Roadmap · পরবর্তী কাজ

- Automate the 12 adversarial Firestore Emulator tests described in `security_spec.md`.
- Add full cloud-backed profile photo storage (replacing browser-local storage) and offline sync queue.
- Expand mobile viewport QA across all four role dashboards and add Bangla voice input for hazard/complaint reporting.
- Explore predictive risk scoring, digital worker passports, multi-organization management, and labour-welfare integrations.
