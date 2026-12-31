# WorkShield BD · ওয়ার্কশিল্ড বিডি

**প্রতিটি পেশায় সম্মান, প্রতিটি কর্মস্থলে নিরাপত্তা।**  
*Dignity in Every Profession. Safety in Every Workplace.*

[Live app](https://workshieldbd.vercel.app/) · [GitHub](https://github.com/MdFoyez-0/workshieldbd) · [বাংলা ডেমো](#demo-bn) · [English demo](#demo-en) · [Run locally](#local-setup)

**SEU CS Spark 2026** · Preliminary Round · Domain A  
**UN SDG 8** · Decent Work and Economic Growth · **Target 8.8** · Labour rights and safe working environments for all workers

## এক নজরে · Overview

According to the Bangladesh Bureau of Statistics **Labour Force Survey 2024**, **84.0%** of Bangladesh's employed population — roughly **58 million** out of 71.7 million workers — work in the informal sector ([The Business Standard](https://www.tbsnews.net/infograph/numbers/division-wise-breakdown-84-bangladeshs-workforce-still-informally-employed-1253996)), often without written contracts, transparent overtime records, or enforceable wage protections. Workplace safety remains acute: a **Safety and Rights Society (SRS) 2025 survey** documented **802 worker deaths** across 713 workplace accidents in 2025, including **120 fatalities in the construction sector** ([The Business Standard](https://www.tbsnews.net/bangladesh/fragile-workplace-safety-bangladesh-linked-802-deaths-2025-survey-1323496)).

মাস শেষে হিসাবের চেয়ে ৫০০ টাকা কম পেলে একজন শ্রমিক কীভাবে বুঝবেন কোথায় গরমিল হয়েছে? WorkShield BD-তে তিনি কাজের চুক্তি, হাজিরা, অনুমোদিত ওভারটাইম এবং পরিশোধের রেকর্ড মিলিয়ে দেখতে পারেন। গরমিল থাকলে সেখান থেকেই আপত্তি জানাতে পারেন। কর্মস্থলে ঝুঁকি দেখলে ছবি দিয়ে রিপোর্ট করা যায় এবং সমাধানের অগ্রগতিও দেখা যায়।

WorkShield BD is a Bangla-first platform for workers across professions in Bangladesh, including those in informal employment. Workers and employers can compare agreed terms with recorded hours and payments. Safety officers can follow a hazard from the first report through inspection and corrective action. Administrators can review escalated complaints and platform activity.

> **Try the ৳500 case first.** The demo includes a short payment. Sign in as a worker to see the discrepancy, then switch to the employer account in the same browser to review the payroll record.

## Demo accounts · ডেমো অ্যাকাউন্ট

Use the **regular email and password form**. All accounts below use the demo password **`demo1234`**. No signup is required. The separate **Administrator Login** form is disabled pending cloud authorization.

সাধারণ লগইন ফর্মে নিচের ইমেইল ও ডেমো পাসওয়ার্ড ব্যবহার করুন। অ্যাডমিন ডেমো দেখতেও একই ফর্ম ব্যবহার করুন। বাংলা ও ইংরেজি বদলাতে ভাষার বাটনে চাপুন।

| Role · ভূমিকা | Demo email | Start here · প্রথমে দেখুন |
|---|---|---|
| Worker · শ্রমিক | `worker@workshield.bd` | Wages & Salary · মজুরির গরমিল |
| Employer · নিয়োগকর্তা | `employer@workshield.bd` | Payroll · বেতন পরিশোধের হিসাব |
| Safety Officer · নিরাপত্তা কর্মকর্তা | `safety@workshield.bd` | Safety Hazards · ঝুঁকির অগ্রাধিকার |
| Admin · প্রশাসক | `admin@workshield.bd` | Platform overview · অভিযোগ ও কার্যক্রম |

<a id="demo-bn"></a>

### ৩ মিনিটে ডেমো

1. **শ্রমিক** হিসেবে **Wages & Salary** খুলুন। প্রাপ্য ও পরিশোধিত টাকার পার্থক্য দেখুন। এরপর হাজিরার ক্যালেন্ডারে একটি দিন বেছে নিয়ে কাজের সময় দেখুন।
2. **নিয়োগকর্তা** হিসেবে **Payroll** খুলে সংশ্লিষ্ট পেমেন্ট দেখুন। **Approvals** থেকে বকেয়া ওভারটাইমের আবেদন দেখুন।
3. **নিরাপত্তা কর্মকর্তা** হিসেবে ড্যাশবোর্ডে ৪৮ ঘণ্টার বেশি সময় ধরে অমীমাংসিত ঝুঁকিগুলো বেছে নিন। **Inspections** থেকে একটি প্রতিবেদন খুলে দেখুন কোন কোন বিষয়ে সমস্যা পাওয়া গেছে।
4. **প্রশাসক** হিসেবে **Complaints** ও **Activity Log** খুলুন। কোন অভিযোগগুলো ঊর্ধ্বতন পর্যায়ে পাঠানো হয়েছে এবং সম্প্রতি কী কাজ হয়েছে দেখুন।

প্রতিবার লগআউট করে একই ব্রাউজারে পরের অ্যাকাউন্টে ঢুকুন। আবার শুরু করতে **Profile → Reset demo data** বেছে নিন। এতে ওই ব্রাউজারের ডেমোতে করা পরিবর্তনগুলো মুছে যাবে।

<a id="demo-en"></a>

### Three-minute walkthrough

1. **Worker** — Open **Wages & Salary** and compare the amount due with the payment received. Select a day in the attendance calendar to inspect the recorded hours.
2. **Employer** — Find the payment in **Payroll**. Open **Approvals** to review a pending overtime request.
3. **Safety Officer** — Filter unresolved hazards older than 48 hours. Open an inspection under **Inspections** to review failed checklist items.
4. **Admin** — Review escalated cases under **Complaints** and recent actions in **Activity Log**.

Sign out between roles and stay in the same browser profile. **Profile → Reset demo data** restores the original sample records and discards local demo edits.

<details>
<summary>More demo accounts · আরও ডেমো অ্যাকাউন্ট</summary>

The sandbox contains 11 synthetic accounts across two organizations. These seven additional accounts use the same demo password.

- Employer — `employer2@workshield.bd`
- Safety Officer — `safety2@workshield.bd`
- Workers — `rahima@workshield.bd`, `jamal@workshield.bd`, `sabina@workshield.bd`, `mostafa@workshield.bd`, `anwara@workshield.bd`

</details>

## Dashboards · ড্যাশবোর্ড

### Worker · শ্রমিক

**আজকের কাজ ও মাসের আয়।** শিফট চলাকালে কতক্ষণ কেটেছে এবং চেকআউটের পর বিরতি বাদে কতক্ষণ কাজ হয়েছে দেখা যায়।

- **Today’s Attendance** shows a live timer before checkout and recorded net hours afterward.
- **Action Center** links to pending agreements, overtime requests, payment acknowledgements and wage discrepancies.
- **Monthly view** combines a wage breakdown, interactive attendance calendar and weekly comparison of regular and overtime hours.
- **Profile → Change Profile Picture** accepts JPG, PNG or WebP up to 5 MB. The resized photo stays in the current browser.

### Employer · নিয়োগকর্তা

**এক নজরে কর্মীদের হাজিরা, বেতনের হিসাব ও অনুমোদনের অনুরোধ।** এখান থেকেই কর্মী ব্যবস্থাপনা, অনুমোদন ও বেতনের পাতায় যাওয়া যায়।

- Review daily check-ins over seven days, the daily average and worksite count.
- Compare estimated base wages with overtime pay and open the payroll records for details.
- Review attendance, overtime and agreement requests alongside hazard priorities and non-confidential open complaints.

### Safety Officer · নিরাপত্তা কর্মকর্তা

**কোন কর্মস্থলে কোন ঝুঁকির আগে সমাধান দরকার তা দেখুন।** একই তালিকা থেকে জরুরি, দীর্ঘদিন অমীমাংসিত বা আবার খোলা রিপোর্ট বেছে নিন।

- Compare unresolved hazards across assigned worksites using stacked bars and a priority chart. Critical and high priorities are counted separately.
- Compare new reports with recorded resolution events over seven days. Average resolution time uses completed records with valid resolution timestamps.
- Review inspection results, open the bilingual ten-item checklist and create a hazard report from a failed item.

### Admin · প্রশাসক

**ব্যবহারকারী, প্রতিষ্ঠান, অভিযোগ ও ঝুঁকির সারসংক্ষেপ।** ড্যাশবোর্ডে তথ্যের উৎস হিসেবে স্থানীয় বা ক্লাউড মোড দেখানো হয়।

- Review role distribution and six months of registrations, including the current month to date.
- See open complaints by status, the escalated subset and unresolved hazards by priority.
- Open user management, organizations, analytics and recent activity. Counts reflect the records loaded in the current session.

## How records connect · তথ্যের ধারাবাহিকতা

| Workflow | What the platform records |
|---|---|
| Agreements · চুক্তি | Wage type, rate, daily hours, overtime multiplier, worker acceptance, requested revisions and version history |
| Attendance · হাজিরা | Daily site code, check-in, checkout, break minutes, late flags, approvals, disputes and CSV export |
| Pay · মজুরি | Approved work, overtime, allowances, deductions, due dates, partial payments, acknowledgements and printable salary slips |
| Safety · নিরাপত্তা | Photo evidence, priority based on severity and category, corrective deadlines, repairs, verification and reopening |
| Complaints · অভিযোগ | Eight categories, routing to the appropriate review queue, confidential cases, escalation after 48 hours, closure and reopening |

**Wage calculation & legal references.** Calculations align with core standards of the **Bangladesh Labour Act, 2006** ([BEF English compilation](https://bef.org.bd/books/bangladesh-labour-act-2006_english-project-2/)):

- **Standard workday & base pay proration:** Adult workers ordinarily work **8 hours per day** (up to 10 hours with overtime), as per [Section 100 of the Bangladesh Labour Act, 2006](https://bdlaws.minlaw.gov.bd/act-952/section-29427.html). Approved attendance and the agreement rate determine base pay; monthly pay is prorated over **26 working days** (consistent with the 1/208 monthly hourly basis used for overtime calculations under BEF guidance).
- **Overtime pay formula:** `approved OT hours × (rate / 8) × multiplier` — workers are entitled to **twice (2×) the ordinary rate** of basic wage, dearness allowance, and interim wages for overtime work, as per [Section 108 of the Bangladesh Labour Act, 2006](https://bdlaws.minlaw.gov.bd/act-952/section-29435.html).
- **Wage period & payment deadline:** Wage periods may not exceed one month, as per [Section 122 of the Bangladesh Labour Act, 2006](https://bdlaws.minlaw.gov.bd/act-952/act-chapter-print-1040.html), and wages must be paid **before the expiry of the 7th working day** after the wage period ends, on a working day (within 30 working days upon termination), as per [Section 123 of the Bangladesh Labour Act, 2006](http://bdlaws.minlaw.gov.bd/act-952/section-29450.html). Payment due dates and overdue alerts surface in the worker and employer payroll views; any difference of **৳1 or more** triggers a discrepancy flag (application tolerance rule).
- **Workplace safety & accident notice:** Hazard reports, corrective deadlines, and verification workflows support formal accident reporting obligations under **Section 80 of the Bangladesh Labour Act, 2006** (notice of accidents causing loss of life or bodily injury; [BEF compilation](https://bef.org.bd/books/bangladesh-labour-act-2006_english-project-2/)).

**Chart interpretation.** The worker chart estimates regular hours by subtracting approved overtime from approved attendance for each day, with a minimum of zero. Separate overtime shifts can make this estimate too low. The payroll record is the place to review the underlying amounts.

## Data modes · ডেটা কোথায় থাকে

| | Demo Sandbox | Firebase Cloud Sync |
|---|---|---|
| Sign-in | Seeded email and demo password | Google Sign-In |
| Storage | Browser `localStorage` | Cloud Firestore |
| Scope | Sample records in one browser profile | Records loaded for the authenticated user and role |
| Admin | Local demo account available | Verified email (`email_verified == true`) checked in `firestore.rules` |

The demo password hashing in the `localStorage` sandbox (`djb2` with per-user salt) is for local demo isolation only and is not used for cloud accounts (cloud accounts use Firebase Authentication).

ডেমোর ১১টি অ্যাকাউন্ট ব্রাউজারে তৈরি হয়। এগুলো Firebase Authentication-এর ব্যবহারকারী তালিকায় যোগ হয় না। বাস্তব ব্যবহারকারীর তথ্য বা পাসওয়ার্ড ডেমোতে ব্যবহার করবেন না।

Cloud profiles use `users/{uid}`, with private contact information under `users/{uid}/private/info`. Some cloud queries use `limit(50)`, so dashboard counts can represent a loaded subset.

### Security status (`firestore.rules` vs `security_spec.md`)

`firestore.rules` passed ESLint security-rules validation and was deployed to Firebase project `gen-lang-client-0852329010` via AI Studio's Firebase rules deployment (`DeployRules`) on **2026-12-31**.

| Protection (`security_spec.md`) | Status | Notes |
|---|---|---|
| Identity & PII isolation (`/users/{uid}/private/info`) | Deployed | Enforced in `firestore.rules` and written separately by `firebase_client.js` |
| Role integrity (no self-assigned `admin` / escalation) | Deployed | Enforced in `firestore.rules` create/update checks on `/users/{uid}` |
| Immutability of ownership & `createdAt` fields | Deployed | Enforced in `firestore.rules` update guards |
| Server timestamps (`request.time`) | Deployed | Enforced in `firestore.rules`; client writes use `serverTimestamp()` |
| Confidential complaints isolation | Deployed | Enforced in `firestore.rules` (reporter or verified admin only) |
| Terminal state locking (`verified`, `closed`, `acknowledged`) | Deployed | Enforced in `firestore.rules` for non-admins |
| Append-only audit log (`/activity/{actId}`) | Deployed | Enforced in `firestore.rules` (create only for non-admins) |
| Query safety (owner-scoped `list`, bounded `limit(50)`) | Deployed | Enforced in `firestore.rules` and `firebase_client.js` |
| Automated Firestore Emulator test suite (`Dirty Dozen`) | Pending | `security_spec.md` defines 12 adversarial cases; automated emulator test execution not yet added to CI |
| Cloud email/password auth migration | Pending | Email/password login currently runs in local `localStorage` sandbox only; cloud mode uses Google Sign-In |
| Dedicated live Vercel admin sign-in verification | Pending | Requires adding the Vercel domain in Firebase Authorized Domains and verifying end-to-end in a live browser |

> **Current limits** — `firestore.rules` were deployed on **2026-12-31** via AI Studio Firebase RPC (`DeployRules`); review and run emulator tests before broad production rollout. The four-digit site code simulates QR attendance. Profile photos remain browser-local. Full cross-device workflow verification, live Vercel admin sign-in verification, and mobile testing are still pending.

<a id="local-setup"></a>

## Run locally · লোকাল সেটআপ

Start with Git, Python 3 and Node.js installed. The static demo uses Python to assemble and serve the app, and Node.js to run the core tests.

### 1. Clone and enter the app directory

~~~bash
git clone https://github.com/MdFoyez-0/workshieldbd.git
cd "workshieldbd/workshield-bd (1)/workshield"
~~~

আগে থেকেই repository clone করা থাকলে আবার clone করতে হবে না। যে ফোল্ডারে `parts/` ও `scripts/` আছে, সেখানে টার্মিনাল খুলুন।

### 2. Build and serve

~~~bash
python3 scripts/build.py
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Open [WorkShield BD locally](http://localhost:8000/) or the [login page](http://localhost:8000/#/login). Stop the server with **Ctrl+C**. Use the same host and port between sessions to keep the same browser storage.

### 3. Edit and verify

Edit the source files under `parts/`. The build regenerates `index.html`, so direct edits to that file will be overwritten. Keep the server running and use a second terminal in the app directory.

~~~bash
python3 scripts/build.py
git diff --stat
~~~

The build checks translation keys and runs the core tests. Look for these lines in the output.

~~~text
MISSING bn: NONE
MISSING en: NONE
bn/en asymmetry: NONE
ALL 8 CORE TESTS PASSED
~~~

Refresh with **Ctrl+Shift+R**. Test both languages, a narrow screen and each affected role. The core tests do not verify browser layout or deployed Firebase permissions.

<details>
<summary>Cloud development · Firebase সেটআপ</summary>

- Check the client configuration loaded by `firebase_client.js` and confirm the project ID and named Firestore database match the intended environment.
- When serving the nested app directory directly, check whether the client requests `/firebase-applet-config.json`. The static server cannot serve a file outside its root. If needed, use the team's public web configuration in the served directory.
- For local Google Sign-In, use a hostname authorized for the Firebase project. Keep `localhost` and `127.0.0.1` distinct when testing.
- Keep service account keys, private credentials and session tokens out of the client and repository. Use a trusted server environment for privileged role assignments.
- **Seed Starter Data**, when available, writes sample records to Firestore. Use it only in a designated test environment.

</details>

## Source map · কোন ফাইলে কী আছে

Paths in the first table are relative to `workshield-bd (1)/workshield/`.

| File | Responsibility |
|---|---|
| `parts/a_head.html` | HTML head, shared styles and responsive rules |
| `parts/b_core.js.html` | Bangla and English dictionaries, icons, dates, currency and shared utilities |
| `parts/c_data.js.html` | Demo seed, wage calculations, hazard priorities and escalation logic |
| `parts/d_shell.js.html` | Landing page, login, registration, admin login interface, navigation and profile photo controls |
| `parts/e_worker.js.html` | Worker dashboard, attendance, wages, hazard reports, complaints and profile |
| `worker-insights.js` | Worker calendar, monthly pay visualization and hours charts |
| `parts/f_employer.js.html` | Employer dashboard, worksites, workers, agreements, approvals and payroll |
| `parts/g_admin.js.html` | Safety Officer and Admin dashboards, inspections, analytics and routing |
| `firebase_client.js` | Firebase Authentication and Firestore integration |
| `scripts/build.py` | Assembles `index.html` and runs checks |
| `scripts/audit_i18n.py` · `scripts/test_core.mjs` | Translation audit and core domain tests |
| `assistant_widget.js` · `rag_knowledge.json` | Bilingual floating Help popup and knowledge chunks |
| `vercel.json` | Static output config |

| Repository root | Responsibility |
|---|---|
| `server.js` · `package.json` | Express server and project dependencies |
| `rag_engine.js` · `api/chat.js` | Server-side Gemini RAG endpoint (Vercel & Express) |
| `api/firebase-config.js` · `vercel.json` | Public Firebase config route and Vercel root deployment routing |
| `firebase-applet-config.json` · `firebase-blueprint.json` | Public client configuration and schema reference |
| `firestore.rules` · `security_spec.md` · `eslint.config.mjs` | Firestore rules, security design and lint configuration |

## AI Disclosure

Portions of this project were built with AI assistance (Google AI Studio / Gemini):

- **AI-assisted:** Initial app scaffolding and HTML/CSS/JS code generation across `parts/`, `firebase_client.js`, `firestore.rules` drafting, the server-side RAG Help assistant (`rag_engine.js`, `api/chat.js`, `assistant_widget.js`, `rag_knowledge.json`), landing-page illustrations in `assets/images/`, and documentation edits including legal/statistic research lookup.
- **Human team:** Problem selection and domain framing (informal-sector wage transparency and workplace safety under UN SDG 8.8), user-role workflow design, bilingual UX review, dashboard redesign pull requests and feature merges on GitHub, manual testing, API key/Firebase/Vercel deployment setup, and final editorial approval.

## Roadmap · পরবর্তী কাজ

- Add automated Firestore Emulator tests covering the 12 adversarial payloads in `security_spec.md`.
- Complete live Vercel administrator sign-in verification and authorize all deployed hostnames.
- Verify cloud data coverage, dashboard totals, mobile layouts and profile photo synchronization.
- Explore risk prediction, Bangla voice input, an offline sync queue, a digital worker passport, anonymous reporting safeguards, multi-organization management and labour-welfare integrations.

<!-- Add the public demo video URL alongside the live app link once available. -->
