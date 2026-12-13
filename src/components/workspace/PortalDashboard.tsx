import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeftToLine,
  ArrowRight,
  ArrowRightFromLine,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Cloud,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  KeyRound,
  LayoutGrid,
  Link2,
  LogOut,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Network,
  Pause,
  Play,
  Plug,
  Plus,
  Search,
  Share2,
  Shield,
  Terminal,
  Trash2,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import {
  getModelLabel,
  MODEL_OPTIONS,
  type AgentAccent,
  type AgentProfile,
  type ChannelConnection,
  type ChannelMode,
  type ChannelProvider,
  type ChatSession,
  type ModelId,
  type ScheduledRoutine,
  type UserProfile,
} from "../../lib/workspace-store";
import { CLOUD_LOCATIONS } from "../hermes/site-data";
import {
  ART_ARCHIVE_ROTUNDA,
  ART_ORBITAL_VAULT,
  PORTAL_EMBLEM_TILE,
} from "../hermes/majapahit-assets";
import {
  SocialDiscordIcon,
  SuryaEmblemIcon,
} from "../hermes/pixel-icons";
import { useToast } from "../hermes/EditorialToast";
import {
  generateSandboxKeyToken,
  loadPortalLocalState,
  MCP_CONNECTORS,
  MODEL_CATALOG,
  MODEL_PROVIDERS,
  savePortalLocalState,
  TOOL_CAPABILITY_GROUPS,
  type PortalLocalState,
} from "./portal-catalog";
import { PrivacyPolicyContent, TermsOfServiceContent } from "./LegalDocuments";

export type PortalTab =
  | "usage"
  | "api-keys"
  | "policies"
  | "referrals"
  | "create-agent"
  | "manage-agents"
  | "connected-agents"
  | "connectors"
  | "api-docs"
  | "portal-mcp"
  | "terms"
  | "privacy";

type UsageMetricKey =
  | "inputTokens"
  | "outputTokens"
  | "cacheReads"
  | "cacheWrites"
  | "requests";

type TimeRangeKey = "1H" | "24H" | "7D" | "30D" | "12M" | "CUSTOM";
type GroupByKey = "By model" | "By key" | "By product" | "By tool action";
type ChartKind = "Bar chart" | "Line chart" | "Area chart";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const METRIC_DEFS: Array<{ key: UsageMetricKey; label: string; heading: string }> = [
  { key: "inputTokens", label: "Input tokens", heading: "Input Tokens" },
  { key: "outputTokens", label: "Output tokens", heading: "Output Tokens" },
  { key: "cacheReads", label: "Cache reads", heading: "Cache Reads" },
  { key: "cacheWrites", label: "Cache writes", heading: "Cache Writes" },
  { key: "requests", label: "Requests", heading: "Requests" },
];

const CHAT_ACCOUNT_CARDS: Array<{
  provider: ChannelProvider;
  label: string;
  desc: string;
}> = [
  {
    provider: "Discord",
    label: "Discord",
    desc: "Connects your own Discord account so agents can read your messages and reply as you.",
  },
  {
    provider: "Telegram",
    label: "Telegram",
    desc: "Connects your own Telegram account so agents can read your messages and reply as you.",
  },
  {
    provider: "Slack",
    label: "Slack",
    desc: "Connects your own Slack account so agents can read your messages and reply as you.",
  },
  {
    provider: "WhatsApp",
    label: "WhatsApp",
    desc: "Connects your own WhatsApp number so agents can read your messages and reply as you.",
  },
];

function formatCompactCount(val: number): string {
  if (val === 0) return "0";
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 10_000) return `${(val / 1_000).toFixed(1)}K`;
  return val.toLocaleString("en-US");
}

function copyText(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {});
  }
  return Promise.resolve();
}

function getBreadcrumb(tab: PortalTab): { root: string; sub?: string } {
  switch (tab) {
    case "usage":
      return { root: "Usage", sub: "Overview" };
    case "api-keys":
      return { root: "API Keys" };
    case "policies":
      return { root: "Policies", sub: "Models" };
    case "referrals":
      return { root: "Referrals" };
    case "create-agent":
      return { root: "Cloud", sub: "Create instance" };
    case "manage-agents":
      return { root: "Cloud", sub: "Manage agents" };
    case "connected-agents":
      return { root: "Cloud", sub: "Connected agents" };
    case "connectors":
      return { root: "Capabilities", sub: "Connectors" };
    case "api-docs":
      return { root: "Resources", sub: "API Docs" };
    case "portal-mcp":
      return { root: "Resources", sub: "Portal MCP" };
    case "terms":
      return { root: "Resources", sub: "Terms of service" };
    case "privacy":
      return { root: "Resources", sub: "Privacy policy" };
  }
}

function buildUsageBuckets(
  range: TimeRangeKey,
  metric: UsageMetricKey,
  sessions: ChatSession[],
  routines: ScheduledRoutine[],
  search: string,
): Array<{ label: string; value: number }> {
  const count = range === "1H" ? 6 : range === "24H" ? 8 : range === "7D" ? 7 : range === "12M" ? 8 : 8;
  const now = new Date();
  const labels: string[] = [];

  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(now);
    if (range === "1H") {
      d.setMinutes(now.getMinutes() - i * 10);
      labels.push(d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }));
    } else if (range === "24H") {
      d.setHours(now.getHours() - i * 3);
      labels.push(`${String(d.getHours()).padStart(2, "0")}:00`);
    } else if (range === "7D") {
      d.setDate(now.getDate() - i);
      labels.push(d.toLocaleDateString("en-US", { month: "short", day: "2-digit" }).toUpperCase());
    } else if (range === "12M") {
      d.setMonth(now.getMonth() - i);
      labels.push(d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }).toUpperCase());
    } else {
      d.setDate(now.getDate() - i * 4);
      labels.push(d.toLocaleDateString("en-US", { month: "short", day: "2-digit" }).toUpperCase());
    }
  }

  const term = search.trim().toLowerCase();
  const filteredSessions = sessions.filter((s) => {
    if (!term) return true;
    return (
      getModelLabel(s.model).toLowerCase().includes(term) ||
      s.model.toLowerCase().includes(term) ||
      s.title.toLowerCase().includes(term)
    );
  });

  const userTurns = filteredSessions.reduce((acc, s) => acc + Math.max(0, s.messageCount), 0);
  const routineRuns = term ? 0 : routines.reduce((acc, r) => acc + Math.max(0, r.runCount), 0);

  // Only populate positive series when the user actually has recorded turns or routine runs
  if (userTurns === 0 && routineRuns === 0) {
    return labels.map((label) => ({ label, value: 0 }));
  }

  const buckets = new Array<number>(count).fill(0);
  const spanMs =
    range === "1H"
      ? 3600_000
      : range === "24H"
        ? 86400_000
        : range === "7D"
          ? 7 * 86400_000
          : range === "12M"
            ? 240 * 86400_000
            : 30 * 86400_000;

  const multiplier: Record<UsageMetricKey, number> = {
    inputTokens: 480,
    outputTokens: 310,
    cacheReads: 220,
    cacheWrites: 95,
    requests: 1,
  };

  for (const s of filteredSessions) {
    if (s.messageCount <= 0) continue;
    const age = Math.max(0, Date.now() - s.updatedAtMs);
    if (age > spanMs) continue;
    const ratio = 1 - age / spanMs;
    const idx = Math.min(count - 1, Math.max(0, Math.floor(ratio * count)));
    const reqs = Math.max(1, Math.ceil(s.messageCount / 2));
    buckets[idx] += reqs * multiplier[metric];
  }

  if (routineRuns > 0) {
    buckets[count - 1] += routineRuns * multiplier[metric];
  }

  return labels.map((label, idx) => ({
    label,
    value: Math.round(buckets[idx]),
  }));
}

function PortalModal({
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
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C0C0B]/78 backdrop-blur-md"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="relative z-10 w-full max-w-md rounded-md border border-[#E5E2D9]/16 bg-[#1A1A18] text-[#FAF9F5] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.75)] space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-light tracking-[-0.02em] leading-tight">
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-1 text-xs text-[#D6D3C9]/70 leading-relaxed">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="grid size-8 shrink-0 place-items-center rounded text-[#D6D3C9]/65 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function SharpSwitch({
  checked,
  disabled,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[24px] w-[42px] shrink-0 items-center rounded-[3px] border p-[2px] transition-colors duration-150 ${
        disabled ? "cursor-not-allowed opacity-65" : "cursor-pointer"
      } ${
        checked
          ? "border-[#D97757] bg-[#C15F3C]"
          : "border-[#E5E2D9]/22 bg-[#191917]"
      }`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
        className={`h-[18px] w-[18px] rounded-[2px] ${
          checked ? "ml-auto bg-[#FAF9F5]" : "mr-auto bg-[#CFC8BC]/65"
        }`}
      />
    </button>
  );
}

export function PortalDashboard({
  profile,
  agents,
  sessions,
  routines,
  channels,
  sessionCounts,
  initialTab = "usage",
  onSaveAgent,
  onToggleAgent,
  onDeleteAgent,
  onSaveChannel,
  onUpdateProfile,
  onOpenStudio,
  onStartAgentChat,
  onNavigate,
  onSignOut,
}: {
  profile: UserProfile;
  agents: AgentProfile[];
  sessions: ChatSession[];
  routines: ScheduledRoutine[];
  channels: ChannelConnection[];
  sessionCounts: Record<string, number>;
  initialTab?: PortalTab;
  onSaveAgent: (input: {
    id?: string;
    name: string;
    role: string;
    systemPrompt: string;
    model: ModelId;
    accent: AgentAccent;
  }) => Promise<void>;
  onToggleAgent: (agent: AgentProfile) => Promise<void>;
  onDeleteAgent: (agent: AgentProfile) => Promise<void>;
  onSaveChannel: (channel: ChannelConnection) => Promise<void>;
  onUpdateProfile: (
    patch: Partial<Pick<UserProfile, "displayName" | "defaultModel" | "cloudRegion" | "cloudStatus">>,
    label: string,
  ) => Promise<void>;
  onOpenStudio: () => void;
  onStartAgentChat: (agent: AgentProfile) => Promise<void>;
  onNavigate: (href: string) => void;
  onSignOut: () => Promise<void>;
}) {
  const { notify } = useToast();
  const [tab, setTab] = React.useState<PortalTab>(initialTab);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = React.useState(false);
  const [modelsDrawerOpen, setModelsDrawerOpen] = React.useState(false);
  const [modelsSearch, setModelsSearch] = React.useState("");
  const [mobileMoreOpen, setMobileMoreOpen] = React.useState(false);

  const [portalState, setPortalState] = React.useState<PortalLocalState>(() =>
    loadPortalLocalState(profile.uid, profile.email, profile.displayName),
  );

  // Sync when uid switches
  React.useEffect(() => {
    setPortalState(loadPortalLocalState(profile.uid, profile.email, profile.displayName));
  }, [profile.uid, profile.email, profile.displayName]);

  const updatePortalState = React.useCallback(
    (updater: (prev: PortalLocalState) => PortalLocalState) => {
      setPortalState((prev) => {
        const next = updater(prev);
        savePortalLocalState(profile.uid, next);
        return next;
      });
    },
    [profile.uid],
  );

  // Usage states
  const [usageMetric, setUsageMetric] = React.useState<UsageMetricKey>("inputTokens");
  const [timeRange, setTimeRange] = React.useState<TimeRangeKey>("30D");
  const [groupBy, setGroupBy] = React.useState<GroupByKey>("By model");
  const [groupMenuOpen, setGroupMenuOpen] = React.useState(false);
  const [chartKind, setChartKind] = React.useState<ChartKind>("Bar chart");
  const [chartMenuOpen, setChartMenuOpen] = React.useState(false);
  const [usageSearch, setUsageSearch] = React.useState("");
  const [showAllSeries, setShowAllSeries] = React.useState(false);
  const [hoveredBucket, setHoveredBucket] = React.useState<number | null>(null);
  const [expandedTools, setExpandedTools] = React.useState<Record<string, boolean>>({});
  const [expandedProviders, setExpandedProviders] = React.useState<Record<string, boolean>>({});

  // API keys modal
  const [keyModalOpen, setKeyModalOpen] = React.useState(false);
  const [newKeyName, setNewKeyName] = React.useState("");
  const [revealedToken, setRevealedToken] = React.useState<string | null>(null);

  // Referrals input
  const [customSlug, setCustomSlug] = React.useState("");

  // Create Cloud Instance form
  const [instName, setInstName] = React.useState("");
  const [instRole, setInstRole] = React.useState("Autonomous Cloud Operator");
  const [instModel, setInstModel] = React.useState<ModelId>(profile.defaultModel);
  const [instRegion, setInstRegion] = React.useState(profile.cloudRegion || CLOUD_LOCATIONS[10].city);
  const [instAccent, setInstAccent] = React.useState<AgentAccent>("maroon");
  const [instPrompt, setInstPrompt] = React.useState(
    "You are an always-on perfelyniX's cloud agent managed through ynlinix's Portal. Respond concisely with actionable outputs.",
  );
  const [creatingInst, setCreatingInst] = React.useState(false);

  // Link chat account modal
  const [editingChannel, setEditingChannel] = React.useState<ChannelConnection | null>(null);
  const [channelHandleDraft, setChannelHandleDraft] = React.useState("");
  const [channelModeDraft, setChannelModeDraft] = React.useState<ChannelMode>("Read & Reply");

  // Rename display name modal
  const [profileModalOpen, setProfileModalOpen] = React.useState(false);
  const [displayNameDraft, setDisplayNameDraft] = React.useState(profile.displayName);

  // Connector search
  const [connectorSearch, setConnectorSearch] = React.useState("");

  const mainScrollRef = React.useRef<HTMLDivElement | null>(null);
  const accountMenuRef = React.useRef<HTMLDivElement | null>(null);
  const groupMenuRef = React.useRef<HTMLDivElement | null>(null);
  const chartMenuRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (accountMenuRef.current && !accountMenuRef.current.contains(target)) {
        setAccountMenuOpen(false);
      }
      if (groupMenuRef.current && !groupMenuRef.current.contains(target)) {
        setGroupMenuOpen(false);
      }
      if (chartMenuRef.current && !chartMenuRef.current.contains(target)) {
        setChartMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModelsDrawerOpen(false);
        setAccountMenuOpen(false);
        setGroupMenuOpen(false);
        setChartMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const switchTab = React.useCallback((next: PortalTab, scrollTargetId?: string) => {
    setTab(next);
    setMobileMoreOpen(false);
    window.requestAnimationFrame(() => {
      if (scrollTargetId) {
        document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        mainScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, []);

  // Derived policy-filtered models
  const allowedModels = React.useMemo(() => {
    const effNoTraining = portalState.noTraining || portalState.zeroDataRetention;
    return MODEL_CATALOG.filter((m) => {
      if (portalState.zeroDataRetention && !m.zeroDataRetention) return false;
      if (effNoTraining && !m.noTraining) return false;
      return true;
    });
  }, [portalState.noTraining, portalState.zeroDataRetention]);

  const noTrainingRemovedCount = React.useMemo(
    () => MODEL_CATALOG.filter((m) => !m.noTraining).length,
    [],
  );
  const zdrRemovedCount = React.useMemo(
    () => MODEL_CATALOG.filter((m) => !m.zeroDataRetention).length,
    [],
  );

  const visibleDrawerModels = React.useMemo(() => {
    const q = modelsSearch.trim().toLowerCase();
    if (!q) return allowedModels;
    return allowedModels.filter(
      (m) => m.label.toLowerCase().includes(q) || m.provider.toLowerCase().includes(q),
    );
  }, [allowedModels, modelsSearch]);

  // Derived live usage totals based on real Firestore workspace records
  const totalRequests = React.useMemo(() => {
    const sessionReqs = sessions.reduce((acc, s) => acc + Math.ceil(Math.max(0, s.messageCount) / 2), 0);
    const routineReqs = routines.reduce((acc, r) => acc + Math.max(0, r.runCount), 0);
    return sessionReqs + routineReqs;
  }, [sessions, routines]);

  const metricTotals: Record<UsageMetricKey, string> = React.useMemo(
    () => ({
      inputTokens: formatCompactCount(totalRequests * 480),
      outputTokens: formatCompactCount(totalRequests * 310),
      cacheReads: formatCompactCount(totalRequests * 220),
      cacheWrites: formatCompactCount(totalRequests * 95),
      requests: formatCompactCount(totalRequests),
    }),
    [totalRequests],
  );

  const usageBuckets = React.useMemo(
    () => buildUsageBuckets(timeRange, usageMetric, sessions, routines, usageSearch),
    [timeRange, usageMetric, sessions, routines, usageSearch],
  );

  const maxBucketVal = React.useMemo(() => {
    const peak = Math.max(0, ...usageBuckets.map((b) => b.value));
    if (peak === 0) return 100;
    return peak * 1.2;
  }, [usageBuckets]);

  const hasPositiveUsage = usageBuckets.some((b) => b.value > 0);
  const activeMetricDef = METRIC_DEFS.find((d) => d.key === usageMetric) ?? METRIC_DEFS[0];
  const defaultRefLink =
    portalState.referralLinks.find((r) => r.isDefault) ?? portalState.referralLinks[0];
  const fullDefaultRefUrl = `https://portal.ynlinix.com/r/${defaultRefLink.slug}`;
  const initials = (profile.displayName || profile.email || "YN")
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const breadcrumb = getBreadcrumb(tab);

  const handleCreateApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newKeyName.trim() || `Workspace Key ${portalState.apiKeys.length + 1}`;
    const { fullToken, maskedPrefix } = generateSandboxKeyToken();
    updatePortalState((prev) => ({
      ...prev,
      apiKeys: [
        {
          id: `key-${Date.now()}`,
          name: label,
          maskedPrefix,
          createdAtMs: Date.now(),
          requests: 0,
          status: "active",
        },
        ...prev.apiKeys,
      ],
    }));
    setRevealedToken(fullToken);
    setNewKeyName("");
    notify({ tone: "success", title: "API key created", description: label });
  };

  const handleAddReferralSlug = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customSlug.trim().toLowerCase();
    if (!/^[a-z0-9-]{3,32}$/.test(cleaned)) {
      notify({
        tone: "error",
        title: "Invalid custom link",
        description: "Use 3–32 lowercase letters, numbers, or dashes.",
      });
      return;
    }
    if (portalState.referralLinks.some((r) => r.slug === cleaned)) {
      notify({ tone: "error", title: "Link already exists", description: `/r/${cleaned}` });
      return;
    }
    updatePortalState((prev) => ({
      ...prev,
      referralLinks: [
        ...prev.referralLinks,
        { slug: cleaned, isDefault: false, createdAtMs: Date.now() },
      ],
    }));
    setCustomSlug("");
    notify({ tone: "success", title: "Referral link added", description: `/r/${cleaned}` });
  };

  const handleExportUsageCsv = () => {
    const header = `period,${usageMetric}\n`;
    const body = usageBuckets.map((b) => `"${b.label}",${b.value}`).join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ynlinix-usage-${timeRange.toLowerCase()}-${usageMetric}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify({ tone: "success", title: "Usage CSV exported" });
  };

  const handleDeployCloudInstance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creatingInst) return;
    const trimmedName = instName.trim();
    if (!trimmedName) {
      notify({ tone: "error", title: "Give your instance a name" });
      return;
    }
    setCreatingInst(true);
    try {
      await onSaveAgent({
        name: trimmedName,
        role: instRole.trim() || "Autonomous Cloud Operator",
        systemPrompt: instPrompt.trim() || "Be concise, reliable, and thorough.",
        model: instModel,
        accent: instAccent,
      });
      await onUpdateProfile(
        { cloudRegion: instRegion, cloudStatus: "running" },
        `Deployed ${trimmedName} to ${instRegion}`,
      );
      setInstName("");
      switchTab("manage-agents");
    } finally {
      setCreatingInst(false);
    }
  };

  const openChannelModal = (provider: ChannelProvider) => {
    const now = Date.now();
    const existing: ChannelConnection = channels.find((c) => c.provider === provider) ?? {
      id: provider.toLowerCase(),
      ownerId: profile.uid,
      provider,
      connected: false,
      handle: "",
      mode: "Read & Reply",
      persisted: false,
      createdAtMs: now,
      updatedAtMs: now,
    };
    setEditingChannel(existing);
    setChannelHandleDraft(existing.handle);
    setChannelModeDraft(existing.mode);
  };

  const handleSubmitChannelModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChannel) return;
    const handle = channelHandleDraft.trim();
    await onSaveChannel({
      ...editingChannel,
      handle,
      mode: channelModeDraft,
      connected: Boolean(handle),
      updatedAtMs: Date.now(),
    });
    setEditingChannel(null);
  };

  const renderNavSectionLabel = (text: string) =>
    sidebarCollapsed ? (
      <div className="my-2 h-px w-full bg-[#E5E2D9]/12" aria-hidden="true" />
    ) : (
      <div className="pt-4 pb-2">
        <span className="inline-block bg-[#FAF9F5] text-[#141413] hw-mono text-[10px] font-bold tracking-[0.09em] px-1.5 py-[2px] leading-none">
          {text}
        </span>
      </div>
    );

  const renderNavButton = ({
    id,
    label,
    Icon,
    muted,
    onClick,
  }: {
    id: string;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
    muted?: boolean;
    onClick: () => void;
  }) => {
    const active = tab === id;
    return (
      <button
        key={id}
        type="button"
        title={label}
        aria-current={active ? "page" : undefined}
        onClick={onClick}
        className={`group relative flex w-full items-center ${
          sidebarCollapsed ? "justify-center px-0" : "gap-2.5 px-2"
        } h-[34px] border-b border-[#E5E2D9]/[0.06] text-left transition-colors cursor-pointer ${
          active
            ? "text-[#FAF9F5] bg-[#FAF9F5]/[0.04]"
            : muted
              ? "text-[#B8B5AB]/48 hover:text-[#FAF9F5]/85 hover:bg-[#FAF9F5]/[0.04]"
              : "text-[#EBE6DC]/82 hover:text-[#FAF9F5] hover:bg-[#FAF9F5]/[0.05]"
        }`}
      >
        {active && (
          <motion.span
            layoutId="portal-sidebar-indicator"
            transition={{ type: "spring", stiffness: 500, damping: 36 }}
            className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#FAF9F5]"
            aria-hidden="true"
          />
        )}
        <Icon
          className={`size-[14px] shrink-0 transition-colors ${
            active ? "text-[#FAF9F5]" : "opacity-75 group-hover:opacity-100"
          }`}
        />
        {!sidebarCollapsed && (
          <span className="hw-mono text-[11px] font-medium tracking-[0.06em] truncate">
            {label}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="portal-shell flex h-dvh w-full overflow-hidden bg-[#141413] text-[#FAF9F5] selection:bg-[#D97757] selection:text-[#FAF9F5]">
      {/* ================================================================
          LEFT EDITORIAL OBSIDIAN SIDEBAR (Collapsible desktop, hidden <md)
         ================================================================ */}
      <aside
        aria-label="ynlinix's Portal navigation"
        className={`relative hidden md:flex shrink-0 flex-col border-r border-[#E5E2D9]/10 bg-[#111110] transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
          sidebarCollapsed ? "w-[70px]" : "w-[252px]"
        }`}
      >
        {/* Subtle vertical architectural rotunda etching for sidebar texture */}
        <img
          src={ART_ARCHIVE_ROTUNDA}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none select-none absolute inset-y-0 right-[-26%] h-full w-auto max-w-none object-cover opacity-[0.14] mix-blend-screen grayscale contrast-125"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111110]/35 via-transparent to-[#111110]/85"
        />

        {/* Brand header */}
        <div
          className={`relative z-10 flex items-start ${
            sidebarCollapsed ? "flex-col items-center gap-3 px-2.5 pt-4 pb-3" : "justify-between gap-2 px-3.5 pt-4 pb-3"
          }`}
        >
          <button
            type="button"
            onClick={() => switchTab("usage")}
            className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
          >
            <span className="relative size-[48px] shrink-0 overflow-hidden rounded-[9px] bg-[#FCFBF8] ring-1 ring-[#E5E2D9]/30 shadow-[0_6px_18px_rgba(0,0,0,0.45)] pointer-events-none select-none">
              <img
                src={PORTAL_EMBLEM_TILE}
                alt="ynlinix's Portal emblem"
                draggable={false}
                className="pointer-events-none select-none size-full object-cover object-center scale-[1.42] grayscale sepia-[.32] contrast-110"
              />
            </span>
            {!sidebarCollapsed && (
              <span className="font-[family-name:var(--font-heading)] text-[26px] font-light leading-[0.94] tracking-[-0.02em] text-[#FAF9F5] truncate">
                ynlinix&apos;s
                <br />
                Portal
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setSidebarCollapsed((v) => !v)}
            className="grid size-7 shrink-0 place-items-center rounded text-[#B8B5AB]/55 hover:bg-white/10 hover:text-[#FAF9F5] transition-colors cursor-pointer"
          >
            {sidebarCollapsed ? (
              <ArrowRightFromLine className="size-3.5" />
            ) : (
              <ArrowLeftToLine className="size-3.5" />
            )}
          </button>
        </div>

        {/* Account switcher */}
        {!sidebarCollapsed && (
          <div className="relative z-20 px-3 space-y-2 pb-1">
            <div ref={accountMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={accountMenuOpen}
                onClick={() => setAccountMenuOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-2 rounded-[3px] border border-[#E5E2D9]/10 bg-[#1B1B19]/90 hover:border-[#E5E2D9]/22 px-2.5 py-2 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <UserIcon className="size-3.5 text-[#B8B5AB]/75 shrink-0" />
                  <span className="hw-mono text-[10.5px] font-semibold tracking-[0.06em] truncate">
                    <span className="text-[#FAF9F5]">Personal</span>{" "}
                    <span className="text-[#B8B5AB]/50 font-normal">Workspace</span>
                  </span>
                </span>
                <ChevronDown
                  className={`size-3 text-[#B8B5AB]/60 transition-transform ${
                    accountMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {accountMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.14, ease: EASE_OUT }}
                    className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-md border border-[#E5E2D9]/18 bg-[#141413]/96 backdrop-blur-xl p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.72)] space-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        onOpenStudio();
                      }}
                      className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-xs text-[#FAF9F5] hover:bg-[#C15F3C] transition-colors cursor-pointer"
                    >
                      <MessageSquare className="size-3.5" />
                      <span>Open Agent Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        setDisplayNameDraft(profile.displayName);
                        setProfileModalOpen(true);
                      }}
                      className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-xs text-[#D6D3C9] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    >
                      <UserIcon className="size-3.5" />
                      <span>Edit display name</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        onNavigate("/");
                      }}
                      className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-xs text-[#D6D3C9] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink className="size-3.5" />
                      <span>perfelyniX&apos;s website</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void onSignOut();
                      }}
                      className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-xs text-[#FCA5A5] hover:bg-[#DC2626]/20 transition-colors cursor-pointer"
                    >
                      <LogOut className="size-3.5" />
                      <span>Sign out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Scrollable nav groups */}
        <nav className="portal-scroll relative z-10 flex-1 overflow-y-auto px-3 pb-4">
          {renderNavSectionLabel("Workspace")}
          {renderNavButton({ id: "usage", label: "Usage", Icon: BarChart3, onClick: () => switchTab("usage") })}
          {renderNavButton({ id: "api-keys", label: "API Keys", Icon: KeyRound, onClick: () => switchTab("api-keys") })}
          {renderNavButton({ id: "policies", label: "Policies", Icon: Shield, onClick: () => switchTab("policies") })}
          {renderNavButton({ id: "referrals", label: "Invites", Icon: Users, onClick: () => switchTab("referrals") })}

          {renderNavSectionLabel("Cloud")}
          {renderNavButton({ id: "create-agent", label: "Create Agent", Icon: LayoutGrid, onClick: () => switchTab("create-agent") })}
          {renderNavButton({ id: "manage-agents", label: "Manage Agents", Icon: Cloud, onClick: () => switchTab("manage-agents") })}
          {renderNavButton({
            id: "connected-agents",
            label: "Connected Agents",
            Icon: Cpu,
            muted: agents.length === 0,
            onClick: () => switchTab("connected-agents"),
          })}

          {renderNavSectionLabel("Capabilities")}
          {renderNavButton({ id: "connectors", label: "Connectors", Icon: Plug, onClick: () => switchTab("connectors") })}

          {renderNavSectionLabel("Resources")}
          {renderNavButton({
            id: "agent-studio",
            label: "perfelyniX's Agent",
            Icon: MessageSquare,
            onClick: onOpenStudio,
          })}
          {renderNavButton({
            id: "models-drawer",
            label: "Models",
            Icon: Network,
            onClick: () => setModelsDrawerOpen(true),
          })}
          {renderNavButton({ id: "api-docs", label: "API Docs", Icon: BookOpen, onClick: () => switchTab("api-docs") })}
          {renderNavButton({ id: "portal-mcp", label: "Portal MCP", Icon: Terminal, onClick: () => switchTab("portal-mcp") })}
          {renderNavButton({ id: "compare-ext", label: "Compare", Icon: ArrowUpRight, onClick: () => onNavigate("/compare") })}
          {renderNavButton({ id: "terms", label: "Terms", Icon: FileText, onClick: () => switchTab("terms") })}
          {renderNavButton({ id: "privacy", label: "Privacy", Icon: Shield, onClick: () => switchTab("privacy") })}
        </nav>

        {/* Pinned bottom user card */}
        <div className="relative z-10 border-t border-[#E5E2D9]/10 bg-[#111110]/92 p-3">
          <button
            type="button"
            onClick={() => {
              setDisplayNameDraft(profile.displayName);
              setProfileModalOpen(true);
            }}
            className={`flex w-full items-center ${
              sidebarCollapsed ? "justify-center" : "gap-2.5"
            } rounded p-1 text-left hover:bg-white/[0.06] transition-colors cursor-pointer`}
          >
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.displayName}
                referrerPolicy="no-referrer"
                className="size-8 shrink-0 rounded-[3px] object-cover ring-1 ring-[#E5E2D9]/22"
              />
            ) : (
              <span className="grid size-8 shrink-0 place-items-center rounded-[3px] border border-[#E5E2D9]/14 bg-[#161615] hw-mono text-[11px] font-bold text-[#FAF9F5]">
                {initials}
              </span>
            )}
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <div className="hw-mono text-[10.5px] font-semibold text-[#FAF9F5] truncate leading-tight">
                  {profile.displayName}
                </div>
                <div className="hw-mono text-[9.5px] text-[#B8B5AB]/52 truncate leading-tight mt-0.5">
                  {profile.email}
                </div>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* ================================================================
          MAIN CONTENT VIEWPORT
         ================================================================ */}
      <div
        ref={mainScrollRef}
        className="portal-scroll relative flex-1 min-w-0 overflow-y-auto bg-[#141413]"
      >
        {/* Slim mobile top brand header (navigation sits in floating Android dock below) */}
        <div className="md:hidden sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#E5E2D9]/10 bg-[#111110]/92 backdrop-blur-xl px-4 py-2.5">
          <button
            type="button"
            onClick={() => switchTab("usage")}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer"
          >
            <span className="size-8 shrink-0 overflow-hidden rounded-md bg-[#FCFBF8] pointer-events-none select-none">
              <img
                src={PORTAL_EMBLEM_TILE}
                alt="ynlinix's Portal"
                draggable={false}
                className="pointer-events-none select-none size-full object-cover scale-[1.42] grayscale sepia-[.32] contrast-110"
              />
            </span>
            <span className="font-[family-name:var(--font-heading)] text-[19px] font-light tracking-[-0.02em] leading-none whitespace-nowrap">
              ynlinix&apos;s Portal
            </span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenStudio}
              className="rounded bg-[#C15F3C] px-3 py-1.5 hw-mono text-[10px] font-semibold text-[#FAF9F5] cursor-pointer whitespace-nowrap"
            >
              Chat
            </button>
          </div>
        </div>

        {/* CREATE AGENT uses the signature full-height split poster canvas */}
        {tab === "create-agent" ? (
          <div className="grid min-h-full lg:grid-cols-[360px_minmax(0,1fr)] xl:grid-cols-[400px_minmax(0,1fr)] pb-24 md:pb-0">
            <div className="relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E5E2D9]/12 bg-[#191917] px-7 py-10 sm:px-9 sm:py-12 flex flex-col justify-between min-h-[300px]">
              <img
                src={ART_ORBITAL_VAULT}
                alt="Geodesic orbital cloud relay copperplate engraving"
                draggable={false}
                className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[78%] w-full object-cover object-center opacity-48 mix-blend-screen grayscale contrast-125"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#191917] via-[#191917]/42 to-[#141413]/85"
              />
              <div className="relative z-10 space-y-5">
                <div className="hw-mono text-[10.5px] font-semibold text-[#E39476] tracking-[0.1em]">
                  perfelyniX&apos;s from the cloud
                </div>
                <h1 className="font-[family-name:var(--font-heading)] text-[52px] sm:text-[64px] font-light leading-[0.94] tracking-[-0.03em] text-[#FAF9F5] text-balance">
                  Create
                  <br />
                  a Cloud
                  <br />
                  Instance
                </h1>
                <p className="max-w-[270px] text-[13.5px] leading-[1.6] text-[#E4E1D7]/82">
                  A dedicated perfelyniX&apos;s Agent that lives in the cloud — always on, scaling to zero when idle. Your dashboard opens the moment it&apos;s live.
                </p>
              </div>
              <div className="relative z-10 pt-10 text-xs text-[#E39476]/85 tabular-nums">
                Active region · {instRegion}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-[#E5E2D9]/10 px-6 sm:px-10 py-3.5">
                <div className="flex items-center gap-2 hw-mono text-[10.5px] tracking-[0.07em]">
                  <span className="text-[#FAF9F5] font-semibold">Cloud</span>
                  <span className="text-[#B8B5AB]/40">›</span>
                  <span className="text-[#B8B5AB]/58">Create instance</span>
                </div>
                <button
                  type="button"
                  onClick={() => switchTab("manage-agents")}
                  className="text-xs text-[#D6D3C9]/75 hover:text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  View all ({agents.length})
                </button>
              </div>

              <form
                onSubmit={(e) => void handleDeployCloudInstance(e)}
                className="flex-1 px-6 sm:px-10 py-8 sm:py-10 max-w-2xl space-y-6"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 block">
                    <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                      Instance name
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={48}
                      value={instName}
                      onChange={(e) => setInstName(e.target.value)}
                      placeholder="e.g. Research Ops"
                      className="w-full rounded-[3px] border border-[#E5E2D9]/16 bg-[#1A1A18] px-3.5 py-2.5 text-sm text-[#FAF9F5] placeholder:text-[#B8B5AB]/38 focus:border-[#E39476] focus:outline-none"
                    />
                  </label>

                  <label className="space-y-2 block">
                    <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                      Primary role
                    </span>
                    <input
                      type="text"
                      maxLength={80}
                      value={instRole}
                      onChange={(e) => setInstRole(e.target.value)}
                      placeholder="Weekly briefs & triage"
                      className="w-full rounded-[3px] border border-[#E5E2D9]/16 bg-[#1A1A18] px-3.5 py-2.5 text-sm text-[#FAF9F5] placeholder:text-[#B8B5AB]/38 focus:border-[#E39476] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 block">
                    <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                      Default model
                    </span>
                    <select
                      value={instModel}
                      onChange={(e) => setInstModel(e.target.value as ModelId)}
                      className="w-full rounded-[3px] border border-[#E5E2D9]/16 bg-[#1A1A18] px-3.5 py-2.5 text-sm text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
                    >
                      {MODEL_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id} className="bg-[#1A1A18]">
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 block">
                    <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                      Edge region
                    </span>
                    <select
                      value={instRegion}
                      onChange={(e) => setInstRegion(e.target.value)}
                      className="w-full rounded-[3px] border border-[#E5E2D9]/16 bg-[#1A1A18] px-3.5 py-2.5 text-sm text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
                    >
                      {CLOUD_LOCATIONS.map((loc) => (
                        <option key={loc.city} value={loc.city} className="bg-[#1A1A18]">
                          {loc.city}, {loc.country} ({loc.zone})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="space-y-2">
                  <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                    Container sizing
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: "1GB", title: "1 GB RAM", sub: "10 GB disk · Compact" },
                        { id: "4GB", title: "4 GB RAM", sub: "25 GB disk · Standard" },
                        { id: "8GB", title: "8 GB RAM", sub: "100 GB disk · Dedicated" },
                      ] as const
                    ).map((sz) => {
                      const active = portalState.cloudTierSize === sz.id;
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() =>
                            updatePortalState((prev) => ({ ...prev, cloudTierSize: sz.id }))
                          }
                          className={`rounded-[3px] border p-3 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[#D97757] bg-[#C15F3C] text-[#FAF9F5]"
                              : "border-[#E5E2D9]/14 bg-[#1A1A18] text-[#D6D3C9] hover:border-[#E5E2D9]/30"
                          }`}
                        >
                          <div className="text-sm font-semibold tabular-nums">{sz.title}</div>
                          <div className="mt-0.5 text-[11px] opacity-78">{sz.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                    Card accent
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(["maroon", "gold", "obsidian", "ivory"] as AgentAccent[]).map((tone) => (
                      <button
                        key={tone}
                        type="button"
                        onClick={() => setInstAccent(tone)}
                        className={`rounded-[3px] border px-3 py-1.5 hw-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                          instAccent === tone
                            ? "border-[#E39476] bg-[#FAF9F5] text-[#141413]"
                            : "border-[#E5E2D9]/16 bg-[#1A1A18] text-[#D6D3C9]/80 hover:border-[#E5E2D9]/35"
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="space-y-2 block">
                  <span className="hw-mono text-[10.5px] font-semibold text-[#D6D3C9]/82">
                    System instructions
                  </span>
                  <textarea
                    rows={4}
                    maxLength={1200}
                    value={instPrompt}
                    onChange={(e) => setInstPrompt(e.target.value)}
                    className="w-full rounded-[3px] border border-[#E5E2D9]/16 bg-[#1A1A18] px-3.5 py-2.5 text-sm leading-relaxed text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E2D9]/10 pt-5">
                  <p className="text-xs text-[#B8B5AB]/65">
                    Saves straight to your Firebase workspace and activates immediately in Agent Studio.
                  </p>
                  <button
                    type="submit"
                    disabled={creatingInst}
                    className="inline-flex items-center gap-2 rounded-[3px] bg-[#C15F3C] hover:bg-[#D97757] disabled:opacity-60 px-5 py-2.5 hw-mono text-[11px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="size-3.5" />
                    <span>{creatingInst ? "Deploying..." : "Deploy instance"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-8 lg:px-10 pt-5 pb-28 md:pb-16 space-y-7">
            {/* Slim horizontal breadcrumb divider strip */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E2D9]/10 pb-3">
              <div className="flex items-center gap-2 hw-mono text-[10.5px] tracking-[0.07em] min-w-0">
                <span className="text-[#FAF9F5] font-semibold truncate">{breadcrumb.root}</span>
                {breadcrumb.sub && (
                  <>
                    <span className="text-[#B8B5AB]/38">›</span>
                    <span className="text-[#B8B5AB]/54 truncate">{breadcrumb.sub}</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenStudio}
                className="hidden sm:inline-flex items-center gap-1.5 hw-mono text-[10.5px] font-semibold text-[#E39476] hover:text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Agent Studio</span>
                <ArrowRight className="size-3" />
              </button>
            </div>

            {/* Active panel transitions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                {/* ======================================================
                    1. USAGE
                   ====================================================== */}
                {tab === "usage" && (
                  <div className="space-y-12">
                    {/* 5-column flat metric selector row */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[2px] bg-[#141413]">
                      {METRIC_DEFS.map((m) => {
                        const active = usageMetric === m.key;
                        return (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => setUsageMetric(m.key)}
                            className={`rounded-[2px] border px-4 py-4 text-left transition-colors cursor-pointer ${
                              active
                                ? "border-[#E5E2D9]/22 bg-[#262624] text-[#FAF9F5]"
                                : "border-[#E5E2D9]/8 bg-[#1B1B19] text-[#D6D3C9]/84 hover:bg-[#181816]"
                            }`}
                          >
                            <div className="font-[family-name:var(--font-heading)] text-[30px] font-light leading-none tabular-nums text-[#FAF9F5]">
                              {metricTotals[m.key]}
                            </div>
                            <div className="mt-2.5 hw-mono text-[10px] tracking-[0.07em] opacity-78">
                              {m.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Interactive chart canvas */}
                    <section className="rounded-[2px] border border-[#E5E2D9]/10 bg-[#191917] p-5 sm:p-6 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <h1 className="font-[family-name:var(--font-heading)] text-[32px] sm:text-[36px] font-light leading-none tracking-[-0.02em] tabular-nums">
                          {timeRange} {activeMetricDef.heading}
                        </h1>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="hw-mono text-[10px] text-[#B8B5AB]/62 mr-1">
                            Display
                          </span>
                          {(["1H", "24H", "7D", "30D", "12M", "CUSTOM"] as TimeRangeKey[]).map(
                            (r) => {
                              const active = timeRange === r;
                              return (
                                <button
                                  key={r}
                                  type="button"
                                  onClick={() => setTimeRange(r)}
                                  className={`rounded-[2px] border px-2 py-1 hw-mono text-[10px] font-semibold transition-colors cursor-pointer tabular-nums ${
                                    active
                                      ? "border-[#FAF9F5] bg-[#FAF9F5] text-[#141413]"
                                      : "border-[#E5E2D9]/18 bg-transparent text-[#D6D3C9]/80 hover:border-[#E5E2D9]/45"
                                  }`}
                                >
                                  {r}
                                </button>
                              );
                            },
                          )}
                          <button
                            type="button"
                            title="Export CSV"
                            aria-label="Export usage CSV"
                            onClick={handleExportUsageCsv}
                            className="ml-1 grid size-7 place-items-center rounded-[2px] border border-[#E5E2D9]/18 text-[#D6D3C9]/80 hover:border-[#FAF9F5] hover:text-[#FAF9F5] transition-colors cursor-pointer"
                          >
                            <Download className="size-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Toolbar: Group-by dropdown, search input, chart kind dropdown */}
                      <div className="grid gap-2 sm:grid-cols-[164px_minmax(0,1fr)_154px]">
                        <div ref={groupMenuRef} className="relative">
                          <button
                            type="button"
                            aria-expanded={groupMenuOpen}
                            onClick={() => setGroupMenuOpen((v) => !v)}
                            className="flex w-full items-center justify-between gap-2 rounded-[2px] border border-[#E5E2D9]/18 bg-[#161615] px-3 py-2 text-xs text-[#FAF9F5] hover:border-[#E5E2D9]/38 cursor-pointer"
                          >
                            <span>{groupBy}</span>
                            <ChevronDown className="size-3.5 opacity-65" />
                          </button>
                          <AnimatePresence>
                            {groupMenuOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.12 }}
                                className="absolute left-0 right-0 top-full mt-1 z-30 rounded-[3px] border border-[#E5E2D9]/20 bg-[#1B1B19] p-1 shadow-2xl"
                              >
                                {(
                                  ["By model", "By key", "By product", "By tool action"] as GroupByKey[]
                                ).map((opt) => (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      setGroupBy(opt);
                                      setGroupMenuOpen(false);
                                    }}
                                    className="flex w-full items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[#FAF9F5] hover:bg-[#C15F3C] transition-colors cursor-pointer"
                                  >
                                    <span>{opt}</span>
                                    {groupBy === opt && <Check className="size-3 text-[#E39476]" />}
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="relative">
                          <input
                            type="text"
                            value={usageSearch}
                            onChange={(e) => setUsageSearch(e.target.value)}
                            placeholder={
                              groupBy === "By key"
                                ? "Search API keys..."
                                : groupBy === "By tool action"
                                  ? "Search tool actions..."
                                  : "Search models..."
                            }
                            className="w-full rounded-[2px] border border-[#E5E2D9]/14 bg-[#161615] px-3 py-2 text-xs text-[#FAF9F5] placeholder:text-[#B8B5AB]/38 focus:border-[#E39476] focus:outline-none"
                          />
                        </div>

                        <div ref={chartMenuRef} className="relative">
                          <button
                            type="button"
                            aria-expanded={chartMenuOpen}
                            onClick={() => setChartMenuOpen((v) => !v)}
                            className="flex w-full items-center justify-between gap-2 rounded-[2px] border border-[#E5E2D9]/18 bg-[#161615] px-3 py-2 text-xs text-[#FAF9F5] hover:border-[#E5E2D9]/38 cursor-pointer"
                          >
                            <span>{chartKind}</span>
                            <ChevronDown className="size-3.5 opacity-65" />
                          </button>
                          <AnimatePresence>
                            {chartMenuOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.12 }}
                                className="absolute left-0 right-0 top-full mt-1 z-30 rounded-[3px] border border-[#E5E2D9]/20 bg-[#1B1B19] p-1 shadow-2xl"
                              >
                                {(["Bar chart", "Line chart", "Area chart"] as ChartKind[]).map(
                                  (opt) => (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => {
                                        setChartKind(opt);
                                        setChartMenuOpen(false);
                                      }}
                                      className="flex w-full items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[#FAF9F5] hover:bg-[#C15F3C] transition-colors cursor-pointer"
                                    >
                                      <span>{opt}</span>
                                      {chartKind === opt && (
                                        <Check className="size-3 text-[#E39476]" />
                                      )}
                                    </button>
                                  ),
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Responsive horizontal-rule SVG chart */}
                      <div className="relative pt-2">
                        <svg
                          viewBox="0 0 920 280"
                          className="w-full h-[250px] sm:h-[290px] overflow-visible"
                          role="img"
                          aria-label={`${timeRange} ${activeMetricDef.heading} chart`}
                        >
                          {[1, 0.8, 0.6, 0.4, 0.2, 0].map((frac) => {
                            const y = 20 + (1 - frac) * 220;
                            const rawVal = maxBucketVal * frac;
                            const label = formatCompactCount(Math.round(rawVal));
                            return (
                              <g key={frac}>
                                <line
                                  x1={56}
                                  x2={908}
                                  y1={y}
                                  y2={y}
                                  stroke="rgba(243,217,212,0.12)"
                                  strokeWidth="1"
                                />
                                <text
                                  x={46}
                                  y={y + 4}
                                  textAnchor="end"
                                  fill="rgba(229,203,199,0.58)"
                                  fontSize="10"
                                  fontFamily="var(--font-code)"
                                >
                                  {label}
                                </text>
                              </g>
                            );
                          })}

                          {/* Data rendering */}
                          {chartKind === "Bar chart" ? (
                            usageBuckets.map((b, i) => {
                              const slotW = (908 - 56) / usageBuckets.length;
                              const barW = Math.min(48, slotW * 0.52);
                              const x = 56 + i * slotW + (slotW - barW) / 2;
                              const barH = b.value > 0 ? Math.max(4, (b.value / maxBucketVal) * 220) : 0;
                              const y = 240 - barH;
                              const isHover = hoveredBucket === i;
                              return (
                                <g
                                  key={b.label}
                                  onMouseEnter={() => setHoveredBucket(i)}
                                  onMouseLeave={() => setHoveredBucket(null)}
                                >
                                  <rect
                                    x={56 + i * slotW}
                                    y={20}
                                    width={slotW}
                                    height={220}
                                    fill={isHover ? "rgba(255,248,242,0.03)" : "transparent"}
                                  />
                                  {barH > 0 && (
                                    <rect
                                      x={x}
                                      y={y}
                                      width={barW}
                                      height={barH}
                                      rx={2}
                                      fill={isHover ? "#E39476" : "#D97757"}
                                    />
                                  )}
                                  <text
                                    x={56 + i * slotW + slotW / 2}
                                    y={264}
                                    textAnchor="middle"
                                    fill="rgba(229,203,199,0.56)"
                                    fontSize="10"
                                    fontFamily="var(--font-code)"
                                  >
                                    {b.label}
                                  </text>
                                </g>
                              );
                            })
                          ) : (
                            <>
                              {(() => {
                                const pts = usageBuckets.map((b, i) => {
                                  const step = (908 - 56) / Math.max(1, usageBuckets.length - 1);
                                  const x = 56 + i * step;
                                  const y = 240 - (b.value / maxBucketVal) * 220;
                                  return { x, y, ...b };
                                });
                                const lineD = pts
                                  .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
                                  .join(" ");
                                const areaD = `${lineD} L 908 240 L 56 240 Z`;
                                return (
                                  <>
                                    {chartKind === "Area chart" && (
                                      <path d={areaD} fill="rgba(217,119,87,0.28)" />
                                    )}
                                    <path
                                      d={lineD}
                                      fill="none"
                                      stroke="#E39476"
                                      strokeWidth="2"
                                    />
                                    {pts.map((p, i) => (
                                      <g
                                        key={p.label}
                                        onMouseEnter={() => setHoveredBucket(i)}
                                        onMouseLeave={() => setHoveredBucket(null)}
                                      >
                                        <circle
                                          cx={p.x}
                                          cy={p.y}
                                          r={hoveredBucket === i ? 5 : 3}
                                          fill="#FAF9F5"
                                          stroke="#C15F3C"
                                          strokeWidth="2"
                                        />
                                        <text
                                          x={p.x}
                                          y={264}
                                          textAnchor="middle"
                                          fill="rgba(229,203,199,0.56)"
                                          fontSize="10"
                                          fontFamily="var(--font-code)"
                                        >
                                          {p.label}
                                        </text>
                                      </g>
                                    ))}
                                  </>
                                );
                              })()}
                            </>
                          )}
                        </svg>

                        {hoveredBucket !== null && usageBuckets[hoveredBucket] && (
                          <div className="pointer-events-none absolute top-3 right-3 rounded-[2px] border border-[#E39476]/35 bg-[#181816]/95 px-3 py-1.5 font-mono text-[11px] tabular-nums">
                            <span className="text-[#B8B5AB]/70 mr-2">
                              {usageBuckets[hoveredBucket].label}
                            </span>
                            <span className="text-[#FAF9F5] font-semibold">
                              {usageBuckets[hoveredBucket].value.toLocaleString("en-US")}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E2D9]/10 pt-4 text-xs">
                        <span className="hw-mono text-[10.5px] tracking-[0.06em] text-[#B8B5AB]/72">
                          {hasPositiveUsage
                            ? `Active series · ${groupBy} (${showAllSeries ? "all rows" : "top 8"})`
                            : "No series with positive usage in this view."}
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setShowAllSeries(true)}
                            className={`underline underline-offset-4 cursor-pointer transition-colors ${
                              showAllSeries ? "text-[#FAF9F5] font-semibold" : "text-[#B8B5AB]/62 hover:text-[#FAF9F5]"
                            }`}
                          >
                            Show all
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowAllSeries(false)}
                            className={`underline underline-offset-4 cursor-pointer transition-colors ${
                              !showAllSeries ? "text-[#FAF9F5] font-semibold" : "text-[#B8B5AB]/62 hover:text-[#FAF9F5]"
                            }`}
                          >
                            Top 8
                          </button>
                        </div>
                      </div>
                    </section>

                    {/* Tool Capabilities accordion */}
                    <section className="space-y-4">
                      <h2 className="font-[family-name:var(--font-heading)] text-[36px] sm:text-[42px] font-light leading-none tracking-[-0.025em]">
                        Tool Capabilities
                      </h2>
                      <div className="divide-y divide-[#E5E2D9]/8 border-t border-[#E5E2D9]/10">
                        {TOOL_CAPABILITY_GROUPS.map((group) => {
                          const open = Boolean(expandedTools[group.provider]);
                          return (
                            <div key={group.provider}>
                              <button
                                type="button"
                                aria-expanded={open}
                                onClick={() =>
                                  setExpandedTools((prev) => ({
                                    ...prev,
                                    [group.provider]: !prev[group.provider],
                                  }))
                                }
                                className="flex w-full items-center justify-between gap-4 py-3.5 text-left hw-mono text-[11px] font-semibold tracking-[0.08em] text-[#EAE7DF] hover:text-[#E39476] transition-colors cursor-pointer"
                              >
                                <span>{group.provider}</span>
                                <ChevronRight
                                  className={`size-3.5 text-[#B8B5AB]/60 transition-transform ${
                                    open ? "rotate-90 text-[#E39476]" : ""
                                  }`}
                                />
                              </button>
                              <AnimatePresence initial={false}>
                                {open && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.16 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="mb-3 rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19] divide-y divide-[#E5E2D9]/8">
                                      {group.rows.map((r) => (
                                        <div
                                          key={r.tool}
                                          className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                                        >
                                          <span className="text-[#FAF9F5]">{r.tool}</span>
                                          <span className="font-mono text-[#D6D3C9]/78">
                                            {r.scope}{" "}
                                            <span className="text-[#B8B5AB]/50">· {r.mode}</span>
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {/* Supported Models accordion */}
                    <section className="space-y-4">
                      <h2 className="font-[family-name:var(--font-heading)] text-[36px] sm:text-[42px] font-light leading-none tracking-[-0.025em]">
                        Model Directory
                      </h2>
                      <div className="divide-y divide-[#E5E2D9]/8 border-t border-[#E5E2D9]/10">
                        {MODEL_PROVIDERS.map((provider) => {
                          const open = Boolean(expandedProviders[provider]);
                          const rows = MODEL_CATALOG.filter((m) => m.provider === provider);
                          return (
                            <div key={provider}>
                              <button
                                type="button"
                                aria-expanded={open}
                                onClick={() =>
                                  setExpandedProviders((prev) => ({
                                    ...prev,
                                    [provider]: !prev[provider],
                                  }))
                                }
                                className="flex w-full items-center justify-between gap-4 py-3.5 text-left hw-mono text-[11px] font-semibold tracking-[0.08em] text-[#EAE7DF] hover:text-[#E39476] transition-colors cursor-pointer"
                              >
                                <span>{provider}</span>
                                <ChevronRight
                                  className={`size-3.5 text-[#B8B5AB]/60 transition-transform ${
                                    open ? "rotate-90 text-[#E39476]" : ""
                                  }`}
                                />
                              </button>
                              <AnimatePresence initial={false}>
                                {open && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.16 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="mb-3 rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19] divide-y divide-[#E5E2D9]/8">
                                      {rows.map((m) => (
                                        <div
                                          key={m.id}
                                          className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs"
                                        >
                                          <div>
                                            <span className="text-[#FAF9F5] font-medium">
                                              {m.label}
                                            </span>
                                            <span className="ml-2 text-[#B8B5AB]/48 tabular-nums">
                                              {m.contextWindow} ctx
                                            </span>
                                          </div>
                                          <span className="font-mono text-[#D6D3C9]/78">
                                            {m.zeroDataRetention ? "Zero retention" : m.noTraining ? "No training" : "Standard"}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </div>
                )}

                {/* ======================================================
                    2. API KEYS
                   ====================================================== */}
                {tab === "api-keys" && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-1.5">
                        <h1 className="font-[family-name:var(--font-heading)] text-[44px] font-light leading-none tracking-[-0.025em]">
                          API Keys
                        </h1>
                        <p className="text-sm text-[#D6D3C9]/76">
                          Scoped workspace credentials governed by your Policies settings.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setRevealedToken(null);
                          setKeyModalOpen(true);
                        }}
                        className="inline-flex items-center gap-2 rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 hw-mono text-[11px] font-semibold tracking-[0.07em] text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="size-3.5" />
                        <span>Create API key</span>
                      </button>
                    </div>

                        {portalState.apiKeys.length === 0 ? (
                          <div className="rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19] py-16 text-center space-y-3">
                            <KeyRound className="mx-auto size-6 text-[#B8B5AB]/45" />
                            <p className="text-sm text-[#D6D3C9]/78">
                              No keys issued yet. Create your first key to authenticate CLI or SDK requests.
                            </p>
                          </div>
                        ) : (
                          <div className="portal-scroll overflow-x-auto rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19]">
                            <table className="w-full min-w-[620px] border-collapse text-left text-xs tabular-nums">
                              <thead>
                                <tr className="border-b border-[#E5E2D9]/12 hw-mono text-[10px] text-[#B8B5AB]/65">
                                  <th className="px-4 py-3 font-semibold">Name</th>
                                  <th className="px-4 py-3 font-semibold">Secret prefix</th>
                                  <th className="px-4 py-3 font-semibold">Created</th>
                                  <th className="px-4 py-3 font-semibold text-right">Requests</th>
                                  <th className="px-4 py-3 font-semibold">Status</th>
                                  <th className="px-4 py-3 font-semibold text-right">Action</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E5E2D9]/8">
                                {portalState.apiKeys.map((k) => (
                                  <tr key={k.id} className="hover:bg-white/[0.025]">
                                    <td className="px-4 py-3 font-medium text-[#FAF9F5]">
                                      {k.name}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-[#D6D3C9]/80">
                                      <span className="inline-flex items-center gap-2">
                                        <span>{k.maskedPrefix}</span>
                                        <button
                                          type="button"
                                          aria-label={`Copy prefix for ${k.name}`}
                                          onClick={() => {
                                            void copyText(k.maskedPrefix);
                                            notify({ tone: "info", title: "Key prefix copied" });
                                          }}
                                          className="text-[#B8B5AB]/55 hover:text-[#FAF9F5] cursor-pointer"
                                        >
                                          <Copy className="size-3" />
                                        </button>
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-[#B8B5AB]/68">
                                      {new Date(k.createdAtMs).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                      })}
                                    </td>
                                    <td className="px-4 py-3 text-right font-mono">{k.requests}</td>
                                    <td className="px-4 py-3">
                                      <span
                                        className={
                                          k.status === "active"
                                            ? "text-[#EDB59E]"
                                            : "text-[#B8B5AB]/45 line-through"
                                        }
                                      >
                                        {k.status === "active" ? "Active" : "Revoked"}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                      {k.status === "active" ? (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            updatePortalState((prev) => ({
                                              ...prev,
                                              apiKeys: prev.apiKeys.map((item) =>
                                                item.id === k.id
                                                  ? { ...item, status: "revoked" }
                                                  : item,
                                              ),
                                            }));
                                            notify({ tone: "info", title: "API key revoked", description: k.name });
                                          }}
                                          className="text-[#FCA5A5] hover:underline cursor-pointer"
                                        >
                                          Revoke
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updatePortalState((prev) => ({
                                              ...prev,
                                              apiKeys: prev.apiKeys.filter((item) => item.id !== k.id),
                                            }))
                                          }
                                          className="text-[#B8B5AB]/55 hover:text-[#FAF9F5] cursor-pointer"
                                        >
                                          Remove
                                        </button>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                  </div>
                )}

                {/* ======================================================
                    4. POLICIES
                   ====================================================== */}
                {tab === "policies" && (
                  <div className="space-y-12 max-w-4xl">
                    <div className="space-y-1.5">
                      <h1 className="font-[family-name:var(--font-heading)] text-[44px] sm:text-[52px] font-light leading-none tracking-[-0.025em]">
                        Policies
                      </h1>
                      <p className="text-sm text-[#D6D3C9]/76">
                        Choose which providers and models may serve your requests.
                      </p>
                    </div>

                    <section className="space-y-4">
                      <div className="space-y-1">
                        <h2 className="font-[family-name:var(--font-heading)] text-[34px] font-light leading-none tracking-[-0.02em]">
                          Providers
                        </h2>
                        <p className="text-[13.5px] text-[#D6D3C9]/74">
                          Which providers may serve your requests.
                        </p>
                      </div>

                      <div className="divide-y divide-[#E5E2D9]/8 rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19]">
                        <div className="flex items-start justify-between gap-6 px-5 py-5">
                          <div className="space-y-1">
                            <div className="hw-mono text-[11px] font-semibold tracking-[0.07em] text-[#FAF9F5]">
                              No training
                            </div>
                            {portalState.zeroDataRetention ? (
                              <p className="text-xs text-[#D6D3C9]/66">
                                Included in zero data retention.
                              </p>
                            ) : (
                              <p className="text-xs leading-relaxed text-[#D6D3C9]/72 max-w-2xl">
                                Providers may not train on your data, but may keep logs. More providers qualify than with zero data retention, and{" "}
                                <button
                                  type="button"
                                  onClick={() => {
                                    switchTab("privacy");
                                    window.setTimeout(() => {
                                      document.getElementById("privacy-mode")?.scrollIntoView({ behavior: "smooth", block: "start" });
                                    }, 220);
                                  }}
                                  className="underline underline-offset-2 text-[#FAF9F5] hover:text-[#E39476] transition-colors cursor-pointer"
                                >
                                  Privacy Mode
                                </button>{" "}
                                turns on. Turning this on removes {noTrainingRemovedCount} models, including DeepSeek V4.1 Flash.
                              </p>
                            )}
                          </div>
                          <SharpSwitch
                            label="Toggle no training policy"
                            checked={portalState.noTraining || portalState.zeroDataRetention}
                            disabled={portalState.zeroDataRetention}
                            onChange={(next) => {
                              updatePortalState((prev) => ({ ...prev, noTraining: next }));
                              notify({
                                tone: next ? "success" : "info",
                                title: next ? "No training on" : "No training off",
                              });
                            }}
                          />
                        </div>

                        <div className="flex items-start justify-between gap-6 px-5 py-5">
                          <div className="space-y-1">
                            <div className="hw-mono text-[11px] font-semibold tracking-[0.07em] text-[#FAF9F5]">
                              Zero data retention
                            </div>
                            <p className="text-xs leading-relaxed text-[#D6D3C9]/72 max-w-2xl">
                              Providers may not store or train on your data. Fewer providers qualify, and{" "}
                              <button
                                type="button"
                                onClick={() => {
                                  switchTab("privacy");
                                  window.setTimeout(() => {
                                    document.getElementById("privacy-mode")?.scrollIntoView({ behavior: "smooth", block: "start" });
                                  }, 220);
                                }}
                                className="underline underline-offset-2 text-[#FAF9F5] hover:text-[#E39476] transition-colors cursor-pointer"
                              >
                                Privacy Mode
                              </button>{" "}
                              turns on.
                              {!portalState.zeroDataRetention &&
                                ` Turning this on removes ${zdrRemovedCount} models from routing eligibility.`}
                            </p>
                          </div>
                          <SharpSwitch
                            label="Toggle zero data retention policy"
                            checked={portalState.zeroDataRetention}
                            onChange={(next) => {
                              updatePortalState((prev) => ({ ...prev, zeroDataRetention: next }));
                              notify({
                                tone: next ? "success" : "info",
                                title: next
                                  ? "Zero data retention on"
                                  : "Zero data retention off",
                              });
                            }}
                          />
                        </div>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h2 className="font-[family-name:var(--font-heading)] text-[34px] font-light leading-none tracking-[-0.02em]">
                        Models
                      </h2>

                      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19] px-5 py-5">
                        <div className="space-y-1">
                          <div className="hw-mono text-[11px] font-semibold tracking-[0.07em] text-[#FAF9F5] tabular-nums">
                            These policies allow {allowedModels.length} of {MODEL_CATALOG.length} models
                          </div>
                          <p className="text-xs text-[#D6D3C9]/70">
                            API keys and agents can use only these. The provider policies above narrow the list.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setModelsDrawerOpen(true)}
                          className="rounded-[2px] border border-[#E5E2D9]/26 bg-[#151514] hover:border-[#FAF9F5] hover:bg-white/10 px-4 py-2 hw-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          See models
                        </button>
                      </div>
                    </section>
                  </div>
                )}

                {/* ======================================================
                    4. INVITES & REFERRAL LINKS
                   ====================================================== */}
                {tab === "referrals" && (
                  <div className="space-y-12 max-w-4xl">
                    <div className="space-y-1.5">
                      <h1 className="font-[family-name:var(--font-heading)] text-[44px] sm:text-[52px] font-light leading-none tracking-[-0.025em]">
                        Invites
                      </h1>
                      <p className="text-sm text-[#D6D3C9]/76">
                        Share your link to onboard collaborators into ynlinix&apos;s workspaces.
                      </p>
                    </div>

                    <section className="space-y-2.5">
                      <div className="hw-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#D6D3C9]/85">
                        Your invite link
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="flex flex-1 items-center justify-between gap-3 rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19] px-4 py-2.5 min-w-0">
                          <span className="font-mono text-xs text-[#FAF9F5] truncate">
                            {fullDefaultRefUrl}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              void copyText(fullDefaultRefUrl);
                              notify({ tone: "success", title: "Invite link copied", description: fullDefaultRefUrl });
                            }}
                            className="inline-flex items-center gap-1.5 hw-mono text-[10px] font-semibold text-[#B8B5AB]/80 hover:text-[#FAF9F5] cursor-pointer shrink-0"
                          >
                            <Copy className="size-3.5" />
                            <span>Copy</span>
                          </button>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              void copyText(`Join me on perfelyniX's by ynlinix's: ${fullDefaultRefUrl}`);
                              notify({ tone: "info", title: "Share message copied to clipboard" });
                            }}
                            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#E5E2D9]/22 bg-[#161615] hover:border-[#FAF9F5] px-4 py-2.5 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer"
                          >
                            <Share2 className="size-3.5" />
                            <span>Post</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              void copyText(fullDefaultRefUrl);
                              notify({ tone: "info", title: "Invite link copied for email" });
                            }}
                            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#E5E2D9]/22 bg-[#161615] hover:border-[#FAF9F5] px-4 py-2.5 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer"
                          >
                            <Mail className="size-3.5" />
                            <span>Email</span>
                          </button>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h2 className="font-[family-name:var(--font-heading)] text-[36px] font-light leading-none tracking-[-0.02em]">
                        Links
                      </h2>

                      <div className="divide-y divide-[#E5E2D9]/8 rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19]">
                        {portalState.referralLinks.map((link) => {
                          const url = `https://portal.ynlinix.com/r/${link.slug}`;
                          return (
                            <div
                              key={link.slug}
                              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                            >
                              <span className="font-mono text-xs text-[#FAF9F5] truncate">
                                {url}
                              </span>
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    void copyText(url);
                                    notify({ tone: "success", title: "Copied", description: url });
                                  }}
                                  className="inline-flex items-center gap-1 hw-mono text-[10px] text-[#B8B5AB]/80 hover:text-[#FAF9F5] cursor-pointer"
                                >
                                  <Copy className="size-3" />
                                  <span>Copy</span>
                                </button>
                                {link.isDefault ? (
                                  <span className="bg-[#FAF9F5]/14 px-2 py-0.5 hw-mono text-[9.5px] font-semibold text-[#FAF9F5]">
                                    Default
                                  </span>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updatePortalState((prev) => ({
                                          ...prev,
                                          referralLinks: prev.referralLinks.map((r) => ({
                                            ...r,
                                            isDefault: r.slug === link.slug,
                                          })),
                                        }))
                                      }
                                      className="hw-mono text-[10px] text-[#E39476] hover:underline cursor-pointer"
                                    >
                                      Make default
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={`Remove ${link.slug}`}
                                      onClick={() =>
                                        updatePortalState((prev) => ({
                                          ...prev,
                                          referralLinks: prev.referralLinks.filter(
                                            (r) => r.slug !== link.slug,
                                          ),
                                        }))
                                      }
                                      className="text-[#B8B5AB]/50 hover:text-[#FCA5A5] cursor-pointer"
                                    >
                                      <Trash2 className="size-3.5" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <form onSubmit={handleAddReferralSlug} className="space-y-2">
                        <label
                          htmlFor="custom-ref-slug"
                          className="block text-xs text-[#D6D3C9]/76"
                        >
                          Add a custom link
                        </label>
                        <div className="flex gap-2">
                          <input
                            id="custom-ref-slug"
                            type="text"
                            value={customSlug}
                            maxLength={32}
                            onChange={(e) => setCustomSlug(e.target.value)}
                            placeholder="/r/ e.g. quiet-fox"
                            className="flex-1 rounded-[2px] border border-[#E5E2D9]/16 bg-[#161615] px-3.5 py-2.5 text-xs text-[#FAF9F5] placeholder:text-[#B8B5AB]/38 focus:border-[#E39476] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="rounded-[2px] border border-[#E5E2D9]/20 bg-[#1B1B19] hover:border-[#FAF9F5] hover:bg-[#C15F3C] px-4 py-2.5 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Add link
                          </button>
                        </div>
                        <p className="text-[11px] text-[#B8B5AB]/55">
                          3–32 lowercase letters, numbers, or dashes. Every invite link connects back to your workspace directory.
                        </p>
                      </form>
                    </section>

                    <section className="space-y-4">
                      <h2 className="font-[family-name:var(--font-heading)] text-[36px] font-light leading-none tracking-[-0.02em]">
                        Summary
                      </h2>
                      <div className="grid grid-cols-2 rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19] p-5 gap-4">
                        {[
                          { label: "Active invite links", val: String(portalState.referralLinks.length) },
                          { label: "Members joined", val: "0" },
                        ].map((stat) => (
                          <div key={stat.label} className="space-y-1">
                            <div className="hw-mono text-[10px] text-[#B8B5AB]/68">
                              {stat.label}
                            </div>
                            <div className="font-[family-name:var(--font-heading)] text-[40px] font-light leading-none text-[#B8B5AB]/72 tabular-nums">
                              {stat.val}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h2 className="font-[family-name:var(--font-heading)] text-[36px] font-light leading-none tracking-[-0.02em]">
                        Activity
                      </h2>
                      <div className="rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19] px-5 py-8 text-center text-xs text-[#B8B5AB]/66">
                        Collaborator sign-ups appear here as soon as someone joins through your link.
                      </div>
                      <p className="text-xs text-[#B8B5AB]/56 leading-relaxed">
                        For organization-wide directory onboarding, contact{" "}
                        <span className="text-[#FAF9F5] underline underline-offset-4">
                          enterprise@ynlinix.com
                        </span>
                        .
                      </p>
                    </section>
                  </div>
                )}

                {/* ======================================================
                    6. MANAGE AGENTS (Real Firebase agents + Chat accounts)
                   ====================================================== */}
                {tab === "manage-agents" && (
                  <div className="space-y-10">
                    {agents.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                        <Bot className="size-8 text-[#B8B5AB]/36" />
                        <div className="space-y-1.5 max-w-md">
                          <h1 className="font-[family-name:var(--font-heading)] text-[36px] font-light leading-tight">
                            No agents yet
                          </h1>
                          <p className="text-[13.5px] text-[#D6D3C9]/72">
                            Deploy your first perfelyniX&apos;s Cloud instance to get persistent Lontar memory and continuous runtime orchestration.
                          </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => switchTab("create-agent")}
                            className="rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] px-5 py-2.5 hw-mono text-[11px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer"
                          >
                            Create agent
                          </button>
                        </div>
                      </div>
                    ) : (
                      <section className="space-y-4">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                          <div className="space-y-1">
                            <h1 className="font-[family-name:var(--font-heading)] text-[42px] font-light leading-none tracking-[-0.025em]">
                              Cloud Agents
                            </h1>
                            <p className="text-xs text-[#D6D3C9]/72 tabular-nums">
                              Container runtime · {profile.cloudRegion} ·{" "}
                              <span className="text-[#EDB59E] font-medium">
                                {profile.cloudStatus === "running" ? "Running" : "Stopped"}
                              </span>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const nextStatus =
                                  profile.cloudStatus === "running" ? "stopped" : "running";
                                void onUpdateProfile(
                                  { cloudStatus: nextStatus },
                                  nextStatus === "running"
                                    ? "Cloud container started"
                                    : "Cloud container paused",
                                );
                              }}
                              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#E5E2D9]/22 bg-[#1B1B19] hover:border-[#FAF9F5] px-3.5 py-2 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer"
                            >
                              {profile.cloudStatus === "running" ? (
                                <>
                                  <Pause className="size-3" />
                                  <span>Pause host</span>
                                </>
                              ) : (
                                <>
                                  <Play className="size-3" />
                                  <span>Start host</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => switchTab("create-agent")}
                              className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer"
                            >
                              <Plus className="size-3.5" />
                              <span>Create agent</span>
                            </button>
                          </div>
                        </div>

                        <div className="divide-y divide-[#E5E2D9]/10 rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19]">
                          {agents.map((agent) => (
                            <div
                              key={agent.id}
                              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.025] transition-colors"
                            >
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex items-center gap-2.5 flex-wrap">
                                  <span className="text-sm font-semibold text-[#FAF9F5]">
                                    {agent.name}
                                  </span>
                                  <span className="text-xs text-[#B8B5AB]/52">·</span>
                                  <span className="text-xs text-[#D6D3C9]/72">
                                    {agent.role}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-[11.5px] text-[#B8B5AB]/58 tabular-nums">
                                  <span>{getModelLabel(agent.model)}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>
                                    {sessionCounts[agent.id] ?? 0}{" "}
                                    {(sessionCounts[agent.id] ?? 0) === 1 ? "session" : "sessions"}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      agent.status === "active"
                                        ? "text-[#EDB59E]"
                                        : "text-[#B8B5AB]/48"
                                    }
                                  >
                                    {agent.status === "active" ? "Active" : "Paused"}
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => void onStartAgentChat(agent)}
                                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#E5E2D9]/24 bg-[#151514] hover:border-[#FAF9F5] hover:bg-[#C15F3C] px-3 py-1.5 hw-mono text-[10px] font-semibold text-[#FAF9F5] transition-colors cursor-pointer"
                                >
                                  <MessageSquare className="size-3" />
                                  <span>Open chat</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void onToggleAgent(agent)}
                                  className="rounded-[2px] border border-[#E5E2D9]/16 px-2.5 py-1.5 hw-mono text-[10px] text-[#D6D3C9]/80 hover:text-[#FAF9F5] hover:border-[#E5E2D9]/40 cursor-pointer"
                                >
                                  {agent.status === "active" ? "Pause" : "Resume"}
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete ${agent.name}`}
                                  onClick={() => void onDeleteAgent(agent)}
                                  className="grid size-7 place-items-center rounded-[2px] text-[#B8B5AB]/52 hover:bg-[#DC2626]/20 hover:text-[#FCA5A5] cursor-pointer"
                                >
                                  <Trash2 className="size-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* YOUR CHAT ACCOUNTS 3-step hairline box + 2x2 messaging deck (faithful to t_025.jpg) */}
                    <section className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="inline-block bg-[#FAF9F5] text-[#141413] hw-mono text-[10px] font-bold tracking-[0.09em] px-1.5 py-[2px] leading-none">
                          Your chat accounts
                        </span>
                        <span className="text-[#B8B5AB]/68">
                          Accounts belong to you in {profile.email}&apos;s account. An agent&apos;s settings decide who can use it.
                        </span>
                      </div>

                      <div className="grid border border-[#E5E2D9]/14 divide-y md:divide-y-0 md:divide-x divide-[#E5E2D9]/14 md:grid-cols-3 bg-[#171716]">
                        <div className="p-5 space-y-2.5">
                          <div className="text-[11px] text-[#B8B5AB]/55">
                            Step 1 · Optional on Slack
                          </div>
                          <div className="hw-mono text-[11px] font-semibold tracking-[0.06em] text-[#FAF9F5]">
                            Add the bot to your workspace
                          </div>
                          <p className="text-xs leading-relaxed text-[#D6D3C9]/70">
                            Installs perfelyniX&apos;s as its own bot in the workspace, so everyone there can message agents. Once per workspace.
                          </p>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => openChannelModal("Slack")}
                              className="rounded-[2px] border border-[#E5E2D9]/26 px-3 py-1.5 hw-mono text-[10px] font-semibold text-[#FAF9F5] hover:border-[#FAF9F5] hover:bg-white/10 cursor-pointer"
                            >
                              Add to...
                            </button>
                          </div>
                          <p className="text-[11px] text-[#B8B5AB]/48">Telegram needs no install</p>
                        </div>

                        <div className="p-5 space-y-2.5">
                          <div className="text-[11px] text-[#B8B5AB]/55">Step 2</div>
                          <div className="hw-mono text-[11px] font-semibold tracking-[0.06em] text-[#FAF9F5]">
                            Connect your own account
                          </div>
                          <p className="text-xs leading-relaxed text-[#D6D3C9]/70">
                            Links your account so agents can read your messages and reply as you. Separate from installing the bot. Use + on its row below.
                          </p>
                        </div>

                        <div className="p-5 space-y-2.5">
                          <div className="text-[11px] text-[#B8B5AB]/55">Step 3</div>
                          <div className="hw-mono text-[11px] font-semibold tracking-[0.06em] text-[#FAF9F5]">
                            Message the bot
                          </div>
                          <p className="text-xs leading-relaxed text-[#D6D3C9]/70">
                            DM it, or @mention it in a channel to hand off live threads with shared Lontar memory.
                          </p>
                        </div>
                      </div>

                      <div className="grid border border-[#E5E2D9]/14 sm:grid-cols-2 bg-[#171716]">
                        {CHAT_ACCOUNT_CARDS.map((card) => {
                          const conn = channels.find((c) => c.provider === card.provider);
                          const linked = Boolean(conn?.connected && conn.handle);
                          return (
                            <div
                              key={card.provider}
                              className="flex flex-col justify-between gap-2.5 border-b border-r border-[#E5E2D9]/12 p-5"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {card.provider === "Discord" ? (
                                    <SocialDiscordIcon className="size-3.5 text-[#FAF9F5] shrink-0" />
                                  ) : (
                                    <MessageSquare className="size-3.5 text-[#D6D3C9]/80 shrink-0" />
                                  )}
                                  <span className="hw-mono text-[11px] font-semibold tracking-[0.06em] text-[#FAF9F5]">
                                    {card.label}
                                  </span>
                                  <span
                                    className={`text-xs truncate ${
                                      linked ? "text-[#EDB59E]" : "text-[#B8B5AB]/52"
                                    }`}
                                  >
                                    {linked ? conn!.handle : "None linked"}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  aria-label={`Configure ${card.label}`}
                                  onClick={() => openChannelModal(card.provider)}
                                  className="grid size-7 shrink-0 place-items-center rounded-[2px] border border-[#E5E2D9]/20 text-[#D6D3C9]/80 hover:border-[#FAF9F5] hover:bg-[#C15F3C] hover:text-[#FAF9F5] transition-colors cursor-pointer"
                                >
                                  <Plus className="size-3.5" />
                                </button>
                              </div>
                              <p className="text-xs leading-relaxed text-[#B8B5AB]/66">
                                {card.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </div>
                )}

                {/* ======================================================
                    7. CONNECTED AGENTS
                   ====================================================== */}
                {tab === "connected-agents" && (
                  <div className="space-y-8 max-w-3xl">
                    <div className="space-y-1.5">
                      <h1 className="font-[family-name:var(--font-heading)] text-[44px] font-light leading-none tracking-[-0.025em]">
                        Connected Agents
                      </h1>
                      <p className="text-sm text-[#D6D3C9]/76">
                        Pair local macOS, Windows, or Linux CLI daemons directly with your ynlinix&apos;s Portal account.
                      </p>
                    </div>

                    <div className="rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19] p-6 space-y-4">
                      <span className="inline-block bg-[#FAF9F5] text-[#141413] hw-mono text-[10px] font-bold tracking-[0.09em] px-1.5 py-[2px] leading-none">
                        Pair a local machine
                      </span>
                      <p className="text-xs text-[#D6D3C9]/74 leading-relaxed">
                        Run this command in your terminal to link a local perfelyniX&apos;s agent with your shared Lontar memory and cloud routines:
                      </p>
                      <div className="flex items-center justify-between gap-3 rounded-[2px] border border-[#E5E2D9]/14 bg-[#121211] px-4 py-3 font-mono text-xs text-[#FAF9F5]">
                        <code className="overflow-x-auto mj-scroll-none whitespace-nowrap">
                          curl -fsSL https://perfelynix.com/install.sh | bash &amp;&amp; perfelynix login --portal
                        </code>
                        <button
                          type="button"
                          onClick={() => {
                            void copyText(
                              "curl -fsSL https://perfelynix.com/install.sh | bash && perfelynix login --portal",
                            );
                            notify({ tone: "success", title: "Pairing command copied" });
                          }}
                          className="shrink-0 text-[#B8B5AB]/70 hover:text-[#E39476] cursor-pointer"
                        >
                          <Copy className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="rounded-[2px] border border-[#E5E2D9]/10 bg-[#1B1B19] px-5 py-8 text-center space-y-2">
                      <Cpu className="mx-auto size-6 text-[#B8B5AB]/40" />
                      <p className="text-sm text-[#FAF9F5]">No external CLI nodes linked yet</p>
                      <p className="text-xs text-[#B8B5AB]/62">
                        {agents.length} cloud {agents.length === 1 ? "agent is" : "agents are"} currently managed in {profile.cloudRegion}.
                      </p>
                    </div>
                  </div>
                )}

                {/* ======================================================
                    8. CONNECTORS
                   ====================================================== */}
                {tab === "connectors" && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-1.5">
                        <h1 className="font-[family-name:var(--font-heading)] text-[44px] font-light leading-none tracking-[-0.025em]">
                          Connectors
                        </h1>
                        <p className="text-sm text-[#D6D3C9]/76">
                          Toggle built-in MCP tool connectors exposed to your perfelyniX&apos;s agents.
                        </p>
                      </div>
                      <div className="relative w-full sm:w-64">
                        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[#B8B5AB]/48" />
                        <input
                          type="text"
                          value={connectorSearch}
                          onChange={(e) => setConnectorSearch(e.target.value)}
                          placeholder="Filter connectors..."
                          className="w-full rounded-[2px] border border-[#E5E2D9]/16 bg-[#1A1A18] pl-9 pr-3 py-2 text-xs text-[#FAF9F5] placeholder:text-[#B8B5AB]/38 focus:border-[#E39476] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {MCP_CONNECTORS.filter(
                        (c) =>
                          !connectorSearch.trim() ||
                          c.name.toLowerCase().includes(connectorSearch.trim().toLowerCase()) ||
                          c.category.toLowerCase().includes(connectorSearch.trim().toLowerCase()),
                      ).map((conn) => {
                        const enabled = portalState.enabledConnectors.includes(conn.id);
                        return (
                          <div
                            key={conn.id}
                            className="flex items-start justify-between gap-4 rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19] p-5"
                          >
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex items-center gap-2 text-xs text-[#B8B5AB]/58">
                                <span className="text-sm font-semibold text-[#FAF9F5]">
                                  {conn.name}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{conn.category}</span>
                              </div>
                              <p className="text-xs leading-relaxed text-[#D6D3C9]/70">
                                {conn.summary}
                              </p>
                            </div>
                            <SharpSwitch
                              label={`Toggle ${conn.name}`}
                              checked={enabled}
                              onChange={(next) => {
                                updatePortalState((prev) => ({
                                  ...prev,
                                  enabledConnectors: next
                                    ? [...prev.enabledConnectors, conn.id]
                                    : prev.enabledConnectors.filter((id) => id !== conn.id),
                                }));
                                notify({
                                  tone: next ? "success" : "info",
                                  title: next
                                    ? `${conn.name} enabled`
                                    : `${conn.name} disabled`,
                                });
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ======================================================
                    9. API DOCS & PORTAL MCP & LEGAL
                   ====================================================== */}
                {tab === "api-docs" && (
                  <div className="space-y-6 max-w-3xl">
                    <div className="space-y-1.5">
                      <h1 className="font-[family-name:var(--font-heading)] text-[44px] font-light leading-none tracking-[-0.025em]">
                        API Docs
                      </h1>
                      <p className="text-sm text-[#D6D3C9]/76">
                        One OpenAI-compatible gateway endpoint for every model permitted by your ynlinix&apos;s Portal policies.
                      </p>
                    </div>
                    <div className="rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19] p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="hw-mono text-[10.5px] font-semibold text-[#E39476]">
                          Quickstart request
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const snippet = `curl https://api.ynlinix.com/v1/chat/completions \\\n  -H "Authorization: Bearer $YNLINIX_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"google/gemini-hydrogen","messages":[{"role":"user","content":"Summarize today'\''s deploy."}]}'`;
                            void copyText(snippet);
                            notify({ tone: "success", title: "cURL snippet copied" });
                          }}
                          className="inline-flex items-center gap-1 hw-mono text-[10px] text-[#D6D3C9]/80 hover:text-[#FAF9F5] cursor-pointer"
                        >
                          <Copy className="size-3" />
                          <span>Copy</span>
                        </button>
                      </div>
                      <pre className="portal-scroll overflow-x-auto rounded-[2px] border border-[#E5E2D9]/10 bg-[#121211] p-4 font-mono text-xs leading-relaxed text-[#EDEAE1]">
{`curl https://api.ynlinix.com/v1/chat/completions \\
  -H "Authorization: Bearer $YNLINIX_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "google/gemini-hydrogen",
    "messages": [
      { "role": "user", "content": "Summarize today's deploy." }
    ]
  }'`}
                      </pre>
                    </div>
                  </div>
                )}

                {tab === "portal-mcp" && (
                  <div className="space-y-6 max-w-3xl">
                    <div className="space-y-1.5">
                      <h1 className="font-[family-name:var(--font-heading)] text-[44px] font-light leading-none tracking-[-0.025em]">
                        Portal MCP
                      </h1>
                      <p className="text-sm text-[#D6D3C9]/76">
                        Connect external Model Context Protocol clients to inspect usage telemetry, trigger routines, and query your Lontar knowledge library.
                      </p>
                    </div>
                    <div className="rounded-[2px] border border-[#E5E2D9]/12 bg-[#1B1B19] p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 hw-mono text-[10.5px] font-semibold text-[#E39476]">
                          <Link2 className="size-3.5" />
                          <span>mcp.json configuration</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const snippet = JSON.stringify(
                              {
                                mcpServers: {
                                  "ynlinix-portal": {
                                    url: "https://portal.ynlinix.com/mcp",
                                    headers: { Authorization: "Bearer ${YNLINIX_API_KEY}" },
                                  },
                                },
                              },
                              null,
                              2,
                            );
                            void copyText(snippet);
                            notify({ tone: "success", title: "MCP config copied" });
                          }}
                          className="inline-flex items-center gap-1 hw-mono text-[10px] text-[#D6D3C9]/80 hover:text-[#FAF9F5] cursor-pointer"
                        >
                          <Copy className="size-3" />
                          <span>Copy</span>
                        </button>
                      </div>
                      <pre className="portal-scroll overflow-x-auto rounded-[2px] border border-[#E5E2D9]/10 bg-[#121211] p-4 font-mono text-xs leading-relaxed text-[#EDEAE1]">
{`{
  "mcpServers": {
    "ynlinix-portal": {
      "url": "https://portal.ynlinix.com/mcp",
      "headers": {
        "Authorization": "Bearer \${YNLINIX_API_KEY}"
      }
    }
  }
}`}
                      </pre>
                    </div>
                  </div>
                )}

                {tab === "privacy" && (
                  <PrivacyPolicyContent
                    onSwitchDoc={(next) => switchTab(next)}
                    onOpenPolicies={() => switchTab("policies")}
                  />
                )}

                {tab === "terms" && (
                  <TermsOfServiceContent
                    onSwitchDoc={(next) => switchTab(next)}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* ================================================================
          RIGHT SLIDE-OVER DRAWER: "MODELS THESE POLICIES ALLOW" (t_018.jpg)
         ================================================================ */}
      <AnimatePresence>
        {modelsDrawerOpen && (
          <div className="fixed inset-0 z-[125] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModelsDrawerOpen(false)}
              className="absolute inset-0 bg-[#0C0C0B]/65 backdrop-blur-[2px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Models these policies allow"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="relative z-10 flex h-full w-full max-w-[540px] flex-col border-l border-[#E5E2D9]/16 bg-[#151514] text-[#FAF9F5] shadow-[-24px_0_80px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E5E2D9]/12 px-6 py-4">
                <div>
                  <h2 className="hw-mono text-[11px] font-semibold tracking-[0.08em] text-[#FAF9F5]">
                    Models these policies allow
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#B8B5AB]/62 tabular-nums">
                    {visibleDrawerModels.length} of {MODEL_CATALOG.length} eligible · context &amp; policy tier
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close models drawer"
                  onClick={() => setModelsDrawerOpen(false)}
                  className="grid size-8 place-items-center rounded text-[#B8B5AB]/70 hover:bg-white/10 hover:text-[#FAF9F5] cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="border-b border-[#E5E2D9]/10 px-6 py-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[#B8B5AB]/48" />
                  <input
                    type="text"
                    autoFocus
                    value={modelsSearch}
                    onChange={(e) => setModelsSearch(e.target.value)}
                    placeholder="Search provider or model..."
                    className="w-full rounded-[2px] border border-[#E5E2D9]/14 bg-[#1B1B19] pl-9 pr-3 py-2 text-xs text-[#FAF9F5] placeholder:text-[#B8B5AB]/40 focus:border-[#E39476] focus:outline-none"
                  />
                </div>
              </div>

              <div className="portal-scroll flex-1 overflow-y-auto px-6 py-2 divide-y divide-[#E5E2D9]/[0.06]">
                {visibleDrawerModels.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-4 py-3 text-[12.5px] hover:text-[#E39476] transition-colors"
                  >
                    <span className="font-medium truncate">{m.label}</span>
                    <span className="shrink-0 font-mono text-[11.5px] text-[#B8B5AB]/72 tabular-nums">
                      {m.contextWindow} · {m.zeroDataRetention ? "ZDR" : m.noTraining ? "No training" : "Standard"}
                    </span>
                  </div>
                ))}
                {visibleDrawerModels.length === 0 && (
                  <div className="py-12 text-center text-xs text-[#B8B5AB]/58">
                    No models match &ldquo;{modelsSearch}&rdquo;.
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* ================================================================
          ANDROID-STYLE FLOATING BOTTOM TAB BAR (Mobile < md, zero hamburger)
         ================================================================ */}
      <nav
        aria-label="Mobile portal navigation"
        className="md:hidden fixed bottom-3 left-3 right-3 z-[95] mx-auto max-w-[440px]"
      >
        <div className="grid h-[58px] grid-cols-5 items-center gap-1 rounded-2xl border border-[#E5E2D9]/18 bg-[#1B1B19]/94 p-1.5 shadow-[0_16px_42px_rgba(0,0,0,0.72)] backdrop-blur-xl">
          {(
            [
              { id: "usage", label: "Usage", Icon: BarChart3 },
              { id: "api-keys", label: "Keys", Icon: KeyRound },
              { id: "policies", label: "Policies", Icon: Shield },
              { id: "manage-agents", label: "Cloud", Icon: Cloud },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active =
              !mobileMoreOpen &&
              (tab === id ||
                (id === "manage-agents" &&
                  (tab === "create-agent" || tab === "connected-agents")));
            return (
              <button
                key={id}
                type="button"
                onClick={() => switchTab(id)}
                className={`relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors cursor-pointer ${
                  active ? "text-[#FAF9F5]" : "text-[#D2CFC5]/65"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portal-mobile-dock-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#C15F3C] ring-1 ring-[#E39476]/40"
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 size-[17px]" />
                <span className="relative z-10 text-[9.5px] font-semibold leading-none">
                  {label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileMoreOpen((v) => !v)}
            className={`relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors cursor-pointer ${
              mobileMoreOpen ? "text-[#FAF9F5]" : "text-[#D2CFC5]/65"
            }`}
          >
            {mobileMoreOpen && (
              <motion.span
                layoutId="portal-mobile-dock-pill"
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-xl bg-[#C15F3C] ring-1 ring-[#E39476]/40"
                aria-hidden="true"
              />
            )}
            <MoreHorizontal className="relative z-10 size-[17px]" />
            <span className="relative z-10 text-[9.5px] font-semibold leading-none">More</span>
          </button>
        </div>
      </nav>

      {/* Mobile slide-up More sheet */}
      <AnimatePresence>
        {mobileMoreOpen && (
          <div className="md:hidden fixed inset-0 z-[94] flex items-end pb-[80px] px-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMoreOpen(false)}
              className="fixed inset-0 bg-[#0C0C0B]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="relative z-10 mx-auto w-full max-w-[440px] rounded-2xl border border-[#E5E2D9]/18 bg-[#1B1B19] p-4 shadow-2xl space-y-2.5"
            >
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { label: "Invites", Icon: Users, action: () => switchTab("referrals") },
                    { label: "New Cloud", Icon: LayoutGrid, action: () => switchTab("create-agent") },
                    { label: "Connectors", Icon: Plug, action: () => switchTab("connectors") },
                    {
                      label: "Models",
                      Icon: Network,
                      action: () => {
                        setMobileMoreOpen(false);
                        setModelsDrawerOpen(true);
                      },
                    },
                    { label: "API Docs", Icon: BookOpen, action: () => switchTab("api-docs") },
                    { label: "Portal MCP", Icon: Terminal, action: () => switchTab("portal-mcp") },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E5E2D9]/12 bg-[#0C0C0B] py-3 px-2 text-[11px] font-medium text-[#FAF9F5] hover:border-[#E39476]/45 cursor-pointer"
                  >
                    <item.Icon className="size-4 text-[#E39476]" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    onOpenStudio();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#C15F3C] py-2.5 text-xs font-semibold text-[#FAF9F5] cursor-pointer"
                >
                  <MessageSquare className="size-3.5" />
                  <span>Agent Studio</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    void onSignOut();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#DC2626]/35 py-2.5 text-xs font-semibold text-[#FCA5A5] cursor-pointer"
                >
                  <LogOut className="size-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================================================================
          MODALS (Create API Key, Link Chat Account, Edit Name)
         ================================================================ */}

      <PortalModal
        open={keyModalOpen}
        title={revealedToken ? "Copy your new API key" : "Create API key"}
        subtitle={
          revealedToken
            ? "Store this sandbox token safely — only the masked prefix remains visible afterward."
            : "Give this workspace key a descriptive label to separate scripts or teams."
        }
        onClose={() => {
          setKeyModalOpen(false);
          setRevealedToken(null);
        }}
      >
        {revealedToken ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 rounded-[2px] border border-[#E39476]/40 bg-[#121211] px-3.5 py-3 font-mono text-xs text-[#F0BEA9]">
              <span className="truncate">{revealedToken}</span>
              <button
                type="button"
                onClick={() => {
                  void copyText(revealedToken);
                  notify({ tone: "success", title: "API key copied" });
                }}
                className="shrink-0 text-[#FAF9F5] hover:text-[#E39476] cursor-pointer"
              >
                <Copy className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setKeyModalOpen(false);
                setRevealedToken(null);
              }}
              className="w-full rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] py-2.5 hw-mono text-[11px] font-semibold text-[#FAF9F5] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleCreateApiKey} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="hw-mono text-[10px] text-[#D6D3C9]/78">Key label</span>
              <input
                type="text"
                autoFocus
                maxLength={60}
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                placeholder="e.g. Local CLI runner"
                className="w-full rounded-[2px] border border-[#E5E2D9]/18 bg-[#141413] px-3 py-2 text-sm text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setKeyModalOpen(false)}
                className="rounded-[2px] border border-[#E5E2D9]/18 px-4 py-2 text-xs text-[#D6D3C9] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] cursor-pointer"
              >
                Generate key
              </button>
            </div>
          </form>
        )}
      </PortalModal>

      <PortalModal
        open={Boolean(editingChannel)}
        title={`Connect ${editingChannel?.provider ?? ""}`}
        subtitle="Saved straight to your Firebase workspace channel registry."
        onClose={() => setEditingChannel(null)}
      >
        <form onSubmit={(e) => void handleSubmitChannelModal(e)} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="hw-mono text-[10px] text-[#D6D3C9]/78">Account handle or target</span>
            <input
              type="text"
              autoFocus
              maxLength={100}
              value={channelHandleDraft}
              onChange={(e) => setChannelHandleDraft(e.target.value)}
              placeholder="@handle or #channel (clear to unlink)"
              className="w-full rounded-[2px] border border-[#E5E2D9]/18 bg-[#141413] px-3 py-2 text-sm text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="hw-mono text-[10px] text-[#D6D3C9]/78">Reply mode</span>
            <select
              value={channelModeDraft}
              onChange={(e) => setChannelModeDraft(e.target.value as ChannelMode)}
              className="w-full rounded-[2px] border border-[#E5E2D9]/18 bg-[#141413] px-3 py-2 text-sm text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
            >
              <option value="Read & Reply">Read &amp; Reply</option>
              <option value="Alerts Only">Alerts Only</option>
              <option value="Draft Approval">Draft Approval</option>
            </select>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingChannel(null)}
              className="rounded-[2px] border border-[#E5E2D9]/18 px-4 py-2 text-xs text-[#D6D3C9] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] cursor-pointer"
            >
              Save account
            </button>
          </div>
        </form>
      </PortalModal>

      <PortalModal
        open={profileModalOpen}
        title="Account profile"
        subtitle={profile.email}
        onClose={() => setProfileModalOpen(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const cleaned = displayNameDraft.trim();
            if (!cleaned) return;
            void onUpdateProfile({ displayName: cleaned }, "Display name updated");
            setProfileModalOpen(false);
          }}
          className="space-y-4"
        >
          <label className="block space-y-1.5">
            <span className="hw-mono text-[10px] text-[#D6D3C9]/78">Display name</span>
            <input
              type="text"
              required
              maxLength={60}
              value={displayNameDraft}
              onChange={(e) => setDisplayNameDraft(e.target.value)}
              className="w-full rounded-[2px] border border-[#E5E2D9]/18 bg-[#141413] px-3 py-2 text-sm text-[#FAF9F5] focus:border-[#E39476] focus:outline-none"
            />
          </label>
          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setProfileModalOpen(false);
                void onSignOut();
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#FCA5A5] hover:underline cursor-pointer"
            >
              <LogOut className="size-3.5" />
              <span>Sign out</span>
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="rounded-[2px] border border-[#E5E2D9]/18 px-4 py-2 text-xs text-[#D6D3C9] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-[2px] bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 hw-mono text-[10.5px] font-semibold text-[#FAF9F5] cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </PortalModal>
    </div>
  );
}
