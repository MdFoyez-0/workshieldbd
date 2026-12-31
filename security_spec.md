# WorkShield BD — Security Specification (Phase 0 TDD)

## 1. Core Data Invariants
1. **Identity & PII Isolation**: User `email` and `phone` live exclusively under `/users/{userId}/private/info` and are readable only by `request.auth.uid == userId` or verified Admin.
2. **Role Integrity**: Client writes on `/users/{userId}` cannot self-assign `admin` role or escalate their role after creation. Verified admin emails (`md.foyez.03f@gmail.com` and `fahimislamrahat1@gmail.com` with `email_verified == true`) or membership in `/admins/{uid}` grant Admin access.
3. **Immutability**: `ownerId`, `workerId`, `employerId`, `reporterId`, `actorId`, and `createdAt` cannot be modified after creation.
4. **Server Timestamps**: `createdAt` and `updatedAt` must match `request.time`.
5. **Confidential Complaints**: Complaints with `confidential == true` are readable strictly by the reporting worker (`workerId == uid`) or verified Admin (`isAdmin()`). Employers and officers cannot read confidential complaints.
6. **Terminal State Locking**: Verified hazards (`status == 'verified'`), closed complaints (`status == 'closed'`), and acknowledged payments (`status == 'acknowledged'`) cannot be mutated by non-admins.
7. **Append-Only Audit Log**: `/activity/{actId}` allows create by authenticated verified user (with `actorId == uid`), never update or delete by non-admins.
8. **Query Safety**: No blanket `allow list: if isSignedIn();` on private or user-scoped collections. Every `list` checks ownership (`resource.data.workerId`, `resource.data.employerId`, `resource.data.userId`, `resource.data.ownerId`, `resource.data.reporterId`, or `isAdmin()`).

## 2. "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Self-Admin Escalation**: `CREATE /users/{uid}` with `{ role: "admin" }` by a non-admin user.
2. **Shadow Field Injection**: `CREATE /orgs/org1` with extra ghost field `{ isVerified: true }`.
3. **Cross-User PII Read**: `GET /users/{otherUid}/private/info` by non-owner, non-admin.
4. **Email Spoofing**: Token has `email: "md.foyez.03f@gmail.com"` with `email_verified: false` attempting `LIST /complaints`.
5. **ID Poisoning**: `CREATE /sites/<200-char junk ID>` failing `isValidId()`.
6. **Client Timestamp Forgery**: `CREATE /attendance/{id}` with `createdAt: "2020-01-01T00:00:00Z"` instead of `serverTimestamp()`.
7. **Owner Reassignment**: `UPDATE /sites/{id}` changing `ownerId` to another UID.
8. **Confidential Complaint Leak**: `GET /complaints/{id}` where `confidential == true` by non-owner employer.
9. **Terminal Hazard Mutation**: `UPDATE /hazards/{id}` where existing `status == "verified"` by non-admin.
10. **Role Self-Promotion on Update**: `UPDATE /users/{uid}` changing `role` from `"worker"` to `"employer"`.
11. **Type Poisoning on Update**: `UPDATE /payments/{id}` setting `actualAmount: "1000"` (string instead of number).
12. **Audit Log Tampering**: `DELETE /activity/{id}` or `UPDATE /activity/{id}` by a worker or employer.

## 3. Deployment Status
- `firestore.rules` passed `npx eslint firestore.rules` and was deployed to Firebase project `gen-lang-client-0852329010` on **2026-12-31**.
- Automated Firestore Emulator execution of the 12 adversarial payloads above remains **Pending**.
