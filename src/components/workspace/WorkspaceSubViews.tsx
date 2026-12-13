import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  Clock,
  Copy,
  Download,
  Loader2,
  LogOut,
  Moon,
  Pause,
  Pencil,
  Pin,
  Play,
  Plus,
  Power,
  Search,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import {
  DEFAULT_CHANNEL_SPECS,
  getModelLabel,
  MODEL_OPTIONS,
  type AgentAccent,
  type AgentProfile,
  type ArtifactCategory,
  type ChannelConnection,
  type ChannelMode,
  type LibraryArtifact,
  type MemoryEntry,
  type MemoryKind,
  type ModelId,
  type RoutineChannel,
  type ScheduledRoutine,
  type UserProfile,
} from "../../lib/workspace-store";
import { CLOUD_LOCATIONS } from "../hermes/site-data";
import { ART_ARCHIVE_ROTUNDA, ART_ASTROLABE, ART_SWITCHBOARD } from "../hermes/majapahit-assets";
import { FlippedWingMark, SuryaEmblemIcon } from "../hermes/pixel-icons";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function getAgentBannerClass(accent: AgentAccent): string {
  switch (accent) {
    case "gold":
      return "bg-gradient-to-r from-[#5E2B1A] via-[#9A4428] to-[#D97757] text-[#FFF9F0]";
    case "obsidian":
      return "bg-gradient-to-r from-[#1F1F1D] via-[#2B2B28] to-[#6B3624] text-[#FAF9F5]";
    case "ivory":
      return "bg-gradient-to-r from-[#ECE3D6] via-[#E3D7C5] to-[#ECE3D6] dark:from-[#262624] dark:via-[#3F241C] dark:to-[#262624] text-[#141413] dark:text-[#FAF9F5] border border-[#B85635]/14 dark:border-white/12";
    case "maroon":
    default:
      return "bg-gradient-to-r from-[#7B351E] via-[#B85635] to-[#C15F3C] text-[#FAF9F5]";
  }
}

export function getAgentArt(accent: AgentAccent): string {
  if (accent === "gold") return ART_ASTROLABE;
  if (accent === "ivory" || accent === "obsidian") return ART_SWITCHBOARD;
  return ART_ARCHIVE_ROTUNDA;
}

/** Safe React inline formatter for **bold**, *italic*, and `code` (zero HTML injection) */
function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#141413] dark:text-[#FAF9F5]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded-md bg-[#B85635]/[0.08] dark:bg-[#E39476]/14 px-1.5 py-0.5 font-[family-name:var(--font-code)] text-[0.86em] text-[#B85635] dark:text-[#EDB59E]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em key={idx} className="italic opacity-95">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export function SafeMarkdown({ content, className = "" }: { content: string; className?: string }) {
  const blocks = React.useMemo(() => {
    const segments = content.split(/```([\s\S]*?)```/g);
    return segments.map((segment, index) => ({
      isCode: index % 2 === 1,
      raw: segment,
    }));
  }, [content]);

  return (
    <div className={`space-y-2.5 text-[13.5px] sm:text-[14px] leading-[1.68] text-[#292926] dark:text-[#EFECE4] ${className}`}>
      {blocks.map((block, bIdx) => {
        if (block.isCode) {
          const lines = block.raw.replace(/^\n/, "").split("\n");
          const first = lines[0]?.trim() ?? "";
          const hasLang = /^[a-z0-9_+-]{1,18}$/i.test(first) && lines.length > 1;
          const codeBody = hasLang ? lines.slice(1).join("\n") : block.raw.trim();
          return (
            <pre
              key={bIdx}
              className="mj-scroll overflow-x-auto rounded-xl border border-[#B85635]/18 dark:border-[#E39476]/20 bg-[#222220] text-[#F5EFE9] p-3.5 font-[family-name:var(--font-code)] text-[12px] leading-relaxed"
            >
              {hasLang && (
                <div className="mb-1.5 text-[10px] hw-mono text-[#E39476]/80">{first}</div>
              )}
              <code>{codeBody}</code>
            </pre>
          );
        }

        const lines = block.raw.split("\n");
        const nodes: React.ReactNode[] = [];
        let listItems: Array<{ ordered: boolean; text: string }> = [];

        const flushList = (key: string) => {
          if (listItems.length === 0) return;
          const ordered = listItems[0].ordered;
          const Tag = ordered ? "ol" : "ul";
          nodes.push(
            <Tag
              key={key}
              className={`space-y-1.5 pl-5 ${ordered ? "list-decimal" : "list-disc"} marker:text-[#B85635] dark:marker:text-[#E6A084]`}
            >
              {listItems.map((item, i) => (
                <li key={i} className="pl-0.5">
                  {renderInline(item.text)}
                </li>
              ))}
            </Tag>,
          );
          listItems = [];
        };

        lines.forEach((rawLine, lIdx) => {
          const line = rawLine.trim();
          if (!line) {
            flushList(`l-${bIdx}-${lIdx}`);
            return;
          }
          const bullet = line.match(/^(?:[-*•])\s+(.+)$/);
          if (bullet) {
            if (listItems.length > 0 && listItems[0].ordered) flushList(`lo-${bIdx}-${lIdx}`);
            listItems.push({ ordered: false, text: bullet[1] });
            return;
          }
          const num = line.match(/^\d+[.)]\s+(.+)$/);
          if (num) {
            if (listItems.length > 0 && !listItems[0].ordered) flushList(`lu-${bIdx}-${lIdx}`);
            listItems.push({ ordered: true, text: num[1] });
            return;
          }
          flushList(`p-${bIdx}-${lIdx}`);
          if (line.startsWith("### ")) {
            nodes.push(
              <h4 key={`h3-${bIdx}-${lIdx}`} className="pt-1.5 text-[14px] font-bold text-[#141413] dark:text-[#FAF9F5]">
                {renderInline(line.slice(4))}
              </h4>,
            );
          } else if (line.startsWith("## ")) {
            nodes.push(
              <h3 key={`h2-${bIdx}-${lIdx}`} className="pt-2 text-[15.5px] font-bold tracking-tight text-[#141413] dark:text-[#FAF9F5]">
                {renderInline(line.slice(3))}
              </h3>,
            );
          } else if (line.startsWith("# ")) {
            nodes.push(
              <h2 key={`h1-${bIdx}-${lIdx}`} className="pt-1 hw-display-heading text-[1.75rem] text-[#141413] dark:text-[#FAF9F5]">
                {renderInline(line.slice(2))}
              </h2>,
            );
          } else {
            nodes.push(<p key={`t-${bIdx}-${lIdx}`}>{renderInline(line)}</p>);
          }
        });
        flushList(`end-${bIdx}`);

        return <React.Fragment key={bIdx}>{nodes}</React.Fragment>;
      })}
    </div>
  );
}

/** Elevated glass modal used across workspace views */
function ModalShell({
  open,
  title,
  subtitle,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[130] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141413]/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="relative z-10 w-full sm:max-w-lg max-h-[88dvh] overflow-hidden rounded-t-3xl sm:rounded-2xl border border-[#B85635]/20 dark:border-[#E39476]/25 bg-[#FAF9F5] dark:bg-[#242422] text-[#141413] dark:text-[#FAF9F5] shadow-[0_28px_80px_rgba(24,2,5,0.48)] flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 px-6 py-4.5">
              <div>
                <h2 className="text-[16.5px] font-bold tracking-tight">{title}</h2>
                {subtitle && (
                  <p className="text-[12px] text-[#6B6860] dark:text-[#C7C4BA]/72 mt-0.5">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="grid size-8 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/75 hover:bg-[#B85635]/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="mj-scroll flex-1 overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const INPUT_CLS =
  "w-full rounded-xl border border-[#B85635]/18 dark:border-white/14 bg-white dark:bg-[#1B1B19] px-3.5 py-2.5 text-[13.5px] text-[#141413] dark:text-[#FAF9F5] placeholder:text-[#6E6B63]/60 dark:placeholder:text-[#B5B2A8]/42 focus:outline-none focus:border-[#B85635] dark:focus:border-[#E6A084] focus:ring-2 focus:ring-[#B85635]/12 dark:focus:ring-[#E6A084]/15 transition";

const LABEL_CLS = "block text-[11.5px] font-semibold text-[#6B3624] dark:text-[#D4D1C7] mb-1.5";

/* =========================================================
   1. AGENTS (BOT MODE)
   ========================================================= */
export function AgentsView({
  agents,
  sessionCounts,
  defaultModel,
  onSave,
  onToggle,
  onDelete,
  onStartChat,
}: {
  agents: AgentProfile[];
  sessionCounts: Record<string, number>;
  defaultModel: ModelId;
  onSave: (input: {
    id?: string;
    name: string;
    role: string;
    systemPrompt: string;
    model: ModelId;
    accent: AgentAccent;
  }) => Promise<void>;
  onToggle: (agent: AgentProfile) => Promise<void>;
  onDelete: (agent: AgentProfile) => Promise<void>;
  onStartChat: (agent: AgentProfile) => Promise<void>;
}) {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<AgentProfile | null>(null);
  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState("");
  const [systemPrompt, setSystemPrompt] = React.useState("");
  const [model, setModel] = React.useState<ModelId>(defaultModel);
  const [accent, setAccent] = React.useState<AgentAccent>("maroon");
  const [saving, setSaving] = React.useState(false);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setRole("");
    setSystemPrompt("");
    setModel(defaultModel);
    setAccent("maroon");
    setModalOpen(true);
  };

  const openEdit = (agent: AgentProfile) => {
    setEditing(agent);
    setName(agent.name);
    setRole(agent.role);
    setSystemPrompt(agent.systemPrompt);
    setModel(agent.model);
    setAccent(agent.accent);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !systemPrompt.trim()) return;
    setSaving(true);
    try {
      await onSave({ id: editing?.id, name, role, systemPrompt, model, accent });
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mj-scroll flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-7 pb-28 md:pb-10">
      <div className="mx-auto max-w-5xl space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 pb-5">
          <div>
            <span className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
              Bot Mode · {agents.length} {agents.length === 1 ? "agent" : "agents"}
            </span>
            <h1 className="hw-display-heading text-[2.4rem] sm:text-[2.9rem] mt-1">Agents</h1>
            <p className="text-[13.5px] text-[#6B6860] dark:text-[#C7C4BA]/75 mt-1">
              Each bot carries its own instruction prompt, model choice, and dedicated chat threads.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold shadow-[0_8px_22px_rgba(184,86,53,0.28)] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <Plus className="size-4" />
            <span>New agent</span>
          </button>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {agents.map((agent) => {
            const count = sessionCounts[agent.id] ?? 0;
            const paused = agent.status === "paused";
            return (
              <motion.article
                key={agent.id}
                layout
                className={`group rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] overflow-hidden shadow-[0_10px_30px_rgba(20,20,19,0.05)] transition-all hover:border-[#B85635]/34 dark:hover:border-[#E39476]/34 ${
                  paused ? "opacity-72" : ""
                }`}
              >
                <div className={`relative overflow-hidden px-5 py-4 ${getAgentBannerClass(agent.accent)}`}>
                  <img
                    src={getAgentArt(agent.accent)}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className={`pointer-events-none select-none absolute inset-0 size-full object-cover scale-125 grayscale sepia-[.28] ${
                      agent.accent === "ivory"
                        ? "opacity-14 mix-blend-multiply dark:mix-blend-screen"
                        : "opacity-24 mix-blend-screen"
                    }`}
                  />
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                          agent.accent === "ivory"
                            ? "bg-[#B85635] text-[#FAF9F5]"
                            : "bg-black/28 ring-1 ring-[#E39476]/45 text-[#E39476]"
                        }`}
                      >
                        {agent.accent === "maroon" ? (
                          <SuryaEmblemIcon className="size-4.5" />
                        ) : (
                          <FlippedWingMark className="h-4.5" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-[16px] font-bold leading-tight truncate">{agent.name}</h2>
                        <p className="text-[12px] opacity-82 truncate mt-0.5">{agent.role}</p>
                      </div>
                    </div>
                    <span className="hw-mono text-[9.5px] font-semibold px-2 py-0.5 rounded-md bg-black/20 backdrop-blur-sm shrink-0">
                      {paused ? "Paused" : "Active"}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-[12.8px] leading-relaxed text-[#5B5851] dark:text-[#CFCBC1]/80 line-clamp-3 min-h-[3.7rem]">
                    {agent.systemPrompt}
                  </p>

                  <div className="flex items-center justify-between text-[11.5px] text-[#6E6B63] dark:text-[#B5B2A8]/70 border-t border-[#B85635]/10 dark:border-white/10 pt-3.5 tabular-nums">
                    <span className="font-medium text-[#B85635] dark:text-[#E6A084]">
                      {getModelLabel(agent.model)}
                    </span>
                    <span>
                      {count} {count === 1 ? "session" : "sessions"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => void onStartChat(agent)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#B85635]/10 dark:bg-[#E39476]/14 hover:bg-[#B85635] dark:hover:bg-[#D97757] text-[#B85635] dark:text-[#EDB59E] hover:text-[#FAF9F5] px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>Start chat</span>
                      <ArrowUpRight className="size-3.5" />
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title={paused ? "Activate agent" : "Pause agent"}
                        onClick={() => void onToggle(agent)}
                        className="grid size-8.5 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/75 hover:bg-[#B85635]/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
                      </button>
                      <button
                        type="button"
                        title="Edit agent"
                        onClick={() => openEdit(agent)}
                        className="grid size-8.5 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/75 hover:bg-[#B85635]/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      {agents.length > 1 && (
                        <button
                          type="button"
                          title="Delete agent"
                          onClick={() => void onDelete(agent)}
                          className="grid size-8.5 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/75 hover:bg-[#DC2626]/12 hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] transition-colors cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ModalShell
        open={modalOpen}
        title={editing ? `Edit ${editing.name}` : "Create new agent"}
        subtitle="Define how this perfelyniX's agent thinks, formats outputs, and routes inference."
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LABEL_CLS} htmlFor="agent-name">Name</label>
            <input
              id="agent-name"
              required
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Engineering, Community, Finance"
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="agent-role">Role headline</label>
            <input
              id="agent-role"
              required
              maxLength={80}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Architecture reviews & release checklists"
              className={INPUT_CLS}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLS} htmlFor="agent-model">Model</label>
              <select
                id="agent-model"
                value={model}
                onChange={(e) => setModel(e.target.value as ModelId)}
                className={INPUT_CLS}
              >
                {MODEL_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Card theme</label>
              <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                {(
                  [
                    { id: "maroon", swatch: "bg-[#B85635]" },
                    { id: "gold", swatch: "bg-[#C15F3C]" },
                    { id: "obsidian", swatch: "bg-[#262624]" },
                    { id: "ivory", swatch: "bg-[#E2D6C3]" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.id}
                    onClick={() => setAccent(item.id)}
                    className={`h-9 rounded-xl ${item.swatch} cursor-pointer transition-transform ${
                      accent === item.id ? "ring-2 ring-offset-2 ring-[#B85635] dark:ring-[#E6A084] dark:ring-offset-[#242422] scale-105" : "opacity-75 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="agent-prompt">System instructions</label>
            <textarea
              id="agent-prompt"
              required
              rows={5}
              maxLength={2000}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              placeholder="Describe the agent's expertise, response format, and guardrails..."
              className={`${INPUT_CLS} mj-scroll resize-y`}
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#B85635]/18 dark:border-white/14 px-4 py-2 text-[13px] font-medium hover:bg-[#B85635]/6 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-5 py-2 text-[13px] font-semibold disabled:opacity-60 cursor-pointer"
            >
              {saving && <Loader2 className="size-3.5 animate-spin" />}
              <span>{editing ? "Save changes" : "Create agent"}</span>
            </button>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}

/* =========================================================
   2. LONTAR MEMORY & SKILLS
   ========================================================= */
export function MemoryView({
  memories,
  onSave,
  onTogglePin,
  onDelete,
}: {
  memories: MemoryEntry[];
  onSave: (input: {
    id?: string;
    kind: MemoryKind;
    title: string;
    content: string;
    tag: string;
    pinned?: boolean;
  }) => Promise<void>;
  onTogglePin: (entry: MemoryEntry) => Promise<void>;
  onDelete: (entry: MemoryEntry) => Promise<void>;
}) {
  const [filterKind, setFilterKind] = React.useState<"all" | MemoryKind>("all");
  const [queryText, setQueryText] = React.useState("");
  const [activeTag, setActiveTag] = React.useState<string | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<MemoryEntry | null>(null);
  const [kind, setKind] = React.useState<MemoryKind>("memory");
  const [title, setTitle] = React.useState("");
  const [tag, setTag] = React.useState("workflow");
  const [content, setContent] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const tags = React.useMemo(
    () => Array.from(new Set(memories.map((m) => m.tag))).sort(),
    [memories],
  );

  const visible = React.useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return memories.filter((m) => {
      if (filterKind !== "all" && m.kind !== filterKind) return false;
      if (activeTag && m.tag !== activeTag) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.content.toLowerCase().includes(q) ||
        m.tag.toLowerCase().includes(q)
      );
    });
  }, [memories, filterKind, activeTag, queryText]);

  const pinnedCount = memories.filter((m) => m.pinned).length;

  const openCreate = (presetKind: MemoryKind = "memory") => {
    setEditing(null);
    setKind(presetKind);
    setTitle("");
    setTag(presetKind === "skill" ? "workflow" : "context");
    setContent("");
    setModalOpen(true);
  };

  const openEdit = (entry: MemoryEntry) => {
    setEditing(entry);
    setKind(entry.kind);
    setTitle(entry.title);
    setTag(entry.tag);
    setContent(entry.content);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      await onSave({
        id: editing?.id,
        kind,
        title,
        content,
        tag: tag || "general",
        pinned: editing ? editing.pinned : true,
      });
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mj-scroll flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-7 pb-28 md:pb-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 pb-5">
          <div>
            <span className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
              Lontar Vault · {pinnedCount} pinned to AI context
            </span>
            <h1 className="hw-display-heading text-[2.4rem] sm:text-[2.9rem] mt-1">
              Memory &amp; Skills
            </h1>
            <p className="text-[13.5px] text-[#6B6860] dark:text-[#C7C4BA]/75 mt-1">
              Pinned entries are automatically injected into every agent conversation and routine run.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openCreate("skill")}
              className="rounded-xl border border-[#B85635]/22 dark:border-[#E39476]/28 hover:bg-[#B85635]/8 px-3.5 py-2.5 text-[12.5px] font-semibold transition-colors cursor-pointer"
            >
              + New skill
            </button>
            <button
              type="button"
              onClick={() => openCreate("memory")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-4 py-2.5 text-[12.5px] font-semibold shadow-[0_8px_22px_rgba(184,86,53,0.28)] transition-all cursor-pointer"
            >
              <Plus className="size-4" />
              <span>New memory</span>
            </button>
          </div>
        </header>

        {/* Controls row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-xl border border-[#B85635]/14 dark:border-white/12 bg-[#F2EBE0] dark:bg-[#111110] p-1 self-start">
            {(
              [
                { id: "all", label: `All (${memories.length})` },
                { id: "memory", label: "Memories" },
                { id: "skill", label: "Skills" },
              ] as const
            ).map((tab) => {
              const active = filterKind === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterKind(tab.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-[#FAF9F5]"
                      : "text-[#6B6860] dark:text-[#C7C4BA]/72 hover:text-[#141413] dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lontar-tab"
                      transition={{ type: "spring", stiffness: 460, damping: 35 }}
                      className="absolute inset-0 rounded-lg bg-[#B85635]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[#6E6B63]" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Search vault..."
              className="w-full rounded-xl border border-[#B85635]/16 dark:border-white/12 bg-white dark:bg-[#242422] pl-9 pr-3 py-2 text-[12.8px] focus:outline-none focus:border-[#B85635] dark:focus:border-[#E6A084]"
            />
          </div>
        </div>

        {tags.length > 0 && (
          <div className="mj-scroll-none flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                activeTag === null
                  ? "bg-[#141413] text-[#FAF9F5] dark:bg-[#E39476] dark:text-[#1A1A18]"
                  : "bg-[#EFE8DC] dark:bg-white/[0.06] text-[#6B6860] dark:text-[#C7C4BA]/78 hover:bg-[#E5DBCA]"
              }`}
            >
              All tags
            </button>
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTag((cur) => (cur === t ? null : t))}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  activeTag === t
                    ? "bg-[#B85635] text-[#FAF9F5]"
                    : "bg-[#EFE8DC] dark:bg-white/[0.06] text-[#6B6860] dark:text-[#C7C4BA]/78 hover:bg-[#E5DBCA]"
                }`}
              >
                #{t}
              </button>
            ))}
          </div>
        )}

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#B85635]/24 dark:border-white/16 p-12 text-center space-y-2">
            <p className="text-sm font-semibold">No matching entries in Lontar</p>
            <p className="text-xs text-[#6E6B63] dark:text-[#B5B2A8]/70">
              Try clearing your filter or add a reusable fact or workflow skill.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {visible.map((entry) => (
              <article
                key={entry.id}
                className={`rounded-2xl border p-5 bg-white dark:bg-[#242422] space-y-3 transition-colors ${
                  entry.pinned
                    ? "border-[#B85635]/30 dark:border-[#E39476]/36 shadow-[0_8px_24px_rgba(184,86,53,0.06)]"
                    : "border-[#B85635]/12 dark:border-white/10"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-[10.5px]">
                      <span className="hw-mono font-semibold text-[#B85635] dark:text-[#E6A084]">
                        {entry.kind === "skill" ? "Skill" : "Memory"}
                      </span>
                      <span className="opacity-35">·</span>
                      <span className="text-[#6E6B63] dark:text-[#B5B2A8]/70">#{entry.tag}</span>
                    </div>
                    <h2 className="text-[15px] font-bold leading-snug">{entry.title}</h2>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      title={entry.pinned ? "Unpin from AI context" : "Pin to AI context"}
                      onClick={() => void onTogglePin(entry)}
                      className={`grid size-8 place-items-center rounded-xl transition-colors cursor-pointer ${
                        entry.pinned
                          ? "bg-[#B85635] text-[#FAF9F5] dark:bg-[#E39476] dark:text-[#1B1B19]"
                          : "text-[#6B6860] dark:text-[#C7C4BA]/65 hover:bg-[#B85635]/10"
                      }`}
                    >
                      <Pin className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Edit"
                      onClick={() => openEdit(entry)}
                      className="grid size-8 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/65 hover:bg-[#B85635]/10 transition-colors cursor-pointer"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => void onDelete(entry)}
                      className="grid size-8 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/65 hover:bg-[#DC2626]/12 hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] transition-colors cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-[13px] leading-relaxed text-[#56534C] dark:text-[#DFD8CC]/82 whitespace-pre-wrap">
                  {entry.content}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>

      <ModalShell
        open={modalOpen}
        title={editing ? "Edit Lontar entry" : kind === "skill" ? "New procedural skill" : "New memory note"}
        subtitle="Pinning keeps this note active inside every prompt sent to your agents."
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLS} htmlFor="mem-kind">Type</label>
              <select
                id="mem-kind"
                value={kind}
                onChange={(e) => setKind(e.target.value as MemoryKind)}
                className={INPUT_CLS}
              >
                <option value="memory">Memory (Fact / Preference)</option>
                <option value="skill">Skill (Reusable Procedure)</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS} htmlFor="mem-tag">Tag</label>
              <input
                id="mem-tag"
                required
                maxLength={32}
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="brand, coding, workflow"
                className={INPUT_CLS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="mem-title">Title</label>
            <input
              id="mem-title"
              required
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Tone & Formatting Standards"
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="mem-content">Instructions / Knowledge</label>
            <textarea
              id="mem-content"
              required
              rows={5}
              maxLength={4000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write durable preferences, facts, or step-by-step instructions..."
              className={`${INPUT_CLS} mj-scroll resize-y`}
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#B85635]/18 dark:border-white/14 px-4 py-2 text-[13px] font-medium hover:bg-[#B85635]/6 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-5 py-2 text-[13px] font-semibold disabled:opacity-60 cursor-pointer"
            >
              {saving && <Loader2 className="size-3.5 animate-spin" />}
              <span>{editing ? "Save entry" : "Save to Lontar"}</span>
            </button>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}

/* =========================================================
   3. ROUTINES (SCHEDULED AUTOMATION)
   ========================================================= */
export function RoutinesView({
  routines,
  agents,
  runningId,
  latestReports,
  onSave,
  onToggle,
  onRunNow,
  onSaveReportToLibrary,
  onDelete,
}: {
  routines: ScheduledRoutine[];
  agents: AgentProfile[];
  runningId: string | null;
  latestReports: Record<string, string>;
  onSave: (input: {
    id?: string;
    agentId: string;
    title: string;
    prompt: string;
    cadence: string;
    channel: RoutineChannel;
  }) => Promise<void>;
  onToggle: (routine: ScheduledRoutine) => Promise<void>;
  onRunNow: (routine: ScheduledRoutine) => Promise<void>;
  onSaveReportToLibrary: (routine: ScheduledRoutine, report: string) => Promise<void>;
  onDelete: (routine: ScheduledRoutine) => Promise<void>;
}) {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<ScheduledRoutine | null>(null);
  const [title, setTitle] = React.useState("");
  const [agentId, setAgentId] = React.useState(agents[0]?.id ?? "ops");
  const [cadence, setCadence] = React.useState("Every weekday · 08:30 WIB");
  const [channel, setChannel] = React.useState<RoutineChannel>("Discord");
  const [prompt, setPrompt] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setAgentId(agents[0]?.id ?? "ops");
    setCadence("Every weekday · 08:30 WIB");
    setChannel("Discord");
    setPrompt("");
    setModalOpen(true);
  };

  const openEdit = (r: ScheduledRoutine) => {
    setEditing(r);
    setTitle(r.title);
    setAgentId(agents.some((a) => a.id === r.agentId) ? r.agentId : (agents[0]?.id ?? "ops"));
    setCadence(r.cadence);
    setChannel(r.channel);
    setPrompt(r.prompt);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !prompt.trim()) return;
    setSaving(true);
    try {
      await onSave({ id: editing?.id, agentId, title, prompt, cadence, channel });
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mj-scroll flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-7 pb-28 md:pb-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 pb-5">
          <div>
            <span className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
              Automation · {routines.filter((r) => r.enabled).length} active
            </span>
            <h1 className="hw-display-heading text-[2.4rem] sm:text-[2.9rem] mt-1">Routines</h1>
            <p className="text-[13.5px] text-[#6B6860] dark:text-[#C7C4BA]/75 mt-1">
              Schedule recurring instructions for any agent, or trigger a live execution immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold shadow-[0_8px_22px_rgba(184,86,53,0.28)] cursor-pointer"
          >
            <Plus className="size-4" />
            <span>New routine</span>
          </button>
        </header>

        {routines.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#B85635]/24 dark:border-white/16 p-12 text-center space-y-2">
            <p className="text-sm font-semibold">No routines configured yet</p>
            <p className="text-xs text-[#6E6B63] dark:text-[#B5B2A8]/70">
              Create your first morning digest or weekly executive briefing.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {routines.map((routine) => {
              const agent = agents.find((a) => a.id === routine.agentId);
              const isRunning = runningId === routine.id;
              const liveReport = latestReports[routine.id];
              return (
                <article
                  key={routine.id}
                  className="rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] p-5 sm:p-6 space-y-4 shadow-[0_8px_26px_rgba(20,20,19,0.04)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#6E6B63] dark:text-[#B5B2A8]/75">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#B85635] dark:text-[#E6A084]">
                          <Clock className="size-3" />
                          {routine.cadence}
                        </span>
                        <span className="opacity-35">·</span>
                        <span>{agent?.name ?? "Agent"}</span>
                        <span className="opacity-35">·</span>
                        <span>{routine.channel}</span>
                        <span className="opacity-35">·</span>
                        <span className="tabular-nums">{routine.runCount} runs</span>
                      </div>
                      <h2 className="text-[16.5px] font-bold tracking-tight">{routine.title}</h2>
                      <p className="text-[13px] leading-relaxed text-[#5E5B54] dark:text-[#CFCBC1]/78">
                        {routine.prompt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isRunning}
                        onClick={() => void onRunNow(routine)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-3.5 py-2 text-[12.5px] font-semibold disabled:opacity-65 transition-colors cursor-pointer"
                      >
                        {isRunning ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          <Play className="size-3.5" />
                        )}
                        <span>{isRunning ? "Running..." : "Run now"}</span>
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={routine.enabled}
                        aria-label={`Toggle ${routine.title}`}
                        onClick={() => void onToggle(routine)}
                        className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                          routine.enabled
                            ? "bg-[#B85635] dark:bg-[#E39476]"
                            : "bg-[#DDD3C5] dark:bg-white/16"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white dark:bg-[#1F1F1D] shadow transition-transform ${
                            routine.enabled ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        title="Edit routine"
                        onClick={() => openEdit(routine)}
                        className="grid size-8.5 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/72 hover:bg-[#B85635]/10 cursor-pointer"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete routine"
                        onClick={() => void onDelete(routine)}
                        className="grid size-8.5 place-items-center rounded-xl text-[#6B6860] dark:text-[#C7C4BA]/72 hover:bg-[#DC2626]/12 hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>

                  {liveReport ? (
                    <div className="rounded-xl border border-[#B85635]/22 dark:border-[#E39476]/28 bg-[#F8F3EB] dark:bg-[#1B1B19] p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="hw-mono text-[10px] font-semibold text-[#B85635] dark:text-[#E6A084]">
                          Latest live output
                        </span>
                        <button
                          type="button"
                          onClick={() => void onSaveReportToLibrary(routine, liveReport)}
                          className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#B85635] dark:text-[#E6A084] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <BookmarkPlus className="size-3.5" />
                          <span>Save to Library</span>
                        </button>
                      </div>
                      <SafeMarkdown content={liveReport} className="text-[13px]" />
                    </div>
                  ) : routine.lastRunSummary ? (
                    <div className="rounded-xl border border-[#B85635]/10 dark:border-white/8 bg-[#F9F5EE] dark:bg-[#1B1B19] px-4 py-3 text-[12.5px] leading-relaxed text-[#646159] dark:text-[#DCD5C9]/76">
                      <span className="font-semibold text-[#141413] dark:text-[#FAF9F5]">Last run: </span>
                      {routine.lastRunSummary}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ModalShell
        open={modalOpen}
        title={editing ? "Edit routine" : "Create scheduled routine"}
        subtitle="Combine a recurring cadence with an agent and preferred output channel."
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LABEL_CLS} htmlFor="rtn-title">Routine title</label>
            <input
              id="rtn-title"
              required
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Morning Priorities Digest"
              className={INPUT_CLS}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLS} htmlFor="rtn-agent">Assigned agent</label>
              <select
                id="rtn-agent"
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                className={INPUT_CLS}
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS} htmlFor="rtn-channel">Delivery channel</label>
              <select
                id="rtn-channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value as RoutineChannel)}
                className={INPUT_CLS}
              >
                {(["Web", "Telegram", "Discord", "Slack", "Email"] as RoutineChannel[]).map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="rtn-cadence">Cadence</label>
            <input
              id="rtn-cadence"
              required
              maxLength={60}
              value={cadence}
              onChange={(e) => setCadence(e.target.value)}
              placeholder="e.g. Every Friday · 16:00 WIB"
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="rtn-prompt">Prompt instruction</label>
            <textarea
              id="rtn-prompt"
              required
              rows={4}
              maxLength={1500}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Tell your agent exactly what to draft or check on every run..."
              className={`${INPUT_CLS} mj-scroll resize-y`}
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#B85635]/18 dark:border-white/14 px-4 py-2 text-[13px] font-medium hover:bg-[#B85635]/6 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-5 py-2 text-[13px] font-semibold disabled:opacity-60 cursor-pointer"
            >
              {saving && <Loader2 className="size-3.5 animate-spin" />}
              <span>{editing ? "Save routine" : "Create routine"}</span>
            </button>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}

/* =========================================================
   4. LIBRARY (SAVED ARTIFACTS)
   ========================================================= */
export function LibraryView({
  artifacts,
  onSave,
  onDelete,
  onCopied,
}: {
  artifacts: LibraryArtifact[];
  onSave: (input: {
    id?: string;
    title: string;
    category: ArtifactCategory;
    summary: string;
    content: string;
  }) => Promise<void>;
  onDelete: (artifact: LibraryArtifact) => Promise<void>;
  onCopied: (label: string) => void;
}) {
  const [categoryFilter, setCategoryFilter] = React.useState<"All" | ArtifactCategory>("All");
  const [selectedId, setSelectedId] = React.useState<string | null>(artifacts[0]?.id ?? null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<LibraryArtifact | null>(null);
  const [title, setTitle] = React.useState("");
  const [category, setCategory] = React.useState<ArtifactCategory>("Brief");
  const [summary, setSummary] = React.useState("");
  const [content, setContent] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const filtered = React.useMemo(
    () =>
      categoryFilter === "All"
        ? artifacts
        : artifacts.filter((a) => a.category === categoryFilter),
    [artifacts, categoryFilter],
  );

  const active = filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? null;

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setCategory("Brief");
    setSummary("");
    setContent("");
    setModalOpen(true);
  };

  const openEdit = (docItem: LibraryArtifact) => {
    setEditing(docItem);
    setTitle(docItem.title);
    setCategory(docItem.category);
    setSummary(docItem.summary);
    setContent(docItem.content);
    setModalOpen(true);
  };

  const handleExportMd = (docItem: LibraryArtifact) => {
    const slug = docItem.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "artifact";
    const blob = new Blob([docItem.content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug}.md`;
    link.click();
    URL.revokeObjectURL(url);
    onCopied(`Exported ${slug}.md`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      await onSave({ id: editing?.id, title, category, summary, content });
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mj-scroll flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-7 pb-28 md:pb-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 pb-5">
          <div>
            <span className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
              Archive · {artifacts.length} saved
            </span>
            <h1 className="hw-display-heading text-[2.4rem] sm:text-[2.9rem] mt-1">Library</h1>
            <p className="text-[13.5px] text-[#6B6860] dark:text-[#C7C4BA]/75 mt-1">
              One-page briefs, reports, memos, and saved agent responses ready to edit or export as Markdown.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold shadow-[0_8px_22px_rgba(184,86,53,0.28)] cursor-pointer"
          >
            <Plus className="size-4" />
            <span>New document</span>
          </button>
        </header>

        <div className="mj-scroll-none flex items-center gap-1.5 overflow-x-auto pb-1">
          {(["All", "Brief", "Report", "Skill Doc", "Memo"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? "bg-[#B85635] text-[#FAF9F5]"
                  : "bg-[#EFE8DC] dark:bg-white/[0.06] text-[#6B6860] dark:text-[#C7C4BA]/78 hover:bg-[#E5DAC8]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#B85635]/24 dark:border-white/16 p-12 text-center space-y-2">
            <p className="text-sm font-semibold">No documents in this category</p>
            <p className="text-xs text-[#6E6B63] dark:text-[#B5B2A8]/70">
              Save any assistant reply in Chats or create a new document above.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-[310px_minmax(0,1fr)] items-start">
            <div className="space-y-2">
              {filtered.map((item) => {
                const isSelected = active?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#B85635]/45 dark:border-[#E39476]/45 bg-white dark:bg-[#1E1E1C] shadow-[0_10px_28px_rgba(184,86,53,0.08)]"
                        : "border-[#B85635]/12 dark:border-white/10 bg-white/60 dark:bg-[#1F1F1D]/65 hover:bg-white dark:hover:bg-[#1B1B19]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] hw-mono text-[#B85635] dark:text-[#E6A084]">
                      <span>{item.category}</span>
                      <span className="opacity-70">{item.sourceAgent}</span>
                    </div>
                    <div className="text-[14px] font-bold leading-snug mt-1 line-clamp-1">
                      {item.title}
                    </div>
                    {item.summary && (
                      <p className="text-[12px] text-[#6B6860] dark:text-[#C7C4BA]/70 mt-1 line-clamp-2">
                        {item.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {active && (
              <div className="rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] p-6 sm:p-8 shadow-[0_12px_34px_rgba(20,20,19,0.05)] space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 pb-4">
                  <div className="min-w-0 space-y-1">
                    <div className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
                      {active.category} · {active.sourceAgent}
                    </div>
                    <h2 className="text-[20px] sm:text-[22px] font-bold tracking-tight leading-snug">
                      {active.title}
                    </h2>
                    {active.summary && (
                      <p className="text-[13px] text-[#6B6860] dark:text-[#C7C4BA]/74">
                        {active.summary}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard?.writeText(active.content);
                        onCopied("Copied document to clipboard");
                      }}
                      title="Copy Markdown"
                      className="grid size-8.5 place-items-center rounded-xl border border-[#B85635]/16 dark:border-white/12 hover:bg-[#B85635]/8 cursor-pointer"
                    >
                      <Copy className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExportMd(active)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#B85635]/18 dark:border-[#E39476]/26 hover:bg-[#B85635]/8 px-3 py-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <Download className="size-3.5" />
                      <span>.md</span>
                    </button>
                    <button
                      type="button"
                      title="Edit document"
                      onClick={() => openEdit(active)}
                      className="grid size-8.5 place-items-center rounded-xl border border-[#B85635]/16 dark:border-white/12 hover:bg-[#B85635]/8 cursor-pointer"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Delete document"
                      onClick={() => void onDelete(active)}
                      className="grid size-8.5 place-items-center rounded-xl border border-[#B85635]/16 dark:border-white/12 hover:bg-[#DC2626]/12 hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                <SafeMarkdown content={active.content} />
              </div>
            )}
          </div>
        )}
      </div>

      <ModalShell
        open={modalOpen}
        title={editing ? "Edit document" : "New library document"}
        subtitle="Markdown headings, bold, italics, lists, and code fences are supported."
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-[1fr_140px] gap-3">
            <div>
              <label className={LABEL_CLS} htmlFor="doc-title">Title</label>
              <input
                id="doc-title"
                required
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Launch Checklist"
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS} htmlFor="doc-cat">Category</label>
              <select
                id="doc-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ArtifactCategory)}
                className={INPUT_CLS}
              >
                {(["Brief", "Report", "Skill Doc", "Memo"] as ArtifactCategory[]).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="doc-sum">Short summary</label>
            <input
              id="doc-sum"
              maxLength={300}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Optional 1-line summary shown in the archive list"
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="doc-body">Content (Markdown)</label>
            <textarea
              id="doc-body"
              required
              rows={8}
              maxLength={16000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="# Heading&#10;&#10;Write your brief or memo..."
              className={`${INPUT_CLS} mj-scroll resize-y font-[family-name:var(--font-code)] text-[12.5px]`}
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#B85635]/18 dark:border-white/14 px-4 py-2 text-[13px] font-medium hover:bg-[#B85635]/6 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-5 py-2 text-[13px] font-semibold disabled:opacity-60 cursor-pointer"
            >
              {saving && <Loader2 className="size-3.5 animate-spin" />}
              <span>{editing ? "Update document" : "Save document"}</span>
            </button>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}

/* =========================================================
   5. CHANNELS (MESSAGING GATEWAY)
   ========================================================= */
export function ChannelsView({
  channels,
  onSaveChannel,
  onCopied,
}: {
  channels: ChannelConnection[];
  onSaveChannel: (channel: ChannelConnection) => Promise<void>;
  onCopied: (label: string) => void;
}) {
  const [drafts, setDrafts] = React.useState<Record<string, { handle: string; mode: ChannelMode }>>({});
  const [savingId, setSavingId] = React.useState<string | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const getDraft = (ch: ChannelConnection) =>
    drafts[ch.id] ?? { handle: ch.handle, mode: ch.mode };

  const connectedCount = channels.filter((c) => c.connected).length;

  const commit = async (ch: ChannelConnection, overrides?: Partial<ChannelConnection>) => {
    const d = getDraft(ch);
    setSavingId(ch.id);
    try {
      await onSaveChannel({
        ...ch,
        handle: d.handle,
        mode: d.mode,
        ...overrides,
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="mj-scroll flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-7 pb-28 md:pb-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="border-b border-[#B85635]/12 dark:border-white/10 pb-5">
          <span className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
            Gateway · {connectedCount} of {channels.length} enabled
          </span>
          <h1 className="hw-display-heading text-[2.4rem] sm:text-[2.9rem] mt-1">Channels</h1>
          <p className="text-[13.5px] text-[#6B6860] dark:text-[#C7C4BA]/75 mt-1">
            Configure handles and reply rules for your messaging surfaces, then pair via CLI when running locally or in cloud.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {channels.map((ch) => {
            const spec = DEFAULT_CHANNEL_SPECS.find((s) => s.id === ch.id);
            const d = getDraft(ch);
            const dirty = d.handle !== ch.handle || d.mode !== ch.mode;
            const busy = savingId === ch.id;
            const cmd = `perfelynix gateway connect ${spec?.cliTarget ?? ch.id}`;

            return (
              <article
                key={ch.id}
                className={`rounded-2xl border p-5 bg-white dark:bg-[#242422] space-y-4 transition-colors ${
                  ch.connected
                    ? "border-[#B85635]/34 dark:border-[#E39476]/36"
                    : "border-[#B85635]/12 dark:border-white/10"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[16px] font-bold">{ch.provider}</h2>
                    <p className="text-[12.2px] text-[#6B6860] dark:text-[#C7C4BA]/74 mt-0.5">
                      {spec?.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={ch.connected}
                    disabled={busy}
                    aria-label={`Enable ${ch.provider}`}
                    onClick={() => void commit(ch, { connected: !ch.connected })}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      ch.connected
                        ? "bg-[#B85635] dark:bg-[#E39476]"
                        : "bg-[#DDD3C5] dark:bg-white/16"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white dark:bg-[#1F1F1D] shadow transition-transform ${
                        ch.connected ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-medium text-[#6B6860] dark:text-[#C7C4BA]/75 mb-1">
                      Target handle
                    </label>
                    <input
                      type="text"
                      maxLength={120}
                      value={d.handle}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [ch.id]: { ...d, handle: e.target.value },
                        }))
                      }
                      placeholder={spec?.placeholder}
                      className="w-full rounded-xl border border-[#B85635]/16 dark:border-white/12 bg-[#F7F6F0] dark:bg-[#1B1B19] px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#B85635] dark:focus:border-[#E6A084]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#6B6860] dark:text-[#C7C4BA]/75 mb-1">
                      Policy
                    </label>
                    <select
                      value={d.mode}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [ch.id]: { ...d, mode: e.target.value as ChannelMode },
                        }))
                      }
                      className="w-full rounded-xl border border-[#B85635]/16 dark:border-white/12 bg-[#F7F6F0] dark:bg-[#1B1B19] px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#B85635] dark:focus:border-[#E6A084]"
                    >
                      <option value="Read & Reply">Read &amp; Reply</option>
                      <option value="Draft Approval">Draft Approval</option>
                      <option value="Alerts Only">Alerts Only</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText(cmd);
                      setCopiedId(ch.id);
                      onCopied(`Copied "${cmd}"`);
                      window.setTimeout(() => setCopiedId((cur) => (cur === ch.id ? null : cur)), 1800);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3EDE3] dark:bg-white/[0.06] hover:bg-[#EAE0D0] dark:hover:bg-white/[0.11] px-2.5 py-1.5 font-[family-name:var(--font-code)] text-[11px] text-[#6B3624] dark:text-[#E4DDD1] truncate cursor-pointer"
                  >
                    {copiedId === ch.id ? (
                      <Check className="size-3 text-[#B85635] dark:text-[#E6A084] shrink-0" />
                    ) : (
                      <Copy className="size-3 opacity-65 shrink-0" />
                    )}
                    <span className="truncate">{cmd}</span>
                  </button>

                  {dirty && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void commit(ch)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-3.5 py-1.5 text-[12px] font-semibold shrink-0 cursor-pointer"
                    >
                      {busy && <Loader2 className="size-3 animate-spin" />}
                      <span>Save</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   6. PORTAL & CLOUD SETTINGS
   ========================================================= */
export function PortalSettingsView({
  profile,
  counts,
  darkTheme,
  onSetTheme,
  onUpdateProfile,
  onSignOut,
  onBackToSite,
}: {
  profile: UserProfile;
  counts: { agents: number; memories: number; routines: number; artifacts: number };
  darkTheme: boolean;
  onSetTheme: (dark: boolean) => void;
  onUpdateProfile: (
    patch: Partial<Pick<UserProfile, "displayName" | "defaultModel" | "cloudRegion" | "cloudStatus">>,
    label: string,
  ) => Promise<void>;
  onSignOut: () => Promise<void>;
  onBackToSite: () => void;
}) {
  const [nameInput, setNameInput] = React.useState(profile.displayName);
  const [savingName, setSavingName] = React.useState(false);

  React.useEffect(() => {
    setNameInput(profile.displayName);
  }, [profile.displayName]);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || nameInput.trim() === profile.displayName) return;
    setSavingName(true);
    try {
      await onUpdateProfile({ displayName: nameInput.trim() }, "Display name updated");
    } finally {
      setSavingName(false);
    }
  };

  const running = profile.cloudStatus === "running";

  return (
    <div className="mj-scroll flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-7 pb-28 md:pb-10">
      <div className="mx-auto max-w-4xl space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B85635]/12 dark:border-white/10 pb-5">
          <div>
            <span className="hw-mono text-[10.5px] text-[#B85635] dark:text-[#E6A084]">
              ynlinix&apos;s Portal
            </span>
            <h1 className="hw-display-heading text-[2.4rem] sm:text-[2.9rem] mt-1">
              Account &amp; Cloud
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToSite}
              className="rounded-xl border border-[#B85635]/20 dark:border-white/14 hover:bg-[#B85635]/8 px-3.5 py-2 text-[12.5px] font-medium cursor-pointer"
            >
              View website
            </button>
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DC2626]/28 text-[#991B1B] dark:text-[#FCA5A5] hover:bg-[#DC2626]/10 px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer"
            >
              <LogOut className="size-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {/* Identity + KPIs */}
        <section className="rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={profile.displayName}
                  referrerPolicy="no-referrer"
                  className="size-14 rounded-2xl object-cover ring-2 ring-[#E39476]/45 shrink-0"
                />
              ) : (
                <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#B85635] text-[#FAF9F5] text-xl font-bold ring-2 ring-[#E39476]/45">
                  {profile.displayName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <h2 className="text-[18px] font-bold truncate">{profile.displayName}</h2>
                <p className="text-[13px] text-[#6B6860] dark:text-[#C7C4BA]/72 truncate">
                  {profile.email}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-[#B85635]/10 dark:border-white/10 py-4 tabular-nums">
            {[
              { label: "Messages", value: profile.totalMessages },
              { label: "Agents", value: counts.agents },
              { label: "Lontar notes", value: counts.memories },
              { label: "Routines", value: counts.routines },
            ].map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <div className="text-[22px] font-bold tracking-tight">{stat.value}</div>
                <div className="text-[11.5px] text-[#6E6B63] dark:text-[#B5B2A8]/70">{stat.label}</div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSaveName} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              required
              maxLength={80}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              aria-label="Workspace display name"
              className={`${INPUT_CLS} flex-1`}
            />
            <button
              type="submit"
              disabled={savingName || !nameInput.trim() || nameInput.trim() === profile.displayName}
              className="rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-5 py-2.5 text-[13px] font-semibold disabled:opacity-45 cursor-pointer"
            >
              {savingName ? "Saving..." : "Update name"}
            </button>
          </form>
        </section>

        {/* Cloud Instance */}
        <section className="rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[16px] font-bold">Palapa Cloud Container</h2>
              <p className="text-[12.5px] text-[#6B6860] dark:text-[#C7C4BA]/74 mt-0.5">
                {running
                  ? `Running in ${profile.cloudRegion} — persistent memory & routines stay synced.`
                  : `Stopped in ${profile.cloudRegion} — all workspace records remain preserved.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                void onUpdateProfile(
                  { cloudStatus: running ? "stopped" : "running" },
                  running ? "Cloud container stopped" : `Cloud container started in ${profile.cloudRegion}`,
                )
              }
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                running
                  ? "border border-[#B85635]/24 dark:border-[#E39476]/30 hover:bg-[#B85635]/8"
                  : "bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5]"
              }`}
            >
              <Power className="size-3.5" />
              <span>{running ? "Stop container" : "Start container"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CLOUD_LOCATIONS.map((loc) => {
              const selected = profile.cloudRegion === loc.city;
              return (
                <button
                  key={loc.city}
                  type="button"
                  onClick={() =>
                    void onUpdateProfile({ cloudRegion: loc.city }, `Preferred region set to ${loc.city}`)
                  }
                  className={`rounded-lg px-3 py-1.5 text-[11.5px] font-medium border transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#B85635] text-[#FAF9F5] border-[#B85635]"
                      : "border-[#B85635]/18 dark:border-white/12 hover:border-[#B85635] dark:hover:border-[#E6A084]"
                  }`}
                >
                  {loc.city}
                </button>
              );
            })}
          </div>
        </section>

        {/* Appearance & Default Model */}
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] p-6 space-y-3.5">
            <h2 className="text-[15.5px] font-bold">Appearance</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: "Warm Ivory", dark: false, Icon: Sun },
                { label: "Obsidian Maroon", dark: true, Icon: Moon },
              ].map(({ label, dark, Icon }) => {
                const active = darkTheme === dark;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => onSetTheme(dark)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[12.8px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "border-[#B85635] dark:border-[#E39476] bg-[#B85635]/8 dark:bg-[#E39476]/12 text-[#B85635] dark:text-[#EDB59E]"
                        : "border-[#B85635]/14 dark:border-white/12 hover:bg-[#B85635]/5"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-[#B85635]/14 dark:border-white/12 bg-white dark:bg-[#242422] p-6 space-y-3.5">
            <h2 className="text-[15.5px] font-bold">Default AI Model</h2>
            <div className="space-y-2">
              {MODEL_OPTIONS.map((opt) => {
                const active = profile.defaultModel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      void onUpdateProfile({ defaultModel: opt.id }, `Default model set to ${opt.label}`)
                    }
                    className={`w-full text-left flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer ${
                      active
                        ? "border-[#B85635] dark:border-[#E39476] bg-[#B85635]/8 dark:bg-[#E39476]/12"
                        : "border-[#B85635]/14 dark:border-white/12 hover:bg-[#B85635]/5"
                    }`}
                  >
                    <div>
                      <div className="text-[13px] font-semibold">{opt.label}</div>
                      <div className="text-[11px] text-[#6E6B63] dark:text-[#B5B2A8]/70">{opt.tagline}</div>
                    </div>
                    {active && <Check className="size-4 text-[#B85635] dark:text-[#E6A084] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
