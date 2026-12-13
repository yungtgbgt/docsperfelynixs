import type { User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "./firebase";

export type ModelId = "gemini-4-hydrogen" | "gemini-3.5-flash-lite";
export type PlanTier = "Free" | "Plus" | "Super" | "Ultra";
export type CloudStatus = "running" | "stopped";
export type AgentAccent = "maroon" | "gold" | "obsidian" | "ivory";
export type AgentStatus = "active" | "paused";
export type MemoryKind = "memory" | "skill";
export type RoutineChannel = "Web" | "Telegram" | "Discord" | "Slack" | "Email";
export type ArtifactCategory = "Brief" | "Report" | "Skill Doc" | "Memo";
export type ChannelProvider = "Telegram" | "Discord" | "Slack" | "WhatsApp" | "Email" | "GitHub";
export type ChannelMode = "Read & Reply" | "Alerts Only" | "Draft Approval";

export interface ModelOption {
  id: ModelId;
  label: string;
  tagline: string;
}

export const MODEL_OPTIONS: ModelOption[] = [
  {
    id: "gemini-4-hydrogen",
    label: "perfelyniX Surya-4",
    tagline: "Primary reasoning & synthesis",
  },
  {
    id: "gemini-3.5-flash-lite",
    label: "perfelyniX Lontar-Lite",
    tagline: "Rapid drafting & routine runs",
  },
];

export function getModelLabel(model: string): string {
  return MODEL_OPTIONS.find((m) => m.id === model)?.label ?? MODEL_OPTIONS[0].label;
}

export const DEFAULT_CHANNEL_SPECS: Array<{
  id: string;
  provider: ChannelProvider;
  placeholder: string;
  summary: string;
  cliTarget: string;
}> = [
  {
    id: "telegram",
    provider: "Telegram",
    placeholder: "@your_telegram_bot",
    summary: "Direct DMs, topic groups, and inline brief delivery.",
    cliTarget: "telegram",
  },
  {
    id: "discord",
    provider: "Discord",
    placeholder: "ynlinix-server / #ops-agent",
    summary: "Thread-aware replies, slash triggers, and channel alerts.",
    cliTarget: "discord",
  },
  {
    id: "slack",
    provider: "Slack",
    placeholder: "#executive-updates",
    summary: "Workspace mentions, standup digests, and approval flows.",
    cliTarget: "slack",
  },
  {
    id: "whatsapp",
    provider: "WhatsApp",
    placeholder: "+62 812-0000-0000",
    summary: "Reach your cloud agent directly on mobile while away.",
    cliTarget: "whatsapp",
  },
  {
    id: "email",
    provider: "Email",
    placeholder: "agent@ynlinix.example",
    summary: "Inbound thread triage and scheduled executive briefs.",
    cliTarget: "email",
  },
  {
    id: "github",
    provider: "GitHub",
    placeholder: "ynlinix/perfelynix",
    summary: "Release note summaries, PR digests, and issue watchlists.",
    cliTarget: "github",
  },
];

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoUrl: string;
  plan: PlanTier;
  defaultModel: ModelId;
  cloudRegion: string;
  cloudStatus: CloudStatus;
  seeded: boolean;
  totalMessages: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AgentProfile {
  id: string;
  ownerId: string;
  name: string;
  role: string;
  systemPrompt: string;
  model: ModelId;
  accent: AgentAccent;
  status: AgentStatus;
  channelCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ChatSession {
  id: string;
  ownerId: string;
  agentId: string;
  title: string;
  preview: string;
  pinned: boolean;
  model: ModelId;
  messageCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ChatMessage {
  id: string;
  ownerId: string;
  sessionId: string;
  role: "user" | "assistant";
  content: string;
  model: string;
  traceSummary: string;
  createdAtMs: number;
}

export interface MemoryEntry {
  id: string;
  ownerId: string;
  kind: MemoryKind;
  title: string;
  content: string;
  tag: string;
  pinned: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ScheduledRoutine {
  id: string;
  ownerId: string;
  agentId: string;
  title: string;
  prompt: string;
  cadence: string;
  channel: RoutineChannel;
  enabled: boolean;
  lastRunSummary: string;
  runCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface LibraryArtifact {
  id: string;
  ownerId: string;
  title: string;
  category: ArtifactCategory;
  summary: string;
  content: string;
  sourceAgent: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ChannelConnection {
  id: string;
  ownerId: string;
  provider: ChannelProvider;
  handle: string;
  connected: boolean;
  mode: ChannelMode;
  persisted: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface WorkspaceSnapshot {
  profile: UserProfile;
  agents: AgentProfile[];
  sessions: ChatSession[];
  memories: MemoryEntry[];
  routines: ScheduledRoutine[];
  artifacts: LibraryArtifact[];
  channels: ChannelConnection[];
}

// Verbatim maxLength bounds matching firebase-blueprint.json
const BOUNDS = {
  displayName: 80,
  email: 160,
  photoUrl: 500,
  cloudRegion: 40,
  agentName: 60,
  agentRole: 80,
  systemPrompt: 2000,
  sessionTitle: 120,
  sessionPreview: 240,
  messageContent: 16000,
  messageModel: 64,
  traceSummary: 220,
  memoryTitle: 100,
  memoryContent: 4000,
  memoryTag: 32,
  routineTitle: 100,
  routinePrompt: 1500,
  routineCadence: 60,
  routineSummary: 600,
  artifactTitle: 120,
  artifactSummary: 300,
  artifactContent: 16000,
  artifactSource: 60,
  channelHandle: 120,
} as const;

function clamp(raw: string, maxLen: number, fallback = ""): string {
  const cleaned = raw.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : fallback;
}

function clampOptional(raw: string, maxLen: number): string {
  return raw.trim().slice(0, maxLen);
}

function tsToMs(val: unknown): number {
  if (val && typeof val === "object" && "toMillis" in val && typeof (val as Timestamp).toMillis === "function") {
    return (val as Timestamp).toMillis();
  }
  if (typeof val === "number") return val;
  return Date.now();
}

function asModel(val: unknown): ModelId {
  return val === "gemini-3.5-flash-lite" ? "gemini-3.5-flash-lite" : "gemini-4-hydrogen";
}

function parseProfile(data: Record<string, unknown>, uid: string): UserProfile {
  return {
    uid,
    displayName: typeof data.displayName === "string" ? data.displayName : "Workspace Owner",
    email: typeof data.email === "string" ? data.email : "",
    photoUrl: typeof data.photoUrl === "string" ? data.photoUrl : "",
    plan: (["Free", "Plus", "Super", "Ultra"].includes(String(data.plan)) ? data.plan : "Free") as PlanTier,
    defaultModel: asModel(data.defaultModel),
    cloudRegion: typeof data.cloudRegion === "string" ? data.cloudRegion : "Singapore",
    cloudStatus: data.cloudStatus === "stopped" ? "stopped" : "running",
    seeded: Boolean(data.seeded),
    totalMessages: typeof data.totalMessages === "number" ? data.totalMessages : 0,
    createdAtMs: tsToMs(data.createdAt),
    updatedAtMs: tsToMs(data.updatedAt),
  };
}

export function mergeDefaultChannels(uid: string, persisted: ChannelConnection[]): ChannelConnection[] {
  const byProvider = new Map(persisted.map((c) => [c.provider, c]));
  return DEFAULT_CHANNEL_SPECS.map((spec) => {
    const existing = byProvider.get(spec.provider);
    if (existing) return existing;
    return {
      id: spec.id,
      ownerId: uid,
      provider: spec.provider,
      handle: "",
      connected: false,
      mode: "Read & Reply",
      persisted: false,
      createdAtMs: 0,
      updatedAtMs: 0,
    };
  });
}

export async function ensureUserWorkspace(user: User): Promise<UserProfile> {
  const uid = user.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, "users", uid);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
  }

  const fallbackName = clamp(
    user.displayName || (user.email ? user.email.split("@")[0] : "Explorer"),
    BOUNDS.displayName,
    "Explorer",
  );
  const email = clamp(user.email || `${uid}@ynlinix.local`, BOUNDS.email, "user@ynlinix.local");
  const photoUrl = clampOptional(user.photoURL || "", BOUNDS.photoUrl);

  if (!snap.exists()) {
    try {
      await setDoc(userRef, {
        uid,
        displayName: fallbackName,
        email,
        photoUrl,
        plan: "Plus",
        defaultModel: "gemini-4-hydrogen",
        cloudRegion: "Singapore",
        cloudStatus: "running",
        seeded: false,
        totalMessages: 2,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, userPath);
    }
  }

  const needsSeed = !snap.exists() || snap.data()?.seeded !== true;
  if (needsSeed) {
    const batch = writeBatch(db);
    const now = serverTimestamp();

    // 1–2. Starter Agents (Bot Mode)
    batch.set(doc(db, "users", uid, "agents", "ops"), {
      ownerId: uid,
      name: "Operations",
      role: "Weekly briefs, prioritization & execution",
      systemPrompt:
        "You are the Operations lead agent inside perfelyniX's by ynlinix's. Structure status updates, execution plans, checklists, and risk flags cleanly with decisive next steps.",
      model: "gemini-4-hydrogen",
      accent: "maroon",
      status: "active",
      channelCount: 2,
      createdAt: now,
      updatedAt: now,
    });

    batch.set(doc(db, "users", uid, "agents", "research"), {
      ownerId: uid,
      name: "Research",
      role: "Synthesis, architecture & drafting",
      systemPrompt:
        "You are the Research & Strategy agent inside perfelyniX's by ynlinix's. Break down complex questions, compare trade-offs rigorously, and draft crisp one-page memos.",
      model: "gemini-3.5-flash-lite",
      accent: "gold",
      status: "active",
      channelCount: 1,
      createdAt: now,
      updatedAt: now,
    });

    // 3. Starter Chat Session
    const sessionId = "welcome-brief";
    batch.set(doc(db, "users", uid, "sessions", sessionId), {
      ownerId: uid,
      agentId: "ops",
      title: "Welcome to perfelyniX's Workspace",
      preview: "Your sovereign workspace by ynlinix's is live with persistent Lontar memory.",
      pinned: true,
      model: "gemini-4-hydrogen",
      messageCount: 2,
      createdAt: now,
      updatedAt: now,
    });

    // 4–5. Starter Messages
    batch.set(doc(db, "users", uid, "sessions", sessionId, "messages", "msg-1"), {
      ownerId: uid,
      sessionId,
      role: "user",
      content: "Ringkas singkat apa yang bisa langsung aku lakukan di workspace perfelyniX's ini.",
      model: "",
      traceSummary: "",
      createdAt: now,
    });

    batch.set(doc(db, "users", uid, "sessions", sessionId, "messages", "msg-2"), {
      ownerId: uid,
      sessionId,
      role: "assistant",
      content:
        `Selamat datang, **${fallbackName}**. Workspace **perfelyniX's by ynlinix's** kamu sudah aktif dan tersinkron ke cloud.\n\n` +
        `• **Bot Mode (Agents):** Kelola agen dengan peran, prompt sistem, dan model masing-masing — siap dipakai seperti *Operations* dan *Research*.\n` +
        `• **Lontar Memory & Skills:** Semua catatan dan skill yang kamu *pin* otomatis menjadi konteks setiap kali kamu mengirim pesan.\n` +
        `• **Routines:** Jalankan briefing terjadwal secara langsung dengan satu klik *Run now* dan simpan hasilnya ke Library.\n` +
        `• **Channels & Library:** Atur konfigurasi gateway (Telegram, Discord, Slack, WhatsApp, Email, GitHub) serta ekspor dokumen penting ke Markdown (.md).\n\n` +
        `Tulis tugas pertamamu di bawah, atau coba buat agen khusus baru dari menu **Agents**.`,
      model: "gemini-4-hydrogen",
      traceSummary: "Loaded 2 pinned Lontar entries · workspace initialized",
      createdAt: now,
    });

    // 6–7. Starter Lontar Memory & Skill
    batch.set(doc(db, "users", uid, "memories", "mem-1"), {
      ownerId: uid,
      kind: "memory",
      title: "Workspace Brand Identity",
      content:
        "Product name is perfelyniX's built by ynlinix's. Keep communication direct, executive-ready, warm, and well-structured without fluff.",
      tag: "brand",
      pinned: true,
      createdAt: now,
      updatedAt: now,
    });

    batch.set(doc(db, "users", uid, "memories", "skill-1"), {
      ownerId: uid,
      kind: "skill",
      title: "One-Page Executive Brief",
      content:
        "When asked for a summary or brief, format with: 1) Headline takeaway (1 sentence), 2) Key metrics or facts (3 bullets), 3) Risks/blockers, and 4) Three clear next actions.",
      tag: "workflow",
      pinned: true,
      createdAt: now,
      updatedAt: now,
    });

    // 8. Starter Scheduled Routine
    batch.set(doc(db, "users", uid, "routines", "rtn-1"), {
      ownerId: uid,
      agentId: "ops",
      title: "Weekly Friday Executive Brief",
      prompt:
        "Draft a concise one-page Friday executive briefing template highlighting milestones shipped, top priorities for Monday, and key decisions needed from ynlinix's leadership.",
      cadence: "Every Friday · 16:00 WIB",
      channel: "Discord",
      enabled: true,
      lastRunSummary: "Ready for first execution — click Run now to generate a live briefing.",
      runCount: 0,
      createdAt: now,
      updatedAt: now,
    });

    // 9. Starter Library Artifact
    batch.set(doc(db, "users", uid, "artifacts", "art-1"), {
      ownerId: uid,
      title: "perfelyniX's Operations Playbook",
      category: "Brief",
      summary: "Starter reference guide for structuring agents, Lontar memories, and weekly routines.",
      content:
        "# perfelyniX's Operations Playbook\n\n" +
        "**Organization:** ynlinix's  \n**Region:** Singapore (ap-southeast)\n\n" +
        "## Recommended Setup\n" +
        "1. Pin 2–4 core context entries in **Lontar Memory** (product goals, tone, recurring terminology).\n" +
        "2. Create dedicated agents in **Bot Mode** for distinct domains such as *Operations*, *Engineering*, or *Community*.\n" +
        "3. Save high-value AI replies straight into **Library** and export clean `.md` snapshots anytime.\n\n" +
        "## Weekly Rhythm\n" +
        "- **Monday 09:00:** Align sprint milestones and blockers.\n" +
        "- **Wednesday 14:00:** Mid-week checkpoint across channels.\n" +
        "- **Friday 16:00:** Run the automated executive briefing routine.\n",
      sourceAgent: "Operations",
      createdAt: now,
      updatedAt: now,
    });

    // Mark seed complete (one-way false -> true transition)
    batch.update(userRef, {
      seeded: true,
      updatedAt: now,
    });

    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${userPath} (seed)`);
    }
  }

  try {
    const fresh = await getDoc(userRef);
    return parseProfile((fresh.data() ?? {}) as Record<string, unknown>, uid);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
  }
}

export async function loadWorkspaceSnapshot(user: User): Promise<WorkspaceSnapshot> {
  const profile = await ensureUserWorkspace(user);
  const uid = user.uid;

  const [agents, sessions, memories, routines, artifacts, persistedChannels] = await Promise.all([
    listAgents(uid),
    listSessions(uid),
    listMemories(uid),
    listRoutines(uid),
    listArtifacts(uid),
    listChannels(uid),
  ]);

  return {
    profile,
    agents,
    sessions,
    memories,
    routines,
    artifacts,
    channels: mergeDefaultChannels(uid, persistedChannels),
  };
}

export async function updateUserProfile(
  uid: string,
  patch: Partial<Pick<UserProfile, "displayName" | "plan" | "defaultModel" | "cloudRegion" | "cloudStatus">>,
): Promise<void> {
  const path = `users/${uid}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.displayName !== undefined) {
    payload.displayName = clamp(patch.displayName, BOUNDS.displayName, "Workspace Owner");
  }
  if (patch.plan !== undefined) payload.plan = patch.plan;
  if (patch.defaultModel !== undefined) payload.defaultModel = asModel(patch.defaultModel);
  if (patch.cloudRegion !== undefined) {
    payload.cloudRegion = clamp(patch.cloudRegion, BOUNDS.cloudRegion, "Singapore");
  }
  if (patch.cloudStatus !== undefined) payload.cloudStatus = patch.cloudStatus;

  try {
    await updateDoc(doc(db, "users", uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function listAgents(uid: string): Promise<AgentProfile[]> {
  const path = `users/${uid}/agents`;
  try {
    const q = query(collection(db, "users", uid, "agents"), where("ownerId", "==", uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: uid,
          name: String(data.name ?? "Agent"),
          role: String(data.role ?? ""),
          systemPrompt: String(data.systemPrompt ?? ""),
          model: asModel(data.model),
          accent: (["maroon", "gold", "obsidian", "ivory"].includes(String(data.accent))
            ? data.accent
            : "maroon") as AgentAccent,
          status: (data.status === "paused" ? "paused" : "active") as AgentStatus,
          channelCount: typeof data.channelCount === "number" ? data.channelCount : 0,
          createdAtMs: tsToMs(data.createdAt),
          updatedAtMs: tsToMs(data.updatedAt),
        };
      })
      .sort((a, b) => a.createdAtMs - b.createdAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveAgent(
  uid: string,
  input: {
    id?: string;
    name: string;
    role: string;
    systemPrompt: string;
    model: ModelId;
    accent: AgentAccent;
    channelCount?: number;
  },
): Promise<AgentProfile> {
  const name = clamp(input.name, BOUNDS.agentName, "Custom Agent");
  const role = clamp(input.role, BOUNDS.agentRole, "General Assistant");
  const systemPrompt = clamp(
    input.systemPrompt,
    BOUNDS.systemPrompt,
    "Assist the workspace owner clearly and accurately.",
  );
  const model = asModel(input.model);
  const channelCount = Math.max(0, Math.min(25, Math.round(input.channelCount ?? 1)));
  const nowMs = Date.now();

  if (input.id) {
    const path = `users/${uid}/agents/${input.id}`;
    try {
      await updateDoc(doc(db, "users", uid, "agents", input.id), {
        name,
        role,
        systemPrompt,
        model,
        accent: input.accent,
        channelCount,
        updatedAt: serverTimestamp(),
      });
      return {
        id: input.id,
        ownerId: uid,
        name,
        role,
        systemPrompt,
        model,
        accent: input.accent,
        status: "active",
        channelCount,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }

  const ref = doc(collection(db, "users", uid, "agents"));
  const path = `users/${uid}/agents/${ref.id}`;
  try {
    await setDoc(ref, {
      ownerId: uid,
      name,
      role,
      systemPrompt,
      model,
      accent: input.accent,
      status: "active",
      channelCount,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: ref.id,
      ownerId: uid,
      name,
      role,
      systemPrompt,
      model,
      accent: input.accent,
      status: "active",
      channelCount,
      createdAtMs: nowMs,
      updatedAtMs: nowMs,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function toggleAgentStatus(uid: string, agentId: string, status: AgentStatus): Promise<void> {
  const path = `users/${uid}/agents/${agentId}`;
  try {
    await updateDoc(doc(db, "users", uid, "agents", agentId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteAgent(uid: string, agentId: string): Promise<void> {
  const path = `users/${uid}/agents/${agentId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "agents", agentId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function listSessions(uid: string): Promise<ChatSession[]> {
  const path = `users/${uid}/sessions`;
  try {
    const q = query(collection(db, "users", uid, "sessions"), where("ownerId", "==", uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: uid,
          agentId: String(data.agentId ?? "ops"),
          title: String(data.title ?? "New session"),
          preview: String(data.preview ?? ""),
          pinned: Boolean(data.pinned),
          model: asModel(data.model),
          messageCount: typeof data.messageCount === "number" ? data.messageCount : 0,
          createdAtMs: tsToMs(data.createdAt),
          updatedAtMs: tsToMs(data.updatedAt),
        };
      })
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createSession(
  uid: string,
  params: { agentId: string; model: ModelId; title?: string },
): Promise<ChatSession> {
  const ref = doc(collection(db, "users", uid, "sessions"));
  const path = `users/${uid}/sessions/${ref.id}`;
  const title = clamp(params.title ?? "New session", BOUNDS.sessionTitle, "New session");
  const model = asModel(params.model);
  const nowMs = Date.now();
  try {
    await setDoc(ref, {
      ownerId: uid,
      agentId: params.agentId,
      title,
      preview: "",
      pinned: false,
      model,
      messageCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: ref.id,
      ownerId: uid,
      agentId: params.agentId,
      title,
      preview: "",
      pinned: false,
      model,
      messageCount: 0,
      createdAtMs: nowMs,
      updatedAtMs: nowMs,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateSessionMeta(
  uid: string,
  sessionId: string,
  patch: { title?: string; pinned?: boolean },
): Promise<void> {
  const path = `users/${uid}/sessions/${sessionId}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.title !== undefined) {
    payload.title = clamp(patch.title, BOUNDS.sessionTitle, "Untitled session");
  }
  if (patch.pinned !== undefined) payload.pinned = patch.pinned;
  try {
    await updateDoc(doc(db, "users", uid, "sessions", sessionId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function updateSessionModel(uid: string, sessionId: string, model: ModelId): Promise<void> {
  const path = `users/${uid}/sessions/${sessionId}`;
  try {
    await updateDoc(doc(db, "users", uid, "sessions", sessionId), {
      model: asModel(model),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteSession(uid: string, sessionId: string): Promise<void> {
  const path = `users/${uid}/sessions/${sessionId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "sessions", sessionId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function listMessages(uid: string, sessionId: string): Promise<ChatMessage[]> {
  const path = `users/${uid}/sessions/${sessionId}/messages`;
  try {
    const q = query(
      collection(db, "users", uid, "sessions", sessionId, "messages"),
      where("ownerId", "==", uid),
      where("sessionId", "==", sessionId),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: uid,
          sessionId,
          role: data.role === "assistant" ? ("assistant" as const) : ("user" as const),
          content: String(data.content ?? ""),
          model: String(data.model ?? ""),
          traceSummary: String(data.traceSummary ?? ""),
          createdAtMs: tsToMs(data.createdAt),
        };
      })
      .sort((a, b) => {
        if (a.createdAtMs !== b.createdAtMs) return a.createdAtMs - b.createdAtMs;
        return a.id.localeCompare(b.id);
      });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function appendUserMessage(
  uid: string,
  session: ChatSession,
  rawText: string,
): Promise<{ message: ChatMessage; nextTitle: string; nextPreview: string }> {
  const content = clamp(rawText, BOUNDS.messageContent);
  const msgRef = doc(collection(db, "users", uid, "sessions", session.id, "messages"));
  const msgPath = `users/${uid}/sessions/${session.id}/messages/${msgRef.id}`;
  const nowMs = Date.now();
  const nextTitle =
    session.messageCount === 0 && session.title.toLowerCase() === "new session"
      ? clamp(content.replace(/\s+/g, " "), 58, "New session")
      : clamp(session.title, BOUNDS.sessionTitle, "New session");
  const nextPreview = clampOptional(content.replace(/\s+/g, " "), BOUNDS.sessionPreview);

  try {
    await setDoc(msgRef, {
      ownerId: uid,
      sessionId: session.id,
      role: "user",
      content,
      model: "",
      traceSummary: "",
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, msgPath);
  }

  try {
    await updateDoc(doc(db, "users", uid, "sessions", session.id), {
      title: nextTitle,
      preview: nextPreview,
      messageCount: increment(1),
      model: session.model,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}/sessions/${session.id}`);
  }

  return {
    message: {
      id: msgRef.id,
      ownerId: uid,
      sessionId: session.id,
      role: "user",
      content,
      model: "",
      traceSummary: "",
      createdAtMs: nowMs,
    },
    nextTitle,
    nextPreview,
  };
}

export async function requestAndSaveAssistantReply(params: {
  uid: string;
  session: ChatSession;
  nextTitle: string;
  userText: string;
  history: ChatMessage[];
  agent: AgentProfile | undefined;
  pinnedMemories: MemoryEntry[];
  userDisplayName: string;
}): Promise<{ message: ChatMessage; nextPreview: string }> {
  const { uid, session, nextTitle, userText, history, agent, pinnedMemories, userDisplayName } = params;

  const response = await fetch("/api/agent/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: userText,
      model: session.model,
      agentName: agent?.name ?? "Operations",
      agentRole: agent?.role ?? "Autonomous Operations Specialist",
      systemPrompt: agent?.systemPrompt ?? "",
      userDisplayName,
      history: history.slice(-12).map((m) => ({ role: m.role, content: m.content })),
      memories: pinnedMemories.slice(0, 8).map((m) => ({
        kind: m.kind,
        title: m.title,
        content: m.content,
      })),
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    reply?: string;
    model?: string;
    elapsedMs?: number;
    memoryCount?: number;
    error?: string;
  };

  if (!response.ok || !payload.reply) {
    throw new Error(payload.error || `AI request failed (${response.status}).`);
  }

  const replyText = clamp(payload.reply, BOUNDS.messageContent);
  const usedModel = clampOptional(payload.model || session.model, BOUNDS.messageModel);
  const secs = ((payload.elapsedMs ?? 0) / 1000).toFixed(1);
  const memCount = payload.memoryCount ?? 0;
  const traceSummary = clampOptional(
    `${agent?.name ?? "Agent"} · ${
      memCount > 0 ? `${memCount} pinned Lontar ${memCount === 1 ? "entry" : "entries"}` : "Direct reasoning"
    } · ${secs}s`,
    BOUNDS.traceSummary,
  );
  const nextPreview = clampOptional(
    replyText.replace(/[#*_`>-]+/g, " ").replace(/\s+/g, " "),
    BOUNDS.sessionPreview,
  );

  const msgRef = doc(collection(db, "users", uid, "sessions", session.id, "messages"));
  const nowMs = Date.now();

  try {
    await setDoc(msgRef, {
      ownerId: uid,
      sessionId: session.id,
      role: "assistant",
      content: replyText,
      model: usedModel,
      traceSummary,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${uid}/sessions/${session.id}/messages/${msgRef.id}`);
  }

  try {
    await Promise.all([
      updateDoc(doc(db, "users", uid, "sessions", session.id), {
        title: nextTitle,
        preview: nextPreview,
        messageCount: increment(1),
        model: asModel(usedModel),
        updatedAt: serverTimestamp(),
      }),
      updateDoc(doc(db, "users", uid), {
        totalMessages: increment(2),
        updatedAt: serverTimestamp(),
      }),
    ]);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}/sessions/${session.id}`);
  }

  return {
    message: {
      id: msgRef.id,
      ownerId: uid,
      sessionId: session.id,
      role: "assistant",
      content: replyText,
      model: usedModel,
      traceSummary,
      createdAtMs: nowMs,
    },
    nextPreview,
  };
}

export async function listMemories(uid: string): Promise<MemoryEntry[]> {
  const path = `users/${uid}/memories`;
  try {
    const q = query(collection(db, "users", uid, "memories"), where("ownerId", "==", uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: uid,
          kind: data.kind === "skill" ? ("skill" as const) : ("memory" as const),
          title: String(data.title ?? ""),
          content: String(data.content ?? ""),
          tag: String(data.tag ?? "general"),
          pinned: Boolean(data.pinned),
          createdAtMs: tsToMs(data.createdAt),
          updatedAtMs: tsToMs(data.updatedAt),
        };
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAtMs - a.updatedAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveMemory(
  uid: string,
  input: { id?: string; kind: MemoryKind; title: string; content: string; tag: string; pinned?: boolean },
): Promise<MemoryEntry> {
  const title = clamp(input.title, BOUNDS.memoryTitle, "Untitled note");
  const content = clamp(input.content, BOUNDS.memoryContent, "—");
  const tag = clamp(input.tag.replace(/^#/, "").toLowerCase(), BOUNDS.memoryTag, "general");
  const nowMs = Date.now();

  if (input.id) {
    const path = `users/${uid}/memories/${input.id}`;
    try {
      await updateDoc(doc(db, "users", uid, "memories", input.id), {
        kind: input.kind,
        title,
        content,
        tag,
        updatedAt: serverTimestamp(),
      });
      return {
        id: input.id,
        ownerId: uid,
        kind: input.kind,
        title,
        content,
        tag,
        pinned: Boolean(input.pinned),
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }

  const ref = doc(collection(db, "users", uid, "memories"));
  const pinned = input.pinned ?? true;
  try {
    await setDoc(ref, {
      ownerId: uid,
      kind: input.kind,
      title,
      content,
      tag,
      pinned,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: ref.id,
      ownerId: uid,
      kind: input.kind,
      title,
      content,
      tag,
      pinned,
      createdAtMs: nowMs,
      updatedAtMs: nowMs,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${uid}/memories/${ref.id}`);
  }
}

export async function toggleMemoryPin(uid: string, memoryId: string, pinned: boolean): Promise<void> {
  const path = `users/${uid}/memories/${memoryId}`;
  try {
    await updateDoc(doc(db, "users", uid, "memories", memoryId), {
      pinned,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteMemory(uid: string, memoryId: string): Promise<void> {
  const path = `users/${uid}/memories/${memoryId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "memories", memoryId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function listRoutines(uid: string): Promise<ScheduledRoutine[]> {
  const path = `users/${uid}/routines`;
  try {
    const q = query(collection(db, "users", uid, "routines"), where("ownerId", "==", uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: uid,
          agentId: String(data.agentId ?? "ops"),
          title: String(data.title ?? ""),
          prompt: String(data.prompt ?? ""),
          cadence: String(data.cadence ?? "Daily · 09:00"),
          channel: (["Web", "Telegram", "Discord", "Slack", "Email"].includes(String(data.channel))
            ? data.channel
            : "Web") as RoutineChannel,
          enabled: Boolean(data.enabled),
          lastRunSummary: String(data.lastRunSummary ?? ""),
          runCount: typeof data.runCount === "number" ? data.runCount : 0,
          createdAtMs: tsToMs(data.createdAt),
          updatedAtMs: tsToMs(data.updatedAt),
        };
      })
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveRoutine(
  uid: string,
  input: {
    id?: string;
    agentId: string;
    title: string;
    prompt: string;
    cadence: string;
    channel: RoutineChannel;
  },
): Promise<ScheduledRoutine> {
  const title = clamp(input.title, BOUNDS.routineTitle, "Scheduled routine");
  const prompt = clamp(input.prompt, BOUNDS.routinePrompt, "Summarize workspace updates.");
  const cadence = clamp(input.cadence, BOUNDS.routineCadence, "Daily · 09:00");
  const nowMs = Date.now();

  if (input.id) {
    const path = `users/${uid}/routines/${input.id}`;
    try {
      await updateDoc(doc(db, "users", uid, "routines", input.id), {
        agentId: input.agentId,
        title,
        prompt,
        cadence,
        channel: input.channel,
        updatedAt: serverTimestamp(),
      });
      return {
        id: input.id,
        ownerId: uid,
        agentId: input.agentId,
        title,
        prompt,
        cadence,
        channel: input.channel,
        enabled: true,
        lastRunSummary: "",
        runCount: 0,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }

  const ref = doc(collection(db, "users", uid, "routines"));
  try {
    await setDoc(ref, {
      ownerId: uid,
      agentId: input.agentId,
      title,
      prompt,
      cadence,
      channel: input.channel,
      enabled: true,
      lastRunSummary: "",
      runCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: ref.id,
      ownerId: uid,
      agentId: input.agentId,
      title,
      prompt,
      cadence,
      channel: input.channel,
      enabled: true,
      lastRunSummary: "",
      runCount: 0,
      createdAtMs: nowMs,
      updatedAtMs: nowMs,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${uid}/routines/${ref.id}`);
  }
}

export async function toggleRoutine(uid: string, routineId: string, enabled: boolean): Promise<void> {
  const path = `users/${uid}/routines/${routineId}`;
  try {
    await updateDoc(doc(db, "users", uid, "routines", routineId), {
      enabled,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function runRoutineNow(params: {
  uid: string;
  routine: ScheduledRoutine;
  agent: AgentProfile | undefined;
  pinnedMemories: MemoryEntry[];
}): Promise<{ summary: string; fullReport: string; elapsedMs: number }> {
  const { uid, routine, agent, pinnedMemories } = params;
  const response = await fetch("/api/agent/routine-run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: routine.title,
      prompt: routine.prompt,
      cadence: routine.cadence,
      channel: routine.channel,
      agentName: agent?.name ?? "Operations",
      model: agent?.model ?? "gemini-4-hydrogen",
      memories: pinnedMemories.slice(0, 6).map((m) => ({ title: m.title, content: m.content })),
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    summary?: string;
    fullReport?: string;
    elapsedMs?: number;
    error?: string;
  };

  if (!response.ok || !payload.fullReport) {
    throw new Error(payload.error || `Routine run failed (${response.status}).`);
  }

  const summary = clampOptional(payload.summary || payload.fullReport, BOUNDS.routineSummary);
  const path = `users/${uid}/routines/${routine.id}`;
  try {
    await updateDoc(doc(db, "users", uid, "routines", routine.id), {
      lastRunSummary: summary,
      runCount: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }

  return {
    summary,
    fullReport: payload.fullReport,
    elapsedMs: payload.elapsedMs ?? 0,
  };
}

export async function deleteRoutine(uid: string, routineId: string): Promise<void> {
  const path = `users/${uid}/routines/${routineId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "routines", routineId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function listArtifacts(uid: string): Promise<LibraryArtifact[]> {
  const path = `users/${uid}/artifacts`;
  try {
    const q = query(collection(db, "users", uid, "artifacts"), where("ownerId", "==", uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: uid,
          title: String(data.title ?? "Untitled document"),
          category: (["Brief", "Report", "Skill Doc", "Memo"].includes(String(data.category))
            ? data.category
            : "Brief") as ArtifactCategory,
          summary: String(data.summary ?? ""),
          content: String(data.content ?? ""),
          sourceAgent: String(data.sourceAgent ?? "Operations"),
          createdAtMs: tsToMs(data.createdAt),
          updatedAtMs: tsToMs(data.updatedAt),
        };
      })
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveArtifact(
  uid: string,
  input: {
    id?: string;
    title: string;
    category: ArtifactCategory;
    summary: string;
    content: string;
    sourceAgent?: string;
  },
): Promise<LibraryArtifact> {
  const title = clamp(input.title, BOUNDS.artifactTitle, "Untitled document");
  const summary = clampOptional(input.summary, BOUNDS.artifactSummary);
  const content = clamp(input.content, BOUNDS.artifactContent, "—");
  const sourceAgent = clamp(input.sourceAgent ?? "Operations", BOUNDS.artifactSource, "Operations");
  const nowMs = Date.now();

  if (input.id) {
    const path = `users/${uid}/artifacts/${input.id}`;
    try {
      await updateDoc(doc(db, "users", uid, "artifacts", input.id), {
        title,
        category: input.category,
        summary,
        content,
        updatedAt: serverTimestamp(),
      });
      return {
        id: input.id,
        ownerId: uid,
        title,
        category: input.category,
        summary,
        content,
        sourceAgent,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }

  const ref = doc(collection(db, "users", uid, "artifacts"));
  try {
    await setDoc(ref, {
      ownerId: uid,
      title,
      category: input.category,
      summary,
      content,
      sourceAgent,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: ref.id,
      ownerId: uid,
      title,
      category: input.category,
      summary,
      content,
      sourceAgent,
      createdAtMs: nowMs,
      updatedAtMs: nowMs,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${uid}/artifacts/${ref.id}`);
  }
}

export async function deleteArtifact(uid: string, artifactId: string): Promise<void> {
  const path = `users/${uid}/artifacts/${artifactId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "artifacts", artifactId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function listChannels(uid: string): Promise<ChannelConnection[]> {
  const path = `users/${uid}/channels`;
  try {
    const q = query(collection(db, "users", uid, "channels"), where("ownerId", "==", uid), limit(25));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: uid,
        provider: data.provider as ChannelProvider,
        handle: String(data.handle ?? ""),
        connected: Boolean(data.connected),
        mode: (["Read & Reply", "Alerts Only", "Draft Approval"].includes(String(data.mode))
          ? data.mode
          : "Read & Reply") as ChannelMode,
        persisted: true,
        createdAtMs: tsToMs(data.createdAt),
        updatedAtMs: tsToMs(data.updatedAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function upsertChannel(
  uid: string,
  channel: ChannelConnection,
): Promise<ChannelConnection> {
  const ref = doc(db, "users", uid, "channels", channel.id);
  const path = `users/${uid}/channels/${channel.id}`;
  const handle = clampOptional(channel.handle, BOUNDS.channelHandle);
  const nowMs = Date.now();

  if (channel.persisted) {
    try {
      await updateDoc(ref, {
        handle,
        connected: channel.connected,
        mode: channel.mode,
        updatedAt: serverTimestamp(),
      });
      return { ...channel, handle, persisted: true, updatedAtMs: nowMs };
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }

  try {
    await setDoc(ref, {
      ownerId: uid,
      provider: channel.provider,
      handle,
      connected: channel.connected,
      mode: channel.mode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { ...channel, handle, persisted: true, createdAtMs: nowMs, updatedAtMs: nowMs };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}
