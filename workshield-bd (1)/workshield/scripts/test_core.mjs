import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert.ok(scripts.length >= 2, 'Expected core and data scripts in index.html');

const store = {};
const ctx = vm.createContext({
  console, Date, Math, JSON, String, Number, Array, Object, RegExp, parseInt, parseFloat, btoa,
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  }
});

// Load b_core and c_data directly from the built index.html
vm.runInContext(scripts[0] + '\n' + scripts[1], ctx);

// 1. Seed & roles
ctx.seed();
const roles = new Set(ctx.db.users.map(u => u.role));
assert.deepEqual([...roles].sort(), ['admin', 'employer', 'officer', 'worker']);

// 2. Password hashing
const h1 = ctx.hashPw('demo1234', 'saltA');
const h2 = ctx.hashPw('demo1234', 'saltB');
assert.notEqual(h1, h2);
assert.equal(h1, ctx.hashPw('demo1234', 'saltA'));

// 3. Working hours calculation
assert.equal(ctx.hoursBetween('09:00', '17:30'), 8.5);
assert.equal(ctx.hoursBetween('17:00', '09:00'), 0);

// 4. Deterministic 4-digit site code
const c1 = ctx.siteCode('site1', '2026-12-31');
const c2 = ctx.siteCode('site1', '2026-12-31');
assert.match(c1, /^\d{4}$/);
assert.equal(c1, c2);

// 5. Rule-based hazard priority classification
assert.equal(ctx.classifyHazard('fire', 'imminent').priority, 'critical');
assert.equal(ctx.classifyHazard('structural', 'serious').priority, 'high');
assert.equal(ctx.classifyHazard('ppe', 'minor').priority, 'low');

// 6. Wage calculation + overtime
const worker = ctx.db.users.find(u => u.email === 'worker@workshield.bd');
const ym = ctx.periodOf(ctx.todayStr());
const wCalc = ctx.calcWage(worker.id, ym);
assert.ok(wCalc.hasAg);
assert.ok(wCalc.total >= wCalc.base);
assert.equal(Math.round(wCalc.total), Math.round(wCalc.base + wCalc.otPay));

// 7. Seeded discrepancy exists
const discPay = ctx.db.payments.find(p => p.workerId === worker.id && p.discrepancy);
assert.ok(discPay, 'Expected seeded discrepancy payment for worker@workshield.bd');
assert.equal(discPay.discrepancy.status, 'open');

// 8. 48h SLA escalation
const oldId = ctx.uid();
ctx.db.complaints.push({
  id: oldId, workerId: worker.id, siteId: 'site1', category: 'wage',
  subject: { en: 'Old test', bn: 'Old test' },
  description: { en: 'Unanswered > 48h', bn: 'Unanswered > 48h' },
  confidential: false, status: 'submitted',
  createdAt: new Date(Date.now() - 60 * 3600000).toISOString(),
  escalated: false, responses: []
});
const escalated = ctx.runEscalations();
assert.equal(escalated, true);
assert.equal(ctx.db.complaints.find(c => c.id === oldId).escalated, true);

console.log('ALL 8 CORE TESTS PASSED');
