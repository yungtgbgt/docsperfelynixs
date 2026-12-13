# Security Specification — perfelyniX's by ynlinix's

## Data Invariants
1. **Default Deny**: All unspecified Firestore paths return `PERMISSION_DENIED`.
2. **Verified Identity**: Every authenticated read/write requires `request.auth != null && request.auth.token.email_verified == true`.
3. **Strict Owner & PII Isolation**: `/users/{userId}` holds email PII and cannot be listed globally or read by any UID other than `userId`.
4. **Master Gate Relational Sync**: Every subcollection document under `/users/{userId}/...` requires the parent `/users/{userId}` document to exist (`exists` or `existsAfter` during atomic seed batches). Sessions and routines require `agentId` to exist under `/users/{userId}/agents/{agentId}`. Messages require their parent session to exist and belong to `request.auth.uid`.
5. **Immutable Audit Fields & Server Time**: `uid`, `ownerId`, `sessionId`, and `createdAt` are immutable after creation. Every `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
6. **Immutable Messages**: Chat messages cannot be updated once created (`allow update: if false`).
7. **Strict Keys & Action-Based Updates**: Every create validates exact keys via `hasAll` + `hasOnly`. Every update starts with `isValid[Entity](incoming())` and partitions mutations via `affectedKeys().hasOnly(...)`.
8. **Path ID & Volumetric Bounds**: All single-document operations validate `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). Every string enforces `.size()` limits matching `firebase-blueprint.json` verbatim.

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated read** of `/users/alice` (`request.auth == null`).
2. **Unverified email write** to `/users/alice/agents/ops` (`email_verified == false`).
3. **Cross-tenant PII read** of `/users/bob` while signed in as `alice`.
4. **Global user collection scraping** via `list` on `/users`.
5. **Owner spoofing on create**: writing `ownerId: "bob"` under `/users/alice/memories/m1`.
6. **Shadow field injection**: adding `"isAdmin": true` or `"credits": 999999` on `/users/alice` create or update.
7. **Orphaned session creation**: referencing a non-existent `agentId: "ghost-agent"`.
8. **Backdated timestamp forgery**: supplying client `createdAt` instead of `request.time`.
9. **Immutable field mutation**: modifying `ownerId`, `createdAt`, or `uid` on update.
10. **Message history tampering**: issuing `update` on `/users/alice/sessions/s1/messages/msg1`.
11. **Path ID poisoning**: targeting a 200-char or symbol-injected doc ID `../evil$id`.
12. **Oversized payload / Denial of Wallet**: submitting a `content` string exceeding `16000` chars or `systemPrompt` exceeding `2000` chars.
