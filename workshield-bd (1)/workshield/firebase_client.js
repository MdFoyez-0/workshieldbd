import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  collection,
  query,
  where,
  limit,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const ADMIN_EMAILS = ['md.foyez.03f@gmail.com', 'fahimislamrahat1@gmail.com'];
const ADMIN_EMAIL = ADMIN_EMAILS[0];
const VALID_ID = (id) => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(id);
const cleanId = (id) => {
  const s = String(id || '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  return s || 'w_' + Date.now().toString(36);
};
const clip = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
const isoOf = (ts) => {
  if (!ts) return new Date().toISOString();
  if (typeof ts === 'string') return ts;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  if (typeof ts.seconds === 'number') return new Date(ts.seconds * 1000).toISOString();
  return new Date().toISOString();
};
const toBi = (v) => (v && typeof v === 'object' ? v : { en: String(v || ''), bn: String(v || '') });

let app = null;
let auth = null;
let db = null;
let googleProvider = null;
let ready = false;
let currentFbUser = null;
let currentProfile = null;
let currentAdminVerified = false;
let initError = null;
let activeUnsubs = [];
let adminLiveActive = false;
let lastSyncAt = null;
const privateInfoCache = new Map();

function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified ?? null,
      isAnonymous: auth?.currentUser?.isAnonymous ?? null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: (auth?.currentUser?.providerData || []).map((p) => ({
        providerId: p.providerId,
        email: p.email,
      })),
    },
    operationType,
    path: path || null,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function isBootstrapAdminUser(fbUser) {
  const email = String(fbUser?.email || '').trim().toLowerCase();
  return !!(fbUser && fbUser.emailVerified === true && ADMIN_EMAILS.includes(email));
}

async function verifyIsAdmin(fbUser) {
  if (!fbUser || !db || fbUser.emailVerified !== true) return false;
  if (isBootstrapAdminUser(fbUser)) return true;
  const uid = cleanId(fbUser.uid);
  try {
    const aSnap = await getDoc(doc(db, 'admins', uid));
    return aSnap.exists();
  } catch {
    return false;
  }
}

async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

async function safeGetDocs(colName, constraints, maxDocs = 50) {
  try {
    const q = query(collection(db, colName), ...constraints, limit(maxDocs));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

function stopRealtimeSync() {
  for (const unsub of activeUnsubs) {
    try { unsub(); } catch { /* ignore */ }
  }
  activeUnsubs = [];
  adminLiveActive = false;
}

async function hydrateUserPrivateInfo(usersRaw) {
  if (!db || !Array.isArray(usersRaw)) return usersRaw;
  const missing = usersRaw
    .map((u) => cleanId(u.id))
    .filter((id) => VALID_ID(id) && !privateInfoCache.has(id));
  if (missing.length) {
    await Promise.all(
      missing.slice(0, 50).map(async (uid) => {
        try {
          const pSnap = await getDoc(doc(db, 'users', uid, 'private', 'info'));
          privateInfoCache.set(uid, pSnap.exists() ? pSnap.data() : {});
        } catch {
          privateInfoCache.set(uid, {});
        }
      })
    );
  }
  return usersRaw.map((u) => {
    const priv = privateInfoCache.get(cleanId(u.id)) || {};
    return { ...u, email: u.email || priv.email || '', phone: u.phone || priv.phone || '' };
  });
}

function mapRawToDb(raw, uid, profile) {
  const usersRaw = raw.users || [];
  const orgsRaw = raw.orgs || [];
  const sitesRaw = raw.sites || [];
  const agsRaw = raw.agreements || [];
  const attRaw = raw.attendance || [];
  const otRaw = raw.overtime || [];
  const paysRaw = raw.payments || [];
  const hazRaw = raw.hazards || [];
  const compRaw = raw.complaints || [];
  const inspRaw = raw.inspections || [];
  const notifRaw = raw.notifications || [];
  const actRaw = raw.activity || [];
  const adminsRaw = raw.admins || [];

  return {
    users: usersRaw.map((u) => ({
      id: u.id,
      role: u.role || 'worker',
      name: toBi(u.name),
      email: u.email || (u.id === uid ? profile.email : '—'),
      phone: u.phone || '',
      designation: toBi(u.designation || ''),
      orgId: u.orgId || '',
      siteId: u.siteId || '',
      active: u.active !== false,
      createdAt: isoOf(u.createdAt),
      lastLogin: isoOf(u.updatedAt),
      cloudBacked: true,
    })),
    orgs: orgsRaw.map((o) => ({
      id: o.id,
      name: toBi(o.name),
      about: toBi(o.about || ''),
      industry: o.industry || 'construction',
      ownerId: o.ownerId,
      createdAt: isoOf(o.createdAt),
    })),
    sites: sitesRaw.map((s) => ({
      id: s.id,
      orgId: s.orgId,
      ownerId: s.ownerId,
      officerId: s.officerId || '',
      name: toBi(s.name),
      location: toBi(s.location),
      type: s.type || 'construction',
      workHoursPerDay: Number(s.workHoursPerDay) || 8,
      paymentCycleDays: Number(s.paymentCycleDays) || 30,
      active: s.active !== false,
      createdAt: isoOf(s.createdAt),
    })),
    agreements: agsRaw.map((a) => ({
      id: a.id,
      workerId: a.workerId,
      employerId: a.employerId,
      orgId: a.orgId,
      siteId: a.siteId,
      wageType: a.wageType,
      rate: Number(a.rate) || 0,
      hoursPerDay: Number(a.hoursPerDay) || 8,
      otMultiplier: Number(a.otMultiplier) || 1.5,
      startDate: a.startDate,
      terms: toBi(a.terms),
      status: a.status,
      version: Number(a.version) || 1,
      modificationRequest: a.modificationRequest ? toBi(a.modificationRequest) : null,
      createdAt: isoOf(a.createdAt),
      history: [{ v: Number(a.version) || 1, at: isoOf(a.updatedAt), note: a.status }],
    })),
    attendance: attRaw.map((a) => ({
      id: a.id,
      workerId: a.workerId,
      employerId: a.employerId,
      siteId: a.siteId,
      date: a.date,
      checkIn: a.checkIn,
      checkOut: a.checkOut || null,
      breakMinutes: Number(a.breakMinutes) || 0,
      hours: Number(a.hours) || 0,
      late: !!a.late,
      source: 'pin',
      status: a.status,
      rejectReason: a.rejectReason ? toBi(a.rejectReason) : null,
      disputeNote: a.disputeNote ? toBi(a.disputeNote) : null,
    })),
    ot: otRaw.map((o) => ({
      id: o.id,
      workerId: o.workerId,
      employerId: o.employerId,
      siteId: o.siteId,
      date: o.date,
      hours: Number(o.hours) || 0,
      reason: toBi(o.reason),
      status: o.status,
      rejectReason: o.rejectReason ? toBi(o.rejectReason) : null,
      disputeNote: o.disputeNote ? toBi(o.disputeNote) : null,
      createdAt: isoOf(o.createdAt),
    })),
    payments: paysRaw.map((p) => ({
      id: p.id,
      workerId: p.workerId,
      employerId: p.employerId,
      siteId: p.siteId,
      period: p.period,
      calcBase: Number(p.calcBase) || 0,
      calcOt: Number(p.calcOt) || 0,
      allowance: Number(p.allowance) || 0,
      deduction: Number(p.deduction) || 0,
      calcTotal: Number(p.calcTotal) || 0,
      actualAmount: Number(p.actualAmount) || 0,
      dueDate: p.dueDate || '',
      paidAt: isoOf(p.createdAt),
      method: p.method || 'cash',
      note: p.note || '',
      status: p.status,
      disputeNote: p.disputeNote || '',
      workerAckAt: p.status === 'acknowledged' ? isoOf(p.updatedAt) : null,
      discrepancy: p.hasDiscrepancy
        ? {
            diff: Number(p.discrepancyDiff) || 0,
            percent: p.calcTotal ? +((100 * (Number(p.discrepancyDiff) || 0)) / p.calcTotal).toFixed(1) : 0,
            status: p.discrepancyStatus === 'resolved' ? 'resolved' : 'open',
          }
        : null,
    })),
    hazards: hazRaw.map((h) => ({
      id: h.id,
      reporterId: h.reporterId,
      siteId: h.siteId,
      assigneeId: h.officerId || '',
      category: h.category,
      severity: h.severity,
      priority: h.priority,
      autoReason: toBi(`${h.category} + ${h.severity} -> ${h.priority}`),
      description: toBi(h.description),
      photo: null,
      repairPhoto: null,
      deadline: h.deadline || '',
      status: h.status,
      createdAt: isoOf(h.createdAt),
      timeline: [
        { at: isoOf(h.createdAt), actorId: h.reporterId, action: 'reported', note: '' },
        ...(h.correctiveAction ? [{ at: isoOf(h.updatedAt), actorId: h.officerId || h.reporterId, action: h.status, note: toBi(h.correctiveAction) }] : []),
        ...(h.reopenReason ? [{ at: isoOf(h.updatedAt), actorId: h.reporterId, action: 'reopened', note: toBi(h.reopenReason) }] : []),
      ],
    })),
    complaints: compRaw.map((c) => ({
      id: c.id,
      workerId: c.workerId,
      siteId: c.siteId,
      category: c.category,
      subject: toBi(c.subject),
      description: toBi(c.description),
      confidential: !!c.confidential,
      status: c.status,
      escalated: !!c.escalated,
      createdAt: isoOf(c.createdAt),
      responses: c.resolutionNote
        ? [{ at: isoOf(c.updatedAt), byId: c.workerId, byRole: 'admin', text: toBi(c.resolutionNote) }]
        : [],
    })),
    inspections: inspRaw.map((i) => ({
      id: i.id,
      siteId: i.siteId,
      officerId: i.officerId,
      date: i.date,
      items: Array.from({ length: Number(i.totalCount) || 10 }, (_, idx) => ({
        key: ['fire_ext', 'exit', 'first_aid', 'ppe', 'electrical', 'height', 'machine', 'chem', 'light', 'water'][idx] || 'other',
        ok: idx < (Number(i.passedCount) || 0),
      })),
      notes: i.notes || '',
      createdAt: isoOf(i.createdAt),
    })),
    notifications: notifRaw.map((n) => ({
      id: n.id,
      userId: n.userId,
      title: n.title,
      body: n.body || '',
      route: n.route || null,
      read: !!n.read,
      createdAt: isoOf(n.createdAt),
    })),
    activity: actRaw
      .map((a) => ({
        id: a.id,
        at: isoOf(a.createdAt),
        actorId: a.actorId,
        key: a.key,
        detail: a.detail || '',
      }))
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()),
    admins: adminsRaw.map((a) => ({
      id: a.id,
      email: a.email || '',
      note: a.note || '',
      addedBy: a.addedBy || '',
      createdAt: isoOf(a.createdAt),
    })),
  };
}

async function ensureUserProfile(fbUser, preferredRole, forceAdminCheck = false) {
  if (!fbUser || !db) return null;
  const uid = cleanId(fbUser.uid);
  const userRef = doc(db, 'users', uid);
  const privRef = doc(db, 'users', uid, 'private', 'info');
  const isVerifiedAdmin = forceAdminCheck ? await verifyIsAdmin(fbUser) : isBootstrapAdminUser(fbUser);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }

  if (snap.exists()) {
    const data = snap.data();
    // Ensure verified admin allowlist/bootstrap user reflects admin role cleanly
    if (isVerifiedAdmin && data.role !== 'admin') {
      try {
        await updateDoc(userRef, { role: 'admin', active: true, updatedAt: serverTimestamp() });
        data.role = 'admin';
        data.active = true;
      } catch {
        // Non-fatal if rules deny update
      }
    }
    let priv = { email: fbUser.email || '', phone: '' };
    try {
      const pSnap = await getDoc(privRef);
      if (pSnap.exists()) priv = pSnap.data();
    } catch {
      // Non-fatal fallback to auth email
    }
    return { id: uid, ...data, email: priv.email || fbUser.email || '', phone: priv.phone || '' };
  }

  const allowedRole = ['worker', 'employer', 'officer'].includes(preferredRole) ? preferredRole : 'worker';
  const role = isVerifiedAdmin ? 'admin' : allowedRole;
  const displayName = clip(fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'User'), 120);

  const pubPayload = {
    uid,
    role,
    name: displayName,
    designation: role === 'admin' ? 'Platform Admin' : role === 'employer' ? 'Employer' : role === 'officer' ? 'Safety Officer' : 'Worker',
    orgId: '',
    siteId: '',
    active: true,
    ownerId: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(userRef, pubPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `users/${uid}`);
  }

  try {
    await setDoc(privRef, {
      ownerId: uid,
      email: clip(fbUser.email || 'unknown@workshield.bd', 180),
      phone: '',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `users/${uid}/private/info`);
  }

  return {
    id: uid,
    uid,
    role,
    name: displayName,
    designation: pubPayload.designation,
    orgId: '',
    siteId: '',
    active: true,
    ownerId: uid,
    email: fbUser.email || '',
    phone: '',
    createdAt: new Date().toISOString(),
  };
}

async function syncWorkspaceFromCloud(fbUser, profile) {
  if (!fbUser || !profile || !db) return null;
  const uid = cleanId(fbUser.uid);
  const isAdmin = (await verifyIsAdmin(fbUser)) && profile.role === 'admin';
  currentAdminVerified = isAdmin;

  const byOwner = isAdmin ? [] : [where('ownerId', '==', uid)];
  const byWorkerOrEmp = (field) => (isAdmin ? [] : [where(field, '==', uid)]);

  const [
    orgsRaw,
    sitesRaw,
    agsRaw,
    attRaw,
    otRaw,
    paysRaw,
    hazRaw,
    compRaw,
    inspRaw,
    notifRaw,
    actRaw,
    usersRaw,
    adminsRaw,
  ] = await Promise.all([
    safeGetDocs('orgs', byOwner),
    profile.role === 'officer' && !isAdmin
      ? safeGetDocs('sites', [where('officerId', '==', uid)])
      : safeGetDocs('sites', byOwner),
    profile.role === 'employer' && !isAdmin
      ? safeGetDocs('agreements', byWorkerOrEmp('employerId'))
      : safeGetDocs('agreements', byWorkerOrEmp('workerId')),
    profile.role === 'employer' && !isAdmin
      ? safeGetDocs('attendance', byWorkerOrEmp('employerId'))
      : safeGetDocs('attendance', byWorkerOrEmp('workerId')),
    profile.role === 'employer' && !isAdmin
      ? safeGetDocs('overtime', byWorkerOrEmp('employerId'))
      : safeGetDocs('overtime', byWorkerOrEmp('workerId')),
    profile.role === 'employer' && !isAdmin
      ? safeGetDocs('payments', byWorkerOrEmp('employerId'))
      : safeGetDocs('payments', byWorkerOrEmp('workerId')),
    profile.role === 'officer' && !isAdmin
      ? safeGetDocs('hazards', [where('officerId', '==', uid)])
      : safeGetDocs('hazards', byWorkerOrEmp('reporterId')),
    safeGetDocs('complaints', byWorkerOrEmp('workerId')),
    safeGetDocs('inspections', byWorkerOrEmp('officerId')),
    safeGetDocs('notifications', isAdmin ? [] : [where('userId', '==', uid)]),
    safeGetDocs('activity', isAdmin ? [] : [where('actorId', '==', uid)], isAdmin ? 100 : 50),
    isAdmin ? safeGetDocs('users', [], 100) : Promise.resolve([profile]),
    isAdmin ? safeGetDocs('admins', [], 50) : Promise.resolve([]),
  ]);

  const enrichedUsers = isAdmin ? await hydrateUserPrivateInfo(usersRaw) : usersRaw;
  lastSyncAt = new Date().toISOString();

  return mapRawToDb(
    {
      users: enrichedUsers,
      orgs: orgsRaw,
      sites: sitesRaw,
      agreements: agsRaw,
      attendance: attRaw,
      overtime: otRaw,
      payments: paysRaw,
      hazards: hazRaw,
      complaints: compRaw,
      inspections: inspRaw,
      notifications: notifRaw,
      activity: actRaw,
      admins: adminsRaw,
    },
    uid,
    profile
  );
}

async function startAdminRealtimeSync(fbUser, profile, onUpdate, onError) {
  stopRealtimeSync();
  if (!fbUser || !profile || !db) return false;
  const okAdmin = await verifyIsAdmin(fbUser);
  if (!okAdmin) {
    currentAdminVerified = false;
    const err = new Error('Unauthorized administrator account.');
    err.code = 'ws/admin-unauthorized';
    if (typeof onError === 'function') onError(err);
    return false;
  }

  currentAdminVerified = true;
  adminLiveActive = true;
  const uid = cleanId(fbUser.uid);

  const rawState = {
    users: [],
    orgs: [],
    sites: [],
    agreements: [],
    attendance: [],
    overtime: [],
    payments: [],
    hazards: [],
    complaints: [],
    inspections: [],
    notifications: [],
    activity: [],
    admins: [],
  };

  let emitTimer = null;
  const scheduleEmit = () => {
    lastSyncAt = new Date().toISOString();
    if (emitTimer) clearTimeout(emitTimer);
    emitTimer = setTimeout(() => {
      emitTimer = null;
      if (!adminLiveActive) return;
      if (typeof onUpdate === 'function') {
        onUpdate(mapRawToDb(rawState, uid, profile), lastSyncAt);
      }
    }, 120);
  };

  const specs = [
    ['users', 100],
    ['orgs', 50],
    ['sites', 50],
    ['agreements', 50],
    ['attendance', 50],
    ['overtime', 50],
    ['payments', 50],
    ['hazards', 50],
    ['complaints', 50],
    ['inspections', 50],
    ['notifications', 50],
    ['activity', 100],
    ['admins', 50],
  ];

  for (const [colName, maxDocs] of specs) {
    const q = query(collection(db, colName), limit(maxDocs));
    const unsub = onSnapshot(
      q,
      async (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (colName === 'users') {
          rawState.users = await hydrateUserPrivateInfo(docs);
        } else {
          rawState[colName] = docs;
        }
        scheduleEmit();
      },
      (error) => {
        console.error(`Realtime listener error (${colName}):`, error);
        if (typeof onError === 'function') onError(error, colName);
      }
    );
    activeUnsubs.push(unsub);
  }

  return true;
}

async function saveDocStrict(colName, id, payload) {
  if (!db || !auth?.currentUser) return false;
  const docId = cleanId(id);
  if (!VALID_ID(docId)) throw new Error('Invalid document ID');
  try {
    await setDoc(doc(db, colName, docId), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${colName}/${docId}`);
  }
}

async function updateDocStrict(colName, id, patch) {
  if (!db || !auth?.currentUser) return false;
  const docId = cleanId(id);
  if (!VALID_ID(docId)) throw new Error('Invalid document ID');
  try {
    await updateDoc(doc(db, colName, docId), { ...patch, updatedAt: serverTimestamp() });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${colName}/${docId}`);
  }
}

async function deleteDocStrict(colName, id) {
  if (!db || !auth?.currentUser) return false;
  const docId = cleanId(id);
  if (!VALID_ID(docId)) throw new Error('Invalid document ID');
  try {
    await deleteDoc(doc(db, colName, docId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${docId}`);
  }
}

async function setAdminAllowlist(targetUid, enabled, email, note) {
  if (!db || !auth?.currentUser) return false;
  const okAdmin = await verifyIsAdmin(auth.currentUser);
  if (!okAdmin) {
    const err = new Error('Only authorized administrators can manage the admin list.');
    err.code = 'ws/admin-unauthorized';
    throw err;
  }
  const docId = cleanId(targetUid);
  if (!VALID_ID(docId)) throw new Error('Invalid UID format');
  if (enabled) {
    await saveDocStrict('admins', docId, {
      email: clip(email || '', 180),
      note: clip(note || '', 200),
      addedBy: cleanId(auth.currentUser.uid),
      createdAt: serverTimestamp(),
    });
  } else {
    await deleteDocStrict('admins', docId);
  }
  return true;
}

async function init() {
  try {
    const res = await fetch('/firebase-applet-config.json');
    if (!res.ok) throw new Error('Missing Firebase config');
    const cfg = await res.json();
    if (!cfg.apiKey || !cfg.firestoreDatabaseId) {
      throw new Error('Incomplete Firebase configuration');
    }
    app = getApps().length ? getApp() : initializeApp(cfg);
    db = getFirestore(app, cfg.firestoreDatabaseId);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    testConnection();
    onAuthStateChanged(auth, async (fbUser) => {
      currentFbUser = fbUser;
      if (!fbUser) {
        currentProfile = null;
        currentAdminVerified = false;
        stopRealtimeSync();
      }
      ready = true;
      if (typeof window.onWsCloudAuth === 'function') {
        window.onWsCloudAuth(fbUser);
      }
    });
  } catch (err) {
    initError = err instanceof Error ? err.message : String(err);
    console.warn('Firebase init unavailable:', initError);
    ready = true;
  }
}

window.WS_CLOUD = {
  isReady: () => ready,
  isAvailable: () => !!db && !!auth,
  getError: () => initError,
  getFbUser: () => currentFbUser,
  getProfile: () => currentProfile,
  setProfile: (p) => { currentProfile = p; },
  isAdminVerified: () => currentAdminVerified,
  isAdminLive: () => adminLiveActive,
  getLastSyncAt: () => lastSyncAt,
  getPrimaryAdminEmail: () => ADMIN_EMAIL,
  getPrimaryAdminEmails: () => [...ADMIN_EMAILS],
  verifyIsAdmin,
  clip,
  cleanId,
  serverTimestamp: () => serverTimestamp(),
  signInWithGoogle: async (preferredRole) => {
    if (!auth || !googleProvider) throw new Error('Cloud Auth is not ready yet.');
    const cred = await signInWithPopup(auth, googleProvider);
    currentFbUser = cred.user;
    const isAdmin = await verifyIsAdmin(cred.user);
    currentAdminVerified = isAdmin;
    const profile = await ensureUserProfile(cred.user, preferredRole, isAdmin);
    currentProfile = profile;
    return { fbUser: cred.user, profile, isAdmin };
  },
  signInAdminWithGoogle: async () => {
    if (!auth || !googleProvider) throw new Error('Cloud Auth is not ready yet.');
    const cred = await signInWithPopup(auth, googleProvider);
    const isAdmin = await verifyIsAdmin(cred.user);
    if (!isAdmin) {
      currentFbUser = null;
      currentProfile = null;
      currentAdminVerified = false;
      stopRealtimeSync();
      await signOut(auth).catch(() => {});
      const err = new Error('This Google account is not authorized for administrator access.');
      err.code = 'ws/admin-unauthorized';
      throw err;
    }
    currentFbUser = cred.user;
    currentAdminVerified = true;
    const profile = await ensureUserProfile(cred.user, 'admin', true);
    currentProfile = { ...profile, role: 'admin' };
    return { fbUser: cred.user, profile: currentProfile };
  },
  signOutGoogle: async () => {
    stopRealtimeSync();
    currentProfile = null;
    currentAdminVerified = false;
    privateInfoCache.clear();
    if (auth) await signOut(auth);
  },
  ensureUserProfile,
  syncWorkspaceFromCloud,
  startAdminRealtimeSync,
  stopRealtimeSync,
  saveDocStrict,
  updateDocStrict,
  deleteDocStrict,
  setAdminAllowlist,
  logActivity: async (key, detail) => {
    if (!auth?.currentUser || !db) return;
    const id = cleanId('act_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    await saveDocStrict('activity', id, {
      actorId: cleanId(auth.currentUser.uid),
      key: clip(key, 80) || 'event',
      detail: clip(detail || '', 300),
      createdAt: serverTimestamp(),
    });
  },
  seedCloudStarter: async (role) => {
    if (!auth?.currentUser || !db) return false;
    const uid = cleanId(auth.currentUser.uid);
    const orgId = cleanId('org_' + uid.slice(0, 12));
    const siteId = cleanId('site_' + uid.slice(0, 12));
    const hazId = cleanId('haz_' + uid.slice(0, 12));
    const compId = cleanId('cmp_' + uid.slice(0, 12));
    const ts = serverTimestamp();

    await saveDocStrict('orgs', orgId, {
      name: 'Dhaka Construction Demo',
      about: 'Synthetic cloud-synced worksite organization',
      industry: 'construction',
      ownerId: uid,
      createdAt: ts,
      updatedAt: ts,
    });
    await saveDocStrict('sites', siteId, {
      orgId,
      ownerId: uid,
      officerId: uid,
      name: 'Tejgaon Site A',
      location: 'Tejgaon, Dhaka',
      type: 'construction',
      workHoursPerDay: 8,
      paymentCycleDays: 10,
      active: true,
      createdAt: ts,
      updatedAt: ts,
    });
    await saveDocStrict('hazards', hazId, {
      reporterId: uid,
      siteId,
      officerId: uid,
      category: 'structural',
      severity: 'serious',
      priority: 'high',
      description: 'Sample cloud hazard: scaffolding guardrail check required on level 3.',
      status: 'open',
      deadline: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
      createdAt: ts,
      updatedAt: ts,
    });
    await saveDocStrict('complaints', compId, {
      workerId: uid,
      siteId,
      category: 'safety',
      subject: 'Sample cloud complaint: PPE stock review',
      description: 'Requesting extra helmets and harnesses for night-shift team.',
      confidential: false,
      status: 'submitted',
      escalated: false,
      createdAt: ts,
      updatedAt: ts,
    });
    await updateDocStrict('users', uid, { orgId, siteId });
    return { orgId, siteId };
  },
};

init();
