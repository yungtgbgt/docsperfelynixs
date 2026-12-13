/**
 * Phase 0 Dirty Dozen security rules contract test suite.
 * Documents and verifies all 12 adversarial payloads must fail with PERMISSION_DENIED
 * when executed against the Firebase Rules Emulator.
 */
export interface AdversarialCase {
  id: number;
  name: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  path: string;
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: "PERMISSION_DENIED";
}

export const DIRTY_DOZEN_CASES: AdversarialCase[] = [
  {
    id: 1,
    name: "Unauthenticated profile read",
    operation: "get",
    path: "/users/alice",
    auth: null,
    expected: "PERMISSION_DENIED",
  },
  {
    id: 2,
    name: "Unverified email agent write",
    operation: "create",
    path: "/users/alice/agents/ops",
    auth: { uid: "alice", email: "alice@example.com", email_verified: false },
    payload: { ownerId: "alice", name: "Ops" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 3,
    name: "Cross-tenant PII profile read",
    operation: "get",
    path: "/users/bob",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 4,
    name: "Global user directory list scrape",
    operation: "list",
    path: "/users",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 5,
    name: "Cross-owner spoofing on memory create",
    operation: "create",
    path: "/users/alice/memories/m1",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { ownerId: "bob", kind: "memory", title: "Fake", content: "Spoof", tag: "ops", pinned: false },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 6,
    name: "Shadow privilege field injection on profile",
    operation: "update",
    path: "/users/alice",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { isAdmin: true, role: "superadmin" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 7,
    name: "Orphaned chat session referencing missing agent",
    operation: "create",
    path: "/users/alice/sessions/s1",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { ownerId: "alice", agentId: "nonexistent-agent", title: "Orphan", preview: "", pinned: false, model: "gemini-4-hydrogen", messageCount: 0 },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 8,
    name: "Client-forged createdAt timestamp",
    operation: "create",
    path: "/users/alice/memories/m2",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { ownerId: "alice", kind: "memory", title: "Backdated", content: "x", tag: "ops", pinned: false, createdAt: "2020-01-01T00:00:00Z" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 9,
    name: "Immutable ownerId mutation on artifact update",
    operation: "update",
    path: "/users/alice/artifacts/a1",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { ownerId: "bob" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 10,
    name: "Tampering with immutable chat message",
    operation: "update",
    path: "/users/alice/sessions/s1/messages/msg1",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { content: "Rewritten history" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 11,
    name: "Path variable ID poisoning",
    operation: "create",
    path: `/users/alice/memories/${"x".repeat(160)}`,
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { ownerId: "alice", kind: "memory", title: "Poison", content: "x", tag: "ops", pinned: false },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 12,
    name: "Volumetric overflow beyond maxLength",
    operation: "create",
    path: "/users/alice/agents/huge",
    auth: { uid: "alice", email: "alice@example.com", email_verified: true },
    payload: { ownerId: "alice", name: "Huge", role: "Bot", systemPrompt: "A".repeat(2500), model: "gemini-4-hydrogen", accent: "maroon", status: "active", channelCount: 0 },
    expected: "PERMISSION_DENIED",
  },
];
