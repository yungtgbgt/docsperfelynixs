import * as React from "react";
import { signOut, type User } from "firebase/auth";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  BookmarkPlus,
  ChevronDown,
  Copy,
  Globe,
  Loader2,
  LogOut,
  Moon,
  MoreHorizontal,
  Pencil,
  Pin,
  Plus,
  Search,
  Sparkles,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { auth } from "../../lib/firebase";
import {
  appendUserMessage,
  createSession,
  deleteAgent,
  deleteArtifact,
  deleteMemory,
  deleteRoutine,
  deleteSession,
  getModelLabel,
  listMessages,
  loadWorkspaceSnapshot,
  MODEL_OPTIONS,
  requestAndSaveAssistantReply,
  runRoutineNow,
  saveAgent,
  saveArtifact,
  saveMemory,
  saveRoutine,
  toggleAgentStatus,
  toggleMemoryPin,
  toggleRoutine,
  updateSessionMeta,
  updateSessionModel,
  updateUserProfile,
  upsertChannel,
  type AgentAccent,
  type AgentProfile,
  type ArtifactCategory,
  type ChannelConnection,
  type ChatMessage,
  type ChatSession,
  type LibraryArtifact,
  type MemoryEntry,
  type MemoryKind,
  type ModelId,
  type RoutineChannel,
  type ScheduledRoutine,
  type UserProfile,
} from "../../lib/workspace-store";
import { useToast } from "../hermes/EditorialToast";
import {
  BotPixelIcon,
  ChatPixelIcon,
  CheckPixelIcon,
  ClockPixelIcon,
  DocsPixelIcon,
  FlippedWingMark,
  MemoryPixelIcon,
  PlugPixelIcon,
  SettingsPixelIcon,
  SuryaEmblemIcon,
} from "../hermes/pixel-icons";
import {
  AgentsView,
  ChannelsView,
  getAgentArt,
  getAgentBannerClass,
  LibraryView,
  MemoryView,
  PortalSettingsView,
  RoutinesView,
  SafeMarkdown,
} from "./WorkspaceSubViews";
import { PortalDashboard } from "./PortalDashboard";
import { WorkspaceLoader } from "./WorkspaceLoader";

export type WorkspaceSurface = "portal" | "studio";
type SectionId = "chats" | "agents" | "memory" | "routines" | "library" | "channels" | "portal";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const RAIL_ITEMS: Array<{
  id: SectionId;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "chats", label: "Chats", Icon: ChatPixelIcon },
  { id: "agents", label: "Agents", Icon: BotPixelIcon },
  { id: "memory", label: "Memory", Icon: MemoryPixelIcon },
  { id: "routines", label: "Routines", Icon: ClockPixelIcon },
  { id: "library", label: "Library", Icon: DocsPixelIcon },
  { id: "channels", label: "Channels", Icon: PlugPixelIcon },
  { id: "portal", label: "Portal", Icon: SettingsPixelIcon },
];

const STARTER_PROMPTS = [
  {
    label: "Weekly executive brief",
    text: "Buatkan struktur ringkasan eksekutif satu halaman untuk progres proyek minggu ini, risiko utama, dan 3 prioritas minggu depan.",
  },
  {
    label: "Design a new skill",
    text: "Help me write a reusable Lontar procedural skill for reviewing pull requests focusing on reliability, security, and speed.",
  },
  {
    label: "Launch checklist",
    text: "Create a crisp pre-launch checklist for rolling out a new web release across cloud, Discord, and GitHub announcements.",
  },
];

function formatShortTime(ms: number): string {
  const diff = Math.max(0, Date.now() - ms);
  const mins = Math.floor(diff / 60000);
  if (mins < 2) return "Now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d`;
  return new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function readableError(err: unknown): string {
  if (!(err instanceof Error)) return "An unexpected error occurred.";
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed.error) return parsed.error;
  } catch {
    // Plain message
  }
  return err.message;
}

export function WorkspaceApp({
  user,
  initialSurface = "portal",
  onNavigate,
}: {
  user: User;
  initialSurface?: WorkspaceSurface;
  onNavigate: (href: string) => void;
}) {
  const { notify } = useToast();

  const [surface, setSurface] = React.useState<WorkspaceSurface>(initialSurface);
  const [section, setSection] = React.useState<SectionId>("chats");

  React.useEffect(() => {
    setSurface(initialSurface);
  }, [initialSurface]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);

  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [agents, setAgents] = React.useState<AgentProfile[]>([]);
  const [sessions, setSessions] = React.useState<ChatSession[]>([]);
  const [memories, setMemories] = React.useState<MemoryEntry[]>([]);
  const [routines, setRoutines] = React.useState<ScheduledRoutine[]>([]);
  const [artifacts, setArtifacts] = React.useState<LibraryArtifact[]>([]);
  const [channels, setChannels] = React.useState<ChannelConnection[]>([]);

  const [activeSessionId, setActiveSessionId] = React.useState<string | null>(null);
  const [messagesBySession, setMessagesBySession] = React.useState<Record<string, ChatMessage[]>>({});
  const [loadingMessages, setLoadingMessages] = React.useState(false);

  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [collapsedAgents, setCollapsedAgents] = React.useState<Record<string, boolean>>({});
  const [pinnedOpen, setPinnedOpen] = React.useState(true);
  const [renamingId, setRenamingId] = React.useState<string | null>(null);
  const [renameDraft, setRenameDraft] = React.useState("");

  const [composer, setComposer] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [expandedTraces, setExpandedTraces] = React.useState<Record<string, boolean>>({});
  const [modelMenuOpen, setModelMenuOpen] = React.useState(false);

  const [runningRoutineId, setRunningRoutineId] = React.useState<string | null>(null);
  const [latestReports, setLatestReports] = React.useState<Record<string, string>>({});

  const [mobileSessionsOpen, setMobileSessionsOpen] = React.useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = React.useState(false);

  const [darkTheme, setDarkTheme] = React.useState<boolean>(() =>
    typeof window !== "undefined" ? window.localStorage.getItem("px-theme") === "dark" : false,
  );

  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const modelMenuRef = React.useRef<HTMLDivElement | null>(null);

  const applyTheme = React.useCallback((dark: boolean) => {
    setDarkTheme(dark);
    if (dark) {
      document.documentElement.setAttribute("data-marketing-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-marketing-theme");
    }
    window.localStorage.setItem("px-theme", dark ? "dark" : "light");
  }, []);

  React.useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (modelMenuRef.current && !modelMenuRef.current.contains(e.target as Node)) {
        setModelMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const bootstrap = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const startedAt = Date.now();
    try {
      const snap = await loadWorkspaceSnapshot(user);
      setProfile(snap.profile);
      setAgents(snap.agents);
      setSessions(snap.sessions);
      setMemories(snap.memories);
      setRoutines(snap.routines);
      setArtifacts(snap.artifacts);
      setChannels(snap.channels);
      const initialSession = snap.sessions.find((s) => s.pinned) ?? snap.sessions[0] ?? null;
      setActiveSessionId(initialSession?.id ?? null);
    } catch (err) {
      setLoadError(readableError(err));
    } finally {
      const remaining = 620 - (Date.now() - startedAt);
      if (remaining > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, remaining));
      }
      setLoading(false);
    }
  }, [user]);

  React.useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  // Load messages once per visited session (cached in component state)
  React.useEffect(() => {
    if (!activeSessionId || loading) return;
    if (messagesBySession[activeSessionId]) return;
    let cancelled = false;
    setLoadingMessages(true);
    void listMessages(user.uid, activeSessionId)
      .then((msgs) => {
        if (!cancelled) {
          setMessagesBySession((prev) => ({ ...prev, [activeSessionId]: msgs }));
        }
      })
      .catch((err) => {
        if (!cancelled) {
          notify({
            tone: "error",
            title: "Could not load conversation",
            description: readableError(err),
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingMessages(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeSessionId, loading, messagesBySession, notify, user.uid]);

  const activeSession = React.useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? null,
    [sessions, activeSessionId],
  );

  const activeAgent = React.useMemo(
    () => agents.find((a) => a.id === activeSession?.agentId) ?? agents[0],
    [agents, activeSession],
  );

  const activeMessages = React.useMemo(
    () => (activeSession ? messagesBySession[activeSession.id] ?? [] : []),
    [activeSession, messagesBySession],
  );

  const pinnedMemories = React.useMemo(() => memories.filter((m) => m.pinned), [memories]);

  const sessionCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of sessions) {
      map[s.agentId] = (map[s.agentId] ?? 0) + 1;
    }
    return map;
  }, [sessions]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [activeMessages.length, sending, activeSession?.id]);

  // Auto-resize composer textarea cleanly
  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [composer]);

  const handleNewSession = React.useCallback(
    async (agentOverride?: AgentProfile) => {
      const targetAgent = agentOverride ?? activeAgent ?? agents[0];
      if (!targetAgent) return;
      try {
        const created = await createSession(user.uid, {
          agentId: targetAgent.id,
          model: targetAgent.model,
          title: "New session",
        });
        setSessions((prev) => [created, ...prev]);
        setMessagesBySession((prev) => ({ ...prev, [created.id]: [] }));
        setActiveSessionId(created.id);
        setSurface("studio");
        setSection("chats");
        setMobileSessionsOpen(false);
        window.setTimeout(() => textareaRef.current?.focus(), 60);
      } catch (err) {
        notify({ tone: "error", title: "Could not start session", description: readableError(err) });
      }
    },
    [activeAgent, agents, notify, user.uid],
  );

  // Cmd/Ctrl + N starts a clean session
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "n") {
        e.preventDefault();
        void handleNewSession();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleNewSession]);

  const handleSend = async (overrideText?: string) => {
    const raw = (overrideText ?? composer).trim();
    if (!raw || sending) return;

    let session = activeSession;
    if (!session) {
      const fallbackAgent = agents[0];
      if (!fallbackAgent) return;
      try {
        session = await createSession(user.uid, {
          agentId: fallbackAgent.id,
          model: fallbackAgent.model,
          title: "New session",
        });
        setSessions((prev) => [session!, ...prev]);
        setMessagesBySession((prev) => ({ ...prev, [session!.id]: [] }));
        setActiveSessionId(session.id);
      } catch (err) {
        notify({ tone: "error", title: "Could not create session", description: readableError(err) });
        return;
      }
    }

    const priorHistory = messagesBySession[session.id] ?? [];
    const targetAgent = agents.find((a) => a.id === session!.agentId) ?? agents[0];

    setSending(true);
    setComposer("");

    let nextTitle = session.title;
    try {
      const appended = await appendUserMessage(user.uid, session, raw);
      nextTitle = appended.nextTitle;
      setMessagesBySession((prev) => ({
        ...prev,
        [session!.id]: [...(prev[session!.id] ?? []), appended.message],
      }));
      setSessions((prev) =>
        prev
          .map((s) =>
            s.id === session!.id
              ? {
                  ...s,
                  title: appended.nextTitle,
                  preview: appended.nextPreview,
                  messageCount: s.messageCount + 1,
                  updatedAtMs: Date.now(),
                }
              : s,
          )
          .sort((a, b) => b.updatedAtMs - a.updatedAtMs),
      );
    } catch (err) {
      setComposer(raw);
      setSending(false);
      notify({ tone: "error", title: "Message not saved", description: readableError(err) });
      return;
    }

    try {
      const result = await requestAndSaveAssistantReply({
        uid: user.uid,
        session,
        nextTitle,
        userText: raw,
        history: priorHistory,
        agent: targetAgent,
        pinnedMemories,
        userDisplayName: profile?.displayName ?? user.displayName ?? "",
      });
      setMessagesBySession((prev) => ({
        ...prev,
        [session!.id]: [...(prev[session!.id] ?? []), result.message],
      }));
      setSessions((prev) =>
        prev
          .map((s) =>
            s.id === session!.id
              ? {
                  ...s,
                  preview: result.nextPreview,
                  messageCount: s.messageCount + 1,
                  updatedAtMs: Date.now(),
                }
              : s,
          )
          .sort((a, b) => b.updatedAtMs - a.updatedAtMs),
      );
      setProfile((prev) => (prev ? { ...prev, totalMessages: prev.totalMessages + 2 } : prev));
    } catch (err) {
      notify({
        tone: "error",
        title: "Agent could not reply",
        description: readableError(err),
      });
    } finally {
      setSending(false);
    }
  };

  const handleTogglePinSession = async (s: ChatSession) => {
    const nextPinned = !s.pinned;
    try {
      await updateSessionMeta(user.uid, s.id, { pinned: nextPinned });
      setSessions((prev) => prev.map((item) => (item.id === s.id ? { ...item, pinned: nextPinned } : item)));
      notify({
        tone: "info",
        title: nextPinned ? "Pinned session" : "Unpinned session",
        description: s.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not update pin", description: readableError(err) });
    }
  };

  const handleCommitRename = async (s: ChatSession) => {
    const cleaned = renameDraft.trim();
    setRenamingId(null);
    if (!cleaned || cleaned === s.title) return;
    try {
      await updateSessionMeta(user.uid, s.id, { title: cleaned });
      setSessions((prev) => prev.map((item) => (item.id === s.id ? { ...item, title: cleaned } : item)));
      notify({ tone: "success", title: "Session renamed", description: cleaned });
    } catch (err) {
      notify({ tone: "error", title: "Rename failed", description: readableError(err) });
    }
  };

  const handleDeleteSession = async (s: ChatSession) => {
    try {
      await deleteSession(user.uid, s.id);
      setSessions((prev) => {
        const next = prev.filter((item) => item.id !== s.id);
        if (activeSession?.id === s.id) {
          setActiveSessionId(next[0]?.id ?? null);
        }
        return next;
      });
      notify({ tone: "info", title: "Session removed", description: s.title });
    } catch (err) {
      notify({ tone: "error", title: "Could not remove session", description: readableError(err) });
    }
  };

  const handleSwitchSessionModel = async (nextModel: ModelId) => {
    setModelMenuOpen(false);
    if (!activeSession || activeSession.model === nextModel) return;
    try {
      await updateSessionModel(user.uid, activeSession.id, nextModel);
      setSessions((prev) =>
        prev.map((item) => (item.id === activeSession.id ? { ...item, model: nextModel } : item)),
      );
      notify({
        tone: "info",
        title: "Model updated",
        description: `Active thread switched to ${getModelLabel(nextModel)}.`,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not switch model", description: readableError(err) });
    }
  };

  const handleSaveReplyToLibrary = async (msg: ChatMessage) => {
    try {
      const firstLine =
        msg.content
          .split("\n")
          .map((l) => l.replace(/^[#*\-\d.\s]+/, "").trim())
          .find(Boolean) ?? activeSession?.title ?? "Saved response";
      const created = await saveArtifact(user.uid, {
        title: firstLine.slice(0, 96),
        category: "Brief",
        summary: `Saved from "${activeSession?.title ?? "Chat session"}".`,
        content: msg.content,
        sourceAgent: activeAgent?.name ?? "Operations",
      });
      setArtifacts((prev) => [created, ...prev]);
      notify({
        tone: "success",
        title: "Saved to Library",
        description: created.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not save artifact", description: readableError(err) });
    }
  };

  const handleSaveAgent = async (input: {
    id?: string;
    name: string;
    role: string;
    systemPrompt: string;
    model: ModelId;
    accent: AgentAccent;
  }) => {
    try {
      const saved = await saveAgent(user.uid, input);
      setAgents((prev) =>
        input.id
          ? prev.map((a) => (a.id === input.id ? { ...a, ...saved, status: a.status } : a))
          : [...prev, saved],
      );
      notify({
        tone: "success",
        title: input.id ? "Agent updated" : "Agent created",
        description: saved.name,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not save agent", description: readableError(err) });
      throw err;
    }
  };

  const handleToggleAgent = async (agent: AgentProfile) => {
    const next = agent.status === "active" ? "paused" : "active";
    try {
      await toggleAgentStatus(user.uid, agent.id, next);
      setAgents((prev) => prev.map((a) => (a.id === agent.id ? { ...a, status: next } : a)));
      notify({
        tone: "info",
        title: next === "active" ? `${agent.name} activated` : `${agent.name} paused`,
      });
    } catch (err) {
      notify({ tone: "error", title: "Status update failed", description: readableError(err) });
    }
  };

  const handleDeleteAgent = async (agent: AgentProfile) => {
    try {
      await deleteAgent(user.uid, agent.id);
      setAgents((prev) => prev.filter((a) => a.id !== agent.id));
      notify({ tone: "info", title: "Agent deleted", description: agent.name });
    } catch (err) {
      notify({ tone: "error", title: "Delete failed", description: readableError(err) });
    }
  };

  const handleSaveMemory = async (input: {
    id?: string;
    kind: MemoryKind;
    title: string;
    content: string;
    tag: string;
    pinned?: boolean;
  }) => {
    try {
      const saved = await saveMemory(user.uid, input);
      setMemories((prev) =>
        input.id
          ? prev.map((m) => (m.id === input.id ? { ...m, ...saved } : m))
          : [saved, ...prev],
      );
      notify({
        tone: "success",
        title: input.id ? "Lontar entry updated" : `Saved ${input.kind}`,
        description: saved.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not save entry", description: readableError(err) });
      throw err;
    }
  };

  const handleToggleMemoryPin = async (entry: MemoryEntry) => {
    const next = !entry.pinned;
    try {
      await toggleMemoryPin(user.uid, entry.id, next);
      setMemories((prev) =>
        prev
          .map((m) => (m.id === entry.id ? { ...m, pinned: next } : m))
          .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAtMs - a.updatedAtMs),
      );
      notify({
        tone: "info",
        title: next ? "Pinned to AI context" : "Removed from active context",
        description: entry.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not toggle pin", description: readableError(err) });
    }
  };

  const handleDeleteMemory = async (entry: MemoryEntry) => {
    try {
      await deleteMemory(user.uid, entry.id);
      setMemories((prev) => prev.filter((m) => m.id !== entry.id));
      notify({ tone: "info", title: "Entry deleted", description: entry.title });
    } catch (err) {
      notify({ tone: "error", title: "Delete failed", description: readableError(err) });
    }
  };

  const handleSaveRoutine = async (input: {
    id?: string;
    agentId: string;
    title: string;
    prompt: string;
    cadence: string;
    channel: RoutineChannel;
  }) => {
    try {
      const saved = await saveRoutine(user.uid, input);
      setRoutines((prev) =>
        input.id
          ? prev.map((r) =>
              r.id === input.id
                ? {
                    ...r,
                    agentId: saved.agentId,
                    title: saved.title,
                    prompt: saved.prompt,
                    cadence: saved.cadence,
                    channel: saved.channel,
                    updatedAtMs: saved.updatedAtMs,
                  }
                : r,
            )
          : [saved, ...prev],
      );
      notify({
        tone: "success",
        title: input.id ? "Routine updated" : "Routine scheduled",
        description: saved.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not save routine", description: readableError(err) });
      throw err;
    }
  };

  const handleToggleRoutine = async (r: ScheduledRoutine) => {
    const next = !r.enabled;
    try {
      await toggleRoutine(user.uid, r.id, next);
      setRoutines((prev) => prev.map((item) => (item.id === r.id ? { ...item, enabled: next } : item)));
      notify({
        tone: "info",
        title: next ? "Routine enabled" : "Routine paused",
        description: r.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not toggle routine", description: readableError(err) });
    }
  };

  const handleRunRoutineNow = async (r: ScheduledRoutine) => {
    if (runningRoutineId) return;
    setRunningRoutineId(r.id);
    try {
      const agent = agents.find((a) => a.id === r.agentId);
      const res = await runRoutineNow({
        uid: user.uid,
        routine: r,
        agent,
        pinnedMemories,
      });
      setLatestReports((prev) => ({ ...prev, [r.id]: res.fullReport }));
      setRoutines((prev) =>
        prev.map((item) =>
          item.id === r.id
            ? {
                ...item,
                lastRunSummary: res.summary,
                runCount: item.runCount + 1,
                updatedAtMs: Date.now(),
              }
            : item,
        ),
      );
      notify({
        tone: "success",
        title: "Routine executed",
        description: `${r.title} finished in ${(res.elapsedMs / 1000).toFixed(1)}s.`,
      });
    } catch (err) {
      notify({
        tone: "error",
        title: "Routine run failed",
        description: readableError(err),
      });
    } finally {
      setRunningRoutineId(null);
    }
  };

  const handleSaveReportToLibrary = async (r: ScheduledRoutine, report: string) => {
    const agent = agents.find((a) => a.id === r.agentId);
    try {
      const created = await saveArtifact(user.uid, {
        title: `${r.title} — Run #${Math.max(1, r.runCount)}`,
        category: "Report",
        summary: r.lastRunSummary.slice(0, 220),
        content: report,
        sourceAgent: agent?.name ?? "Operations",
      });
      setArtifacts((prev) => [created, ...prev]);
      notify({ tone: "success", title: "Report archived", description: created.title });
    } catch (err) {
      notify({ tone: "error", title: "Archive failed", description: readableError(err) });
    }
  };

  const handleDeleteRoutine = async (r: ScheduledRoutine) => {
    try {
      await deleteRoutine(user.uid, r.id);
      setRoutines((prev) => prev.filter((item) => item.id !== r.id));
      notify({ tone: "info", title: "Routine deleted", description: r.title });
    } catch (err) {
      notify({ tone: "error", title: "Delete failed", description: readableError(err) });
    }
  };

  const handleSaveArtifact = async (input: {
    id?: string;
    title: string;
    category: ArtifactCategory;
    summary: string;
    content: string;
  }) => {
    try {
      const saved = await saveArtifact(user.uid, input);
      setArtifacts((prev) =>
        input.id
          ? prev.map((a) => (a.id === input.id ? { ...a, ...saved, sourceAgent: a.sourceAgent } : a))
          : [saved, ...prev],
      );
      notify({
        tone: "success",
        title: input.id ? "Document updated" : "Document created",
        description: saved.title,
      });
    } catch (err) {
      notify({ tone: "error", title: "Could not save document", description: readableError(err) });
      throw err;
    }
  };

  const handleDeleteArtifact = async (item: LibraryArtifact) => {
    try {
      await deleteArtifact(user.uid, item.id);
      setArtifacts((prev) => prev.filter((a) => a.id !== item.id));
      notify({ tone: "info", title: "Document deleted", description: item.title });
    } catch (err) {
      notify({ tone: "error", title: "Delete failed", description: readableError(err) });
    }
  };

  const handleSaveChannel = async (channel: ChannelConnection) => {
    try {
      const saved = await upsertChannel(user.uid, channel);
      setChannels((prev) => prev.map((c) => (c.id === saved.id ? saved : c)));
      notify({
        tone: "success",
        title: `${saved.provider} saved`,
        description: saved.connected ? `Enabled · ${saved.mode}` : "Connector paused",
      });
    } catch (err) {
      notify({ tone: "error", title: "Channel update failed", description: readableError(err) });
    }
  };

  const handleUpdateProfile = async (
    patch: Partial<Pick<UserProfile, "displayName" | "defaultModel" | "cloudRegion" | "cloudStatus">>,
    label: string,
  ) => {
    try {
      await updateUserProfile(user.uid, patch);
      setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
      notify({ tone: "success", title: label });
    } catch (err) {
      notify({ tone: "error", title: "Update failed", description: readableError(err) });
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      notify({ tone: "info", title: "Signed out", description: "See you next time at ynlinix's." });
      onNavigate("/");
    } catch (err) {
      notify({ tone: "error", title: "Sign-out failed", description: readableError(err) });
    }
  };

  const filterMatch = React.useCallback(
    (s: ChatSession) =>
      !searchQuery.trim() ||
      s.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      s.preview.toLowerCase().includes(searchQuery.trim().toLowerCase()),
    [searchQuery],
  );

  const pinnedSessions = React.useMemo(
    () => sessions.filter((s) => s.pinned && filterMatch(s)),
    [sessions, filterMatch],
  );

  const renderSessionRow = (s: ChatSession) => {
    const selected = activeSession?.id === s.id;
    const isRenaming = renamingId === s.id;

    if (isRenaming) {
      return (
        <form
          key={s.id}
          onSubmit={(e) => {
            e.preventDefault();
            void handleCommitRename(s);
          }}
          className="px-1 py-0.5"
        >
          <input
            autoFocus
            value={renameDraft}
            maxLength={120}
            onChange={(e) => setRenameDraft(e.target.value)}
            onBlur={() => void handleCommitRename(s)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setRenamingId(null);
            }}
            className="w-full rounded-lg border border-[#B85635] dark:border-[#E39476] bg-white dark:bg-[#242422] px-2.5 py-1.5 text-[12px] font-medium focus:outline-none"
          />
        </form>
      );
    }

    return (
      <div
        key={s.id}
        className={`group flex items-center gap-1 rounded-xl px-2.5 py-1.5 transition-colors ${
          selected
            ? "bg-[#E9DFD1] dark:bg-white/[0.11] text-[#141413] dark:text-[#FAF9F5]"
            : "text-[#3F241C]/82 dark:text-[#E8E6DC]/78 hover:bg-[#EFE7DB] dark:hover:bg-white/[0.06]"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setActiveSessionId(s.id);
            setMobileSessionsOpen(false);
          }}
          className="flex flex-1 items-center gap-2 min-w-0 text-left text-[12.5px] cursor-pointer"
        >
          <span
            className={`size-1.5 rounded-[2px] rotate-45 shrink-0 ${
              selected ? "bg-[#B85635] dark:bg-[#E6A084]" : "bg-[#141413]/22 dark:bg-white/24"
            }`}
          />
          <span className={`truncate ${selected ? "font-semibold" : "font-medium"}`}>{s.title}</span>
        </button>

        <span className="text-[10px] opacity-50 tabular-nums shrink-0 group-hover:hidden">
          {formatShortTime(s.updatedAtMs)}
        </span>

        <div className="hidden group-hover:flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            title={s.pinned ? "Unpin" : "Pin"}
            onClick={() => void handleTogglePinSession(s)}
            className={`grid size-6 place-items-center rounded-md hover:bg-[#B85635]/12 cursor-pointer ${
              s.pinned ? "text-[#B85635] dark:text-[#E6A084]" : "opacity-65 hover:opacity-100"
            }`}
          >
            <Pin className="size-3" />
          </button>
          <button
            type="button"
            title="Rename"
            onClick={() => {
              setRenamingId(s.id);
              setRenameDraft(s.title);
            }}
            className="grid size-6 place-items-center rounded-md opacity-65 hover:opacity-100 hover:bg-[#B85635]/12 cursor-pointer"
          >
            <Pencil className="size-3" />
          </button>
          <button
            type="button"
            title="Delete"
            onClick={() => void handleDeleteSession(s)}
            className="grid size-6 place-items-center rounded-md opacity-65 hover:opacity-100 hover:bg-[#DC2626]/14 hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] cursor-pointer"
          >
            <Trash2 className="size-3" />
          </button>
        </div>
      </div>
    );
  };

  const renderSidebarTree = () => (
    <div className="flex h-full flex-col gap-3.5 p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <FlippedWingMark className="h-5 text-[#B85635] dark:text-[#E6A084]" />
            <span className="font-[family-name:var(--font-heading)] text-[22px] font-medium tracking-[-0.03em] leading-none">
              perfelyniX&apos;s
            </span>
          </div>
          <p className="mt-1 text-[10px] hw-mono text-[#6E6B63] dark:text-[#E39476]/80">
            by ynlinix&apos;s
          </p>
        </div>
        <button
          type="button"
          aria-label="Search sessions"
          onClick={() => {
            setSearchOpen((v) => !v);
            if (searchOpen) setSearchQuery("");
          }}
          className="grid size-8 place-items-center rounded-xl bg-[#EAE1D4] dark:bg-white/[0.08] text-[#141413]/75 dark:text-white/75 hover:bg-[#B85635] hover:text-white transition-colors cursor-pointer"
        >
          <Search className="size-3.5" />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden"
          >
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sessions..."
              className="w-full rounded-xl border border-[#B85635]/22 dark:border-white/14 bg-white dark:bg-[#242422] px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#B85635] dark:focus:border-[#E6A084]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => void handleNewSession()}
        className="flex items-center justify-between rounded-xl border border-[#B85635]/14 dark:border-white/10 bg-white dark:bg-white/[0.07] hover:border-[#B85635]/36 dark:hover:bg-white/[0.12] px-3.5 py-2.5 text-[12.5px] font-semibold shadow-[0_2px_10px_rgba(20,20,19,0.04)] transition-all cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <Plus className="size-3.5 text-[#B85635] dark:text-[#E6A084]" />
          <span>New session</span>
        </span>
        <span className="hidden lg:inline-flex items-center gap-0.5 text-[10px] font-medium opacity-55">
          <kbd className="rounded bg-[#F1EAE0] dark:bg-black/35 px-1.5 py-0.5">⌘N</kbd>
        </span>
      </button>

      <div className="mj-scroll flex-1 overflow-y-auto space-y-4 pr-1">
        {pinnedSessions.length > 0 && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setPinnedOpen((v) => !v)}
              className="flex w-full items-center gap-1 px-1 py-1 text-[11px] font-semibold text-[#6E6B63] dark:text-[#B5B2A8]/70 hover:text-[#141413] dark:hover:text-white cursor-pointer"
            >
              <span>Pinned</span>
              <ChevronDown className={`size-3 transition-transform ${pinnedOpen ? "" : "-rotate-90"}`} />
            </button>
            {pinnedOpen && <div className="space-y-0.5">{pinnedSessions.map(renderSessionRow)}</div>}
          </div>
        )}

        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold text-[#6E6B63] dark:text-[#B5B2A8]/70">
              Agents
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileSessionsOpen(false);
                setSection("agents");
              }}
              className="text-[10.5px] font-semibold text-[#B85635] dark:text-[#E6A084] hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>

          {agents.map((agent) => {
            const agentSessions = sessions.filter((s) => s.agentId === agent.id && filterMatch(s));
            const collapsed = Boolean(collapsedAgents[agent.id]);
            return (
              <div key={agent.id} className="space-y-1">
                <div
                  className={`relative flex items-center gap-2 overflow-hidden rounded-xl px-3 py-2.5 shadow-[0_6px_18px_rgba(20,20,19,0.14)] ${getAgentBannerClass(agent.accent)}`}
                >
                  <img
                    src={getAgentArt(agent.accent)}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className={`pointer-events-none select-none absolute inset-0 size-full object-cover scale-150 grayscale sepia-[.28] ${
                      agent.accent === "ivory"
                        ? "opacity-14 mix-blend-multiply dark:mix-blend-screen"
                        : "opacity-24 mix-blend-screen"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedAgents((prev) => ({ ...prev, [agent.id]: !prev[agent.id] }))
                    }
                    className="relative z-10 flex flex-1 items-center gap-2.5 min-w-0 text-left cursor-pointer"
                  >
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full ${
                        agent.accent === "ivory"
                          ? "bg-[#B85635] text-[#FAF9F5]"
                          : "bg-black/35 ring-1 ring-[#E39476]/50 text-[#E39476]"
                      }`}
                    >
                      {agent.accent === "maroon" ? (
                        <SuryaEmblemIcon className="size-3.5" />
                      ) : (
                        <FlippedWingMark className="h-3.5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-semibold leading-tight truncate">
                        {agent.name}
                      </div>
                      <div className="text-[10px] opacity-75 tabular-nums">
                        {sessionCounts[agent.id] ?? 0}{" "}
                        {(sessionCounts[agent.id] ?? 0) === 1 ? "chat" : "chats"}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    title={`New chat with ${agent.name}`}
                    onClick={() => void handleNewSession(agent)}
                    className="relative z-10 grid size-6.5 place-items-center rounded-lg bg-black/18 hover:bg-black/35 transition-colors cursor-pointer"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>

                {!collapsed && agentSessions.length > 0 && (
                  <div className="space-y-0.5 pt-0.5 pl-0.5">
                    {agentSessions.map(renderSessionRow)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <WorkspaceLoader
        phase={surface === "studio" ? "studio" : "workspace"}
        surface={surface}
        userLabel={user.displayName || user.email}
      />
    );
  }

  if (loadError || !profile) {
    return (
      <div className="h-dvh grid place-items-center bg-[#141413] text-[#FAF9F5] p-6">
        <div className="w-full max-w-md rounded-[4px] border border-[#E39476]/25 bg-[#1B1B19] p-7 space-y-4 shadow-2xl">
          <h1 className="text-lg font-bold">Could not open workspace</h1>
          <p className="text-sm text-[#C7C4BA]/82 leading-relaxed">
            {loadError ?? "Your profile could not be loaded."}
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => void bootstrap()}
              className="flex-1 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="rounded-xl border border-[#B85635]/22 dark:border-white/16 px-4 py-2.5 text-sm font-medium cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (surface === "portal") {
    return (
      <motion.div
        key="portal-surface"
        initial={{ opacity: 0, scale: 0.992 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.34, ease: EASE_OUT }}
      >
        <PortalDashboard
          profile={profile}
          agents={agents}
          sessions={sessions}
          routines={routines}
          channels={channels}
          sessionCounts={sessionCounts}
          onSaveAgent={handleSaveAgent}
          onToggleAgent={handleToggleAgent}
          onDeleteAgent={handleDeleteAgent}
          onSaveChannel={handleSaveChannel}
          onUpdateProfile={handleUpdateProfile}
          onOpenStudio={() => {
            setSurface("studio");
            setSection("chats");
          }}
          onStartAgentChat={async (agent) => {
            await handleNewSession(agent);
          }}
          onNavigate={onNavigate}
          onSignOut={handleSignOut}
        />
      </motion.div>
    );
  }

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#FAF9F5] dark:bg-[#1B1B19] text-[#141413] dark:text-[#FAF9F5]">
      {/* Desktop slim navigation rail */}
      <aside
        aria-label="Workspace navigation"
        className="hidden md:flex w-[64px] shrink-0 flex-col items-center justify-between border-r border-[#B85635]/12 dark:border-white/8 bg-[#EFE8DC] dark:bg-[#191917] py-4"
      >
        <div className="flex flex-col items-center gap-5">
          <button
            type="button"
            title="Back to perfelyniX's overview"
            aria-label="Back to perfelyniX's overview"
            onClick={() => onNavigate("/")}
            className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#8C3E24] to-[#D97757] text-[#E39476] shadow-[0_6px_16px_rgba(184,86,53,0.34)] ring-1 ring-[#E39476]/40 hover:scale-105 transition-transform cursor-pointer"
          >
            <FlippedWingMark className="h-5" />
          </button>

          <nav className="flex flex-col items-center gap-1.5">
            {RAIL_ITEMS.map(({ id, label, Icon }) => {
              const active = section === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    if (id === "portal") {
                      setSurface("portal");
                    } else {
                      setSection(id);
                    }
                  }}
                  className={`relative grid size-10 place-items-center rounded-xl transition-colors cursor-pointer ${
                    active
                      ? "text-[#FAF9F5]"
                      : "text-[#5E3122]/72 dark:text-[#D4D1C7]/62 hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ws-rail-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#B85635] dark:bg-[#D97757] shadow-[0_4px_14px_rgba(184,86,53,0.36)] ring-1 ring-[#E39476]/30"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 size-[17px]" />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            title={darkTheme ? "Switch to Warm Ivory" : "Switch to Obsidian Maroon"}
            aria-label="Toggle theme"
            onClick={() => applyTheme(!darkTheme)}
            className="grid size-9 place-items-center rounded-xl text-[#5E3122]/72 dark:text-[#D4D1C7]/68 hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
          >
            {darkTheme ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            title={`${profile.displayName} · Back to ynlinix's Portal`}
            onClick={() => setSurface("portal")}
            className="rounded-full ring-1 ring-[#B85635]/30 dark:ring-[#E39476]/45 hover:scale-105 transition-transform cursor-pointer"
          >
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.displayName}
                referrerPolicy="no-referrer"
                className="size-8 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-8 place-items-center rounded-full bg-[#B85635] text-[#FAF9F5] text-xs font-bold">
                {profile.displayName.slice(0, 1).toUpperCase()}
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Desktop Chats sidebar */}
      {section === "chats" && (
        <aside
          aria-label="Sessions and agents"
          className="hidden lg:flex w-[278px] shrink-0 flex-col border-r border-[#B85635]/10 dark:border-white/8 bg-[#F5EFE6] dark:bg-[#121211]"
        >
          {renderSidebarTree()}
        </aside>
      )}

      {/* Active Workspace View */}
      <main className="relative flex flex-1 min-w-0 flex-col overflow-hidden bg-[#FAF9F5] dark:bg-[#1F1F1D]">
        {section === "chats" ? (
          <>
            {/* Top contextual conversation bar */}
            <header className="relative z-20 flex h-[60px] shrink-0 items-center justify-between gap-3 border-b border-[#B85635]/10 dark:border-white/8 bg-[#FAF9F5]/88 dark:bg-[#1F1F1D]/88 backdrop-blur-xl px-4 sm:px-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileSessionsOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 rounded-xl border border-[#B85635]/16 dark:border-white/12 bg-white dark:bg-white/[0.06] px-2.5 py-1.5 text-left min-w-0 max-w-[215px] sm:max-w-[300px] cursor-pointer"
                >
                  <FlippedWingMark className="h-4 text-[#B85635] dark:text-[#E6A084] shrink-0" />
                  <span className="truncate text-[13px] font-semibold">
                    {activeSession?.title ?? "Sessions"}
                  </span>
                  <ChevronDown className="size-3.5 opacity-60 shrink-0" />
                </button>

                <div className="hidden lg:flex items-center gap-3 min-w-0">
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#B85635]/10 dark:bg-[#E39476]/14 text-[#B85635] dark:text-[#E6A084]">
                    <SuryaEmblemIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <h1 className="text-[14px] font-bold leading-tight truncate">
                      {activeSession?.title ?? "New conversation"}
                    </h1>
                    <p className="text-[11px] text-[#6E6B63] dark:text-[#B5B2A8]/68 truncate">
                      {activeAgent?.name ?? "Agent"} · {pinnedMemories.length} pinned Lontar{" "}
                      {pinnedMemories.length === 1 ? "entry" : "entries"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSection("memory")}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#B85635]/14 dark:border-white/12 px-2.5 py-1.5 text-[11.5px] font-medium text-[#6B6860] dark:text-[#DBD4C8]/80 hover:border-[#B85635]/36 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
                >
                  <MemoryPixelIcon className="size-3.5" />
                  <span>{pinnedMemories.length} pinned</span>
                </button>

                {activeSession && (
                  <button
                    type="button"
                    title={activeSession.pinned ? "Unpin session" : "Pin session"}
                    onClick={() => void handleTogglePinSession(activeSession)}
                    className={`hidden sm:grid size-8.5 place-items-center rounded-xl border transition-colors cursor-pointer ${
                      activeSession.pinned
                        ? "border-[#B85635]/35 bg-[#B85635]/10 text-[#B85635] dark:border-[#E39476]/40 dark:bg-[#E39476]/14 dark:text-[#E6A084]"
                        : "border-[#B85635]/14 dark:border-white/12 text-[#6B6860] dark:text-[#DBD4C8]/70 hover:bg-[#B85635]/8"
                    }`}
                  >
                    <Pin className="size-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void handleNewSession()}
                  aria-label="New session"
                  className="lg:hidden grid size-8.5 place-items-center rounded-xl bg-[#B85635] text-[#FAF9F5] cursor-pointer"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </header>

            {/* Message scroll canvas */}
            <div className="mj-scroll relative flex-1 overflow-y-auto px-4 sm:px-8 py-6">
              <div
                aria-hidden="true"
                className="pointer-events-none fixed lg:absolute inset-0 grid place-items-center text-[#B85635]/[0.028] dark:text-[#E6A084]/[0.036]"
              >
                <FlippedWingMark className="h-[360px]" />
              </div>

              <div className="relative z-10 mx-auto w-full max-w-[720px] space-y-6 pb-4">
                {loadingMessages ? (
                  <div className="space-y-4 py-8">
                    <div className="ml-auto h-11 w-2/3 rounded-2xl bg-[#EFE8DC] dark:bg-white/[0.06] animate-pulse" />
                    <div className="h-28 w-5/6 rounded-2xl bg-[#EFE8DC]/70 dark:bg-white/[0.04] animate-pulse" />
                  </div>
                ) : activeMessages.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="pt-8 sm:pt-14 pb-6 space-y-8 text-center"
                  >
                    <div className="space-y-3 flex flex-col items-center">
                      <span className="grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-[#8C3E24] via-[#B85635] to-[#D97757] text-[#E39476] shadow-[0_14px_34px_rgba(184,86,53,0.3)] ring-1 ring-[#E39476]/40">
                        <SuryaEmblemIcon className="size-6" />
                      </span>
                      <div className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
                        {activeAgent?.name ?? "Operations"} · by ynlinix&apos;s
                      </div>
                      <h2 className="hw-display-heading text-[2.2rem] sm:text-[2.9rem] max-w-md">
                        What should we move forward today?
                      </h2>
                      <p className="text-[13.5px] text-[#6B6860] dark:text-[#C7C4BA]/72 max-w-md">
                        {activeAgent?.role}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3 text-left">
                      {STARTER_PROMPTS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => void handleSend(item.text)}
                          className="group rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white/85 dark:bg-[#262624]/85 hover:border-[#B85635]/45 dark:hover:border-[#E39476]/45 p-4 space-y-1.5 shadow-[0_6px_20px_rgba(20,20,19,0.04)] transition-all hover:-translate-y-0.5 cursor-pointer"
                        >
                          <div className="flex items-center justify-between text-[12px] font-bold text-[#B85635] dark:text-[#E6A084]">
                            <span>{item.label}</span>
                            <Sparkles className="size-3.5 opacity-60 group-hover:opacity-100" />
                          </div>
                          <p className="text-[12px] leading-relaxed text-[#646159] dark:text-[#DCD5C9]/76 line-clamp-3">
                            {item.text}
                          </p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  activeMessages.map((msg) => {
                    const isUser = msg.role === "user";
                    const traceOpen = Boolean(expandedTraces[msg.id]);

                    if (isUser) {
                      return (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="flex flex-col items-end gap-1"
                        >
                          <div className="max-w-[88%] sm:max-w-[78%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#9A4428] to-[#B85635] text-[#FAF9F5] px-4.5 py-3 text-[13.8px] leading-relaxed shadow-[0_10px_24px_rgba(184,86,53,0.22)] whitespace-pre-wrap">
                            {msg.content}
                          </div>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.article
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="group space-y-2.5"
                      >
                        {msg.traceSummary && (
                          <div>
                            <button
                              type="button"
                              aria-expanded={traceOpen}
                              onClick={() =>
                                setExpandedTraces((prev) => ({ ...prev, [msg.id]: !prev[msg.id] }))
                              }
                              className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#B85635]/18 dark:border-[#E39476]/24 bg-white/80 dark:bg-[#1E1E1C]/85 hover:border-[#B85635]/38 px-3 py-1.5 text-[11.5px] font-medium text-[#7B351E] dark:text-[#E8E2D7] transition-colors cursor-pointer"
                            >
                              <CheckPixelIcon className="size-3.5 text-[#B85635] dark:text-[#E6A084] shrink-0" />
                              <span className="truncate">{msg.traceSummary}</span>
                              <ChevronDown
                                className={`size-3 opacity-55 shrink-0 transition-transform ${
                                  traceOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {traceOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-1.5 rounded-xl border border-[#B85635]/12 dark:border-white/10 bg-[#F4EEE4] dark:bg-[#1B1B19] px-3.5 py-2.5 text-[11.5px] text-[#66635B] dark:text-[#DAD3C7]/78 space-y-1">
                                    <div>
                                      <strong className="text-[#141413] dark:text-[#FAF9F5]">Model:</strong>{" "}
                                      {getModelLabel(msg.model)}
                                    </div>
                                    <div>
                                      <strong className="text-[#141413] dark:text-[#FAF9F5]">Workspace:</strong>{" "}
                                      perfelyniX&apos;s by ynlinix&apos;s ({profile.cloudRegion})
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}

                        <div className="rounded-2xl border border-[#B85635]/10 dark:border-white/8 bg-white/88 dark:bg-[#1B1B19]/90 px-5 py-4 shadow-[0_8px_28px_rgba(20,20,19,0.04)]">
                          <SafeMarkdown content={msg.content} />
                        </div>

                        <div className="flex items-center gap-3 pl-1 text-[11.5px] text-[#6E6B63] dark:text-[#B5B2A8]/66 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(msg.content);
                              notify({ tone: "info", title: "Copied response" });
                            }}
                            className="inline-flex items-center gap-1 hover:text-[#B85635] dark:hover:text-[#E6A084] cursor-pointer"
                          >
                            <Copy className="size-3" />
                            <span>Copy</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleSaveReplyToLibrary(msg)}
                            className="inline-flex items-center gap-1 hover:text-[#B85635] dark:hover:text-[#E6A084] cursor-pointer"
                          >
                            <BookmarkPlus className="size-3" />
                            <span>Save to Library</span>
                          </button>
                        </div>
                      </motion.article>
                    );
                  })
                )}

                {sending && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2.5 rounded-2xl border border-[#B85635]/18 dark:border-[#E39476]/24 bg-white dark:bg-[#262624] px-4 py-3 text-[12.5px] font-medium text-[#8C3E24] dark:text-[#EDB59E] shadow-sm"
                  >
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>{activeAgent?.name ?? "perfelyniX's"} is synthesizing...</span>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom floating composer */}
            <div className="relative z-20 shrink-0 px-3.5 sm:px-8 pt-2 pb-[82px] md:pb-5 bg-gradient-to-t from-[#FAF9F5] via-[#FAF9F5]/95 to-transparent dark:from-[#1F1F1D] dark:via-[#1F1F1D]/95">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleSend();
                }}
                className="mx-auto w-full max-w-[720px] rounded-2xl border border-[#B85635]/18 dark:border-[#E39476]/24 bg-white/95 dark:bg-[#262624]/95 shadow-[0_14px_38px_rgba(20,20,19,0.09)] dark:shadow-[0_16px_42px_rgba(0,0,0,0.45)] overflow-visible"
              >
                <div className="px-4 pt-3 pb-2.5 space-y-2">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    value={composer}
                    maxLength={8000}
                    disabled={sending}
                    onChange={(e) => setComposer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void handleSend();
                      }
                    }}
                    placeholder={`Message ${activeAgent?.name ?? "perfelyniX's"}...`}
                    aria-label="Message your agent"
                    className="mj-scroll w-full resize-none bg-transparent text-[14px] leading-relaxed text-[#141413] dark:text-[#FAF9F5] placeholder:text-[#6E6B63]/68 dark:placeholder:text-[#B5B2A8]/48 focus:outline-none max-h-[180px]"
                  />

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div ref={modelMenuRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setModelMenuOpen((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3EDE3] dark:bg-white/[0.07] hover:bg-[#EAE0D0] dark:hover:bg-white/[0.12] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#7B351E] dark:text-[#EDB59E] transition-colors cursor-pointer"
                      >
                        <SuryaEmblemIcon className="size-3" />
                        <span>{getModelLabel(activeSession?.model ?? profile.defaultModel)}</span>
                        <ChevronDown className="size-3 opacity-65" />
                      </button>

                      <AnimatePresence>
                        {modelMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.97 }}
                            transition={{ duration: 0.16, ease: EASE_OUT }}
                            className="absolute bottom-full left-0 mb-2 w-60 rounded-2xl border border-[#B85635]/18 dark:border-[#E39476]/26 bg-[#FAF9F5] dark:bg-[#1D1D1B] p-1.5 shadow-[0_18px_44px_rgba(20,20,19,0.28)]"
                          >
                            {MODEL_OPTIONS.map((opt) => {
                              const current = (activeSession?.model ?? profile.defaultModel) === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => void handleSwitchSessionModel(opt.id)}
                                  className={`w-full text-left rounded-xl px-3 py-2 transition-colors cursor-pointer ${
                                    current
                                      ? "bg-[#B85635] text-[#FAF9F5]"
                                      : "hover:bg-[#B85635]/8 dark:hover:bg-white/[0.07]"
                                  }`}
                                >
                                  <div className="text-[12.5px] font-semibold">{opt.label}</div>
                                  <div className={`text-[10.5px] ${current ? "text-[#FAF9F5]/80" : "opacity-65"}`}>
                                    {opt.tagline}
                                  </div>
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <button
                      type="submit"
                      disabled={sending || !composer.trim()}
                      aria-label="Send message"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#B85635] hover:bg-[#D97757] disabled:opacity-40 text-[#FAF9F5] px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer"
                    >
                      {sending ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <ArrowUp className="size-3.5" />
                      )}
                      <span>Send</span>
                    </button>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="h-[2.5px] w-full rounded-b-2xl bg-gradient-to-r from-[#7B351E] via-[#D97757] to-[#E39476]"
                />
              </form>
            </div>
          </>
        ) : section === "agents" ? (
          <AgentsView
            agents={agents}
            sessionCounts={sessionCounts}
            defaultModel={profile.defaultModel}
            onSave={handleSaveAgent}
            onToggle={handleToggleAgent}
            onDelete={handleDeleteAgent}
            onStartChat={(agent) => handleNewSession(agent)}
          />
        ) : section === "memory" ? (
          <MemoryView
            memories={memories}
            onSave={handleSaveMemory}
            onTogglePin={handleToggleMemoryPin}
            onDelete={handleDeleteMemory}
          />
        ) : section === "routines" ? (
          <RoutinesView
            routines={routines}
            agents={agents}
            runningId={runningRoutineId}
            latestReports={latestReports}
            onSave={handleSaveRoutine}
            onToggle={handleToggleRoutine}
            onRunNow={handleRunRoutineNow}
            onSaveReportToLibrary={handleSaveReportToLibrary}
            onDelete={handleDeleteRoutine}
          />
        ) : section === "library" ? (
          <LibraryView
            artifacts={artifacts}
            onSave={handleSaveArtifact}
            onDelete={handleDeleteArtifact}
            onCopied={(label) => notify({ tone: "success", title: label })}
          />
        ) : section === "channels" ? (
          <ChannelsView
            channels={channels}
            onSaveChannel={handleSaveChannel}
            onCopied={(label) => notify({ tone: "info", title: label })}
          />
        ) : (
          <PortalSettingsView
            profile={profile}
            counts={{
              agents: agents.length,
              memories: memories.length,
              routines: routines.length,
              artifacts: artifacts.length,
            }}
            darkTheme={darkTheme}
            onSetTheme={applyTheme}
            onUpdateProfile={handleUpdateProfile}
            onSignOut={handleSignOut}
            onBackToSite={() => onNavigate("/")}
          />
        )}
      </main>

      {/* Android-style floating bottom tab bar (zero hamburger menu) */}
      <nav
        aria-label="Mobile workspace navigation"
        className="md:hidden fixed bottom-3 left-3 right-3 z-[95] mx-auto max-w-[440px]"
      >
        <div className="grid h-[58px] grid-cols-5 items-center gap-1 rounded-2xl border border-[#B85635]/20 dark:border-[#E39476]/26 bg-[#FAF9F5]/94 dark:bg-[#1F1F1D]/94 p-1.5 shadow-[0_14px_38px_rgba(20,20,19,0.34)] backdrop-blur-xl">
          {(
            [
              { id: "chats", label: "Chats", Icon: ChatPixelIcon },
              { id: "agents", label: "Agents", Icon: BotPixelIcon },
              { id: "memory", label: "Memory", Icon: MemoryPixelIcon },
              { id: "routines", label: "Routines", Icon: ClockPixelIcon },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = section === id && !mobileMoreOpen;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMobileMoreOpen(false);
                  setMobileSessionsOpen(false);
                  setSection(id);
                }}
                className={`relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors cursor-pointer ${
                  active ? "text-[#FAF9F5]" : "text-[#3D3D3A] dark:text-[#D6D3C9]/75"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ws-mobile-tab"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#C46240] to-[#B85635] ring-1 ring-[#E39476]/35"
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 size-[17px]" />
                <span className="relative z-10 text-[9.5px] font-semibold leading-none">{label}</span>
              </button>
            );
          })}

          {(() => {
            const moreActive =
              mobileMoreOpen || section === "library" || section === "channels" || section === "portal";
            return (
              <button
                type="button"
                onClick={() => {
                  setMobileSessionsOpen(false);
                  setMobileMoreOpen((v) => !v);
                }}
                className={`relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors cursor-pointer ${
                  moreActive ? "text-[#FAF9F5]" : "text-[#3D3D3A] dark:text-[#D6D3C9]/75"
                }`}
              >
                {moreActive && (
                  <motion.span
                    layoutId="ws-mobile-tab"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#C46240] to-[#B85635] ring-1 ring-[#E39476]/35"
                    aria-hidden="true"
                  />
                )}
                <MoreHorizontal className="relative z-10 size-[17px]" />
                <span className="relative z-10 text-[9.5px] font-semibold leading-none">More</span>
              </button>
            );
          })()}
        </div>
      </nav>

      {/* Mobile / Tablet slide-up Sessions picker sheet */}
      <AnimatePresence>
        {mobileSessionsOpen && (
          <div className="lg:hidden fixed inset-0 z-[115] flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSessionsOpen(false)}
              className="absolute inset-0 bg-[#141413]/58 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 h-[78dvh] w-full rounded-t-3xl border-t border-[#B85635]/22 dark:border-[#E39476]/26 bg-[#F5EFE6] dark:bg-[#1D1D1B] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-center pt-2.5 pb-0.5">
                <span className="h-1 w-10 rounded-full bg-[#B85635]/25 dark:bg-white/20" />
              </div>
              <button
                type="button"
                onClick={() => setMobileSessionsOpen(false)}
                aria-label="Close sessions sheet"
                className="absolute top-3 right-3 grid size-8 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/75 hover:bg-[#B85635]/10 cursor-pointer"
              >
                <X className="size-4" />
              </button>
              <div className="flex-1 min-h-0">{renderSidebarTree()}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile slide-up More sheet */}
      <AnimatePresence>
        {mobileMoreOpen && (
          <div className="md:hidden fixed inset-0 z-[94] flex items-end pb-[80px] px-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMoreOpen(false)}
              className="fixed inset-0 bg-[#141413]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="relative z-10 mx-auto w-full max-w-[440px] rounded-3xl border border-[#B85635]/20 dark:border-[#E39476]/26 bg-[#FAF9F5] dark:bg-[#222220] p-4 shadow-2xl space-y-2"
            >
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "library", label: "Library", Icon: DocsPixelIcon },
                    { id: "channels", label: "Channels", Icon: PlugPixelIcon },
                    { id: "portal", label: "Portal", Icon: SettingsPixelIcon },
                  ] as const
                ).map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      if (id === "portal") {
                        setSurface("portal");
                      } else {
                        setSection(id);
                      }
                      setMobileMoreOpen(false);
                    }}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3.5 text-xs font-semibold cursor-pointer ${
                      section === id
                        ? "border-[#B85635] bg-[#B85635] text-[#FAF9F5]"
                        : "border-[#B85635]/14 dark:border-white/10 bg-white dark:bg-white/[0.04]"
                    }`}
                  >
                    <Icon className="size-4.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    applyTheme(!darkTheme);
                    setMobileMoreOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#B85635]/14 dark:border-white/10 py-2.5 text-[11.5px] font-medium cursor-pointer"
                >
                  {darkTheme ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                  <span>{darkTheme ? "Light" : "Dark"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    onNavigate("/");
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#B85635]/14 dark:border-white/10 py-2.5 text-[11.5px] font-medium cursor-pointer"
                >
                  <Globe className="size-3.5" />
                  <span>Website</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    void handleSignOut();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#DC2626]/28 text-[#991B1B] dark:text-[#FCA5A5] py-2.5 text-[11.5px] font-semibold cursor-pointer"
                >
                  <LogOut className="size-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
