import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ART_ARCHIVE_ROTUNDA, ART_SWITCHBOARD } from "./majapahit-assets";
import { EditorialToastCard, type ToastTone } from "./EditorialToast";
import {
  BellPixelIcon,
  BotPixelIcon,
  ChatPixelIcon,
  CheckPixelIcon,
  ChevronDownPixelIcon,
  ClockPixelIcon,
  DocsPixelIcon,
  ExternalArrowPixelIcon,
  FlippedWingMark,
  GlobePixelIcon,
  MemoryPixelIcon,
  MicPixelIcon,
  PlugPixelIcon,
  PlusPixelIcon,
  SearchPixelIcon,
  SettingsPixelIcon,
  SuryaEmblemIcon,
} from "./pixel-icons";

interface ThreadMetric {
  label: string;
  value: string;
  note: string;
}

interface ThreadData {
  id: string;
  title: string;
  time?: string;
  group: "pinned" | "operations" | "sales";
  prompt: string;
  timestamp: string;
  traceSummary: string;
  traceSteps: Array<{ source: string; detail: string; duration: string }>;
  leadStart: string;
  leadBold1: string;
  leadMid: string;
  leadBold2: string;
  docTitle: string;
  docMeta: string;
  docTakeaway: string;
  metrics: ThreadMetric[];
  followUpQuestion: string;
  choices: string[];
  placeholder: string;
}

interface ExtraMessage {
  role: "user" | "agent";
  text: string;
}

const MODELS = ["perfelyniX Surya-4", "perfelyniX Patih-3.5", "perfelyniX Lontar-Mini"] as const;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const THREADS: ThreadData[] = [
  {
    id: "weekly-status",
    title: "Weekly status update",
    time: "Now",
    group: "operations",
    prompt: "Every Friday, pull this week's engineering metrics and send me a one-page status update.",
    timestamp: "Today at 4:02 PM",
    traceSummary: "Checked GitHub, HubSpot and Linear · 41s",
    traceSteps: [
      { source: "GitHub", detail: "Aggregated merged PRs, canary health & release tags (Nov 30 – Dec 4)", duration: "12s" },
      { source: "HubSpot", detail: "Counted onboarded workspaces & partner integrations", duration: "14s" },
      { source: "Linear", detail: "Verified release cycle milestones & deferred tickets", duration: "15s" },
    ],
    leadStart: "Here's this week's update. ",
    leadBold1: "Throughput is up 14%",
    leadMid: ", and ",
    leadBold2: "two launches shifted to Tuesday.",
    docTitle: "Weekly status, Nov 30 – Dec 4",
    docMeta: "One page · Saved to Library",
    docTakeaway:
      "Partner-driven onboarding lifted active workspaces by 29% week-over-week. Engineering flagged container telemetry QA and SAML SSO edge cases for Tuesday release.",
    metrics: [
      { label: "Merged releases", value: "38 builds", note: "Up 14% from last week" },
      { label: "New workspaces", value: "41", note: "12 came from the partner launch" },
      { label: "Milestones shipped", value: "3 of 5", note: "SSO and telemetry moved to Tuesday" },
    ],
    followUpQuestion: "Want this every Friday at 4 PM? I'll post it here and email you a copy.",
    choices: ["Yes, every Friday at 4 PM", "Pick a different time", "Just this once"],
    placeholder: "Ask about this week's milestones",
  },
  {
    id: "board-prep",
    title: "Quarterly ops review",
    group: "pinned",
    prompt: "Compile our Q4 architecture narrative with uptime, retention telemetry, and top three hiring priorities.",
    timestamp: "Yesterday at 6:18 PM",
    traceSummary: "Reviewed Notion, Datadog and Ashby · 52s",
    traceSteps: [
      { source: "Datadog", detail: "Validated global edge latency, uptime & memory utilization", duration: "19s" },
      { source: "Notion", detail: "Extracted KPI milestones from leadership updates", duration: "17s" },
      { source: "Ashby", detail: "Pulled open senior engineering & platform pipeline stages", duration: "16s" },
    ],
    leadStart: "Your Q4 ops memo draft is ready. ",
    leadBold1: "Edge uptime stands at 99.97%",
    leadMid: ", with ",
    leadBold2: "42ms median routing latency.",
    docTitle: "Q4 Architecture Briefing Memo",
    docMeta: "6 sections · Saved to Library",
    docTakeaway:
      "Cold-start latency improved 31% after regional container pre-warming. Three final-round candidates are scheduled for Staff Systems and Runtime Lead roles.",
    metrics: [
      { label: "Global uptime", value: "99.97%", note: "Across 14 cloud edge regions" },
      { label: "Median latency", value: "42 ms", note: "Includes Q4 gateway routing upgrades" },
      { label: "Key hires open", value: "3 roles", note: "All in final onsite stage" },
    ],
    followUpQuestion: "Should I export the slide appendix to PDF before Monday's review?",
    choices: ["Export PDF and share link", "Keep editing here first", "Attach latency breakdown"],
    placeholder: "Refine the Q4 architecture brief",
  },
  {
    id: "q4-rollout",
    title: "Q4 security sign-off",
    group: "pinned",
    prompt: "Highlight enterprise rollouts finishing this month that still need final InfoSec verification.",
    timestamp: "Yesterday at 11:05 AM",
    traceSummary: "Synced Salesforce, Gmail and Slack · 33s",
    traceSteps: [
      { source: "Linear", detail: "Filtered stage 4+ rollouts targeted for December", duration: "11s" },
      { source: "Gmail", detail: "Checked pending SOC 2 and DPA threads", duration: "13s" },
      { source: "Slack", detail: "Cross-checked #security-desk escalations from solutions eng", duration: "9s" },
    ],
    leadStart: "Audited 18 late-stage deployments. ",
    leadBold1: "14 tenants are cleared to launch",
    leadMid: ", while ",
    leadBold2: "4 rollouts await InfoSec.",
    docTitle: "December Rollout Readiness",
    docMeta: "Briefing table · Saved to Library",
    docTakeaway:
      "Nusantara Logistics and Meridian Bank only need finalized VPC peering diagrams. Verification packets are queued for your review.",
    metrics: [
      { label: "Cleared to deploy", value: "14 tenants", note: "9 clusters already provisioned" },
      { label: "Awaiting InfoSec", value: "4 teams", note: "Pending VPC topology sign-off" },
      { label: "Avg cycle time", value: "26 days", note: "Down 5 days vs Q3" },
    ],
    followUpQuestion: "Want me to send the SOC 2 packet to those four security reviewers?",
    choices: ["Queue drafts for approval", "Notify deployment owners in Slack", "Just flag in tracker"],
    placeholder: "Filter rollouts by owner or region",
  },
  {
    id: "cluster-routing",
    title: "Q1 cluster routing",
    time: "2h",
    group: "operations",
    prompt: "Compare our proposed Q1 cluster routing mix against actual November inference telemetry.",
    timestamp: "Today at 2:14 PM",
    traceSummary: "Queried Edge Telemetry and Ops sheet · 29s",
    traceSteps: [
      { source: "Telemetry", detail: "Parsed token throughput across 14 edge regions", duration: "11s" },
      { source: "Sheets", detail: "Matched department capacity targets in Q1-2026 forecast", duration: "10s" },
      { source: "Sandbox", detail: "Simulated 1.4x team seat growth scenario", duration: "8s" },
    ],
    leadStart: "Simulation complete. ",
    leadBold1: "Median latency dropped 24%",
    leadMid: " after routing routine summaries to ",
    leadBold2: "Lontar-Mini.",
    docTitle: "Q1 Infrastructure Routing Plan",
    docMeta: "Scenario model · Saved to Library",
    docTakeaway:
      "Caching Lontar skills across edge hubs frees 38% cluster headroom for dedicated Singapore and Frankfurt enterprise nodes.",
    metrics: [
      { label: "Projected headroom", value: "38.2%", note: "Above peak load margin" },
      { label: "Tokens per turn", value: "1,140", note: "Down from 1,490 in Oct" },
      { label: "Cold-start saving", value: "410 ms", note: "Scale-to-zero containers" },
    ],
    followUpQuestion: "Lock this routing profile as the baseline for engineering leads?",
    choices: ["Set as Q1 baseline", "Run 2x growth stress test", "Share with Platform"],
    placeholder: "Ask about routing assumptions",
  },
  {
    id: "launch-tracker",
    title: "Launch tracker",
    time: "1d",
    group: "operations",
    prompt: "Summarize readiness for the desktop release across macOS, Windows, and Linux.",
    timestamp: "Yesterday at 4:40 PM",
    traceSummary: "Checked GitHub Actions and Linear · 24s",
    traceSteps: [
      { source: "GitHub", detail: "Confirmed notarized artifacts for arm64 and x64", duration: "10s" },
      { source: "Linear", detail: "Verified zero open P0/P1 release blockers", duration: "7s" },
      { source: "Docs", detail: "Diffed migration notes for CLI v2.8", duration: "7s" },
    ],
    leadStart: "Desktop v2.8 is nearly green. ",
    leadBold1: "All three installers are signed",
    leadMid: ", leaving ",
    leadBold2: "one changelog review.",
    docTitle: "Release v2.8 Readiness",
    docMeta: "Checklist · Saved to Library",
    docTakeaway:
      "Auto-updater canary ran across 320 internal machines with 99.94% clean restarts and 38% faster cold launch.",
    metrics: [
      { label: "Signed builds", value: "5 of 5", note: "macOS, Windows, Linux" },
      { label: "Canary uptime", value: "99.94%", note: "320 active seats tested" },
      { label: "Open blockers", value: "0 P0", note: "1 docs review pending" },
    ],
    followUpQuestion: "Ready to promote v2.8 to the public release channel at 10 AM?",
    choices: ["Schedule rollout for 10 AM", "Expand canary to 20%", "Hold pending changelog"],
    placeholder: "Check build SHA or release notes",
  },
  {
    id: "onboarding-checkins",
    title: "Onboarding check-ins",
    time: "3h",
    group: "sales",
    prompt: "Find active partner teams in their first 45 days and draft check-in messages based on usage.",
    timestamp: "Today at 1:09 PM",
    traceSummary: "Checked HubSpot, Linear and telemetry · 37s",
    traceSteps: [
      { source: "Linear", detail: "Listed 7 partner workspaces deployed before Jan 25", duration: "12s" },
      { source: "HubSpot", detail: "Fetched champion contacts & onboarding notes", duration: "12s" },
      { source: "Workspace", detail: "Summarized automated workflows saved per team", duration: "13s" },
    ],
    leadStart: "Reviewed seven active workspaces. ",
    leadBold1: "Six show rising adoption",
    leadMid: "; ",
    leadBold2: "one needs connector setup help.",
    docTitle: "45-Day Onboarding Queue",
    docMeta: "7 personalized drafts · Library",
    docTakeaway:
      "Garuda Retail tripled scheduled agent routines last month and shared four new Lontar workflows across its internal library.",
    metrics: [
      { label: "Active routines", value: "142 jobs", note: "Across 7 team workspaces" },
      { label: "High adoption", value: "6 teams", note: "Above 85% daily seat activity" },
      { label: "Needs assistance", value: "1 team", note: "Slack gateway disconnected" },
    ],
    followUpQuestion: "Open the reconnect guide draft for the one quiet account first?",
    choices: ["Send reconnect check-in", "Share Lontar templates", "Post summary to #ops"],
    placeholder: "Adjust tone or ask about a workspace",
  },
];

const RAIL_VIEWS = [
  { id: "chats", label: "Chats", icon: ChatPixelIcon },
  { id: "agents", label: "Agents", icon: BotPixelIcon },
  { id: "memory", label: "Lontar Memory", icon: MemoryPixelIcon },
  { id: "plugins", label: "Integrations", icon: PlugPixelIcon },
  { id: "files", label: "Library", icon: DocsPixelIcon },
  { id: "schedules", label: "Routines", icon: ClockPixelIcon },
] as const;

export function PerfelynixAppShowcase({
  chrome = "browser",
  onOpenApp,
}: {
  chrome?: "browser" | "desktop";
  onOpenApp?: () => void;
}) {
  const [activeId, setActiveId] = React.useState<string>("weekly-status");
  const [activeRail, setActiveRail] = React.useState<(typeof RAIL_VIEWS)[number]["id"]>("chats");
  const [pinnedOpen, setPinnedOpen] = React.useState(true);
  const [agentsOpen, setAgentsOpen] = React.useState(true);
  const [opsOpen, setOpsOpen] = React.useState(true);
  const [salesOpen, setSalesOpen] = React.useState(true);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [traceExpanded, setTraceExpanded] = React.useState(false);
  const [docExpanded, setDocExpanded] = React.useState(false);
  const [modelIdx, setModelIdx] = React.useState(0);
  const [draft, setDraft] = React.useState("");
  const [selectedChoices, setSelectedChoices] = React.useState<Record<string, number>>({});
  const [extraByThread, setExtraByThread] = React.useState<Record<string, ExtraMessage[]>>({});
  const [notice, setNotice] = React.useState<{ id: number; title: string; detail?: string; tone?: ToastTone } | null>(null);

  const activeThread = THREADS.find((t) => t.id === activeId) ?? THREADS[0];
  const extras = extraByThread[activeThread.id] ?? [];
  const chosenIdx = selectedChoices[activeThread.id];

  const showNotice = (title: string, detail?: string, tone: ToastTone = "info") => {
    setNotice({ id: Date.now(), title, detail, tone });
  };

  React.useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(t);
  }, [notice]);

  const selectThread = (id: string) => {
    setActiveId(id);
    setTraceExpanded(false);
    setDocExpanded(false);
  };

  const handleChoice = (idx: number, label: string) => {
    setSelectedChoices((prev) => ({ ...prev, [activeThread.id]: idx }));
    const replies = [
      `Confirmed: "${label}". Saved to your active routines and synced across web, desktop, and mobile channels.`,
      `Got it — "${label}". Share your preferred window below and I will update the recurring trigger.`,
      `Understood — keeping "${label}" as a single run saved in Library without scheduling future alerts.`,
    ];
    setExtraByThread((prev) => ({
      ...prev,
      [activeThread.id]: [
        { role: "user", text: label },
        { role: "agent", text: replies[idx] ?? replies[0] },
      ],
    }));
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setExtraByThread((prev) => ({
      ...prev,
      [activeThread.id]: [
        ...(prev[activeThread.id] ?? []),
        { role: "user", text },
        {
          role: "agent",
          text: `Prepared with ${MODELS[modelIdx]}: linked "${activeThread.docTitle}" and logged your follow-up into workspace memory.`,
        },
      ],
    }));
    setDraft("");
  };

  const filterMatch = (t: ThreadData) =>
    !searchQuery.trim() || t.title.toLowerCase().includes(searchQuery.trim().toLowerCase());

  const pinnedThreads = THREADS.filter((t) => t.group === "pinned" && filterMatch(t));
  const opsThreads = THREADS.filter((t) => t.group === "operations" && filterMatch(t));
  const salesThreads = THREADS.filter((t) => t.group === "sales" && filterMatch(t));

  return (
    <div
      className="w-full text-left rounded-[16px] overflow-hidden border border-[#FAF9F5]/24 bg-[#F1EAE0] dark:bg-[#1B1B19] text-[#141413] dark:text-[#EFECE4] shadow-[0_26px_76px_rgba(20,20,19,0.44)] ring-1 ring-[#E39476]/25"
      aria-label="Interactive perfelyniX's workspace preview"
    >
      {/* Top browser / desktop chrome */}
      {chrome === "browser" ? (
        <div className="select-none bg-[#ECE4D8] dark:bg-[#191917] border-b border-[#141413]/10 dark:border-white/10">
          <div className="flex items-center gap-3 px-3.5 pt-2.5">
            <div className="flex items-center gap-1.5 shrink-0 pb-1.5">
              <span className="size-2.5 rounded-full bg-[#E0524B]" />
              <span className="size-2.5 rounded-full bg-[#D97757]" />
              <span className="size-2.5 rounded-full bg-[#3BB262]" />
            </div>

            <div className="flex items-center gap-2 rounded-t-lg bg-[#FAF9F5] dark:bg-[#232321] border-x border-t border-[#141413]/10 dark:border-white/10 px-3 py-1.5 min-w-[155px] sm:min-w-[195px]">
              <span className="grid size-4 place-items-center text-[#B85635] dark:text-[#E6A084]">
                <FlippedWingMark className="h-3.5" />
              </span>
              <span className="text-[11px] font-semibold tracking-tight truncate">
                perfelyniX&apos;s
              </span>
              <span className="ml-auto text-[10px] opacity-40">×</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setExtraByThread((prev) => ({ ...prev, [activeThread.id]: [] }));
                showNotice("Opened clean session tab");
              }}
              aria-label="New preview tab"
              className="pb-1.5 text-[#141413]/55 dark:text-white/55 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
            >
              <PlusPixelIcon className="size-3" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 bg-[#FAF9F5] dark:bg-[#232321] px-3.5 py-2">
            <div className="hidden sm:flex items-center gap-2.5 text-[#141413]/45 dark:text-white/40 text-xs">
              <span>←</span>
              <span>→</span>
              <span>↻</span>
            </div>
            <div className="flex-1 flex items-center gap-2 rounded-full bg-[#EFE9DF] dark:bg-[#191917] border border-[#141413]/8 dark:border-white/10 px-3 py-1 text-[11px] font-medium text-[#141413]/80 dark:text-[#E8E6DC]/80">
              <GlobePixelIcon className="size-3 text-[#B85635] dark:text-[#E6A084] shrink-0" />
              <span className="truncate">ynlinix.app/perfelynix/{activeThread.id}</span>
            </div>
            {onOpenApp ? (
              <button
                type="button"
                onClick={onOpenApp}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-3 py-1 text-[10.5px] font-semibold tracking-[0.02em] transition-colors cursor-pointer shrink-0"
              >
                <span>Open App</span>
                <ExternalArrowPixelIcon className="size-3 text-[#E39476]" />
              </button>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5 text-[10px] hw-mono text-[#B85635] dark:text-[#E6A084] px-2">
                <SuryaEmblemIcon className="size-3" />
                <span>Synced</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="select-none flex items-center justify-between bg-[#EFE8DC] dark:bg-[#191917] border-b border-[#141413]/10 dark:border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="size-2.5 rounded-full bg-[#E0524B]" />
            <span className="size-2.5 rounded-full bg-[#D97757]" />
            <span className="size-2.5 rounded-full bg-[#3BB262]" />
          </div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#141413]/85 dark:text-[#FAF9F5]/90">
            <FlippedWingMark className="h-3.5 text-[#B85635] dark:text-[#E6A084]" />
            <span>perfelyniX&apos;s Desktop</span>
          </div>
          {onOpenApp ? (
            <button
              type="button"
              onClick={onOpenApp}
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#B85635] dark:text-[#E6A084] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Open Web</span>
              <ExternalArrowPixelIcon className="size-3" />
            </button>
          ) : (
            <span className="text-[10px] hw-mono text-[#B85635] dark:text-[#E6A084] hidden sm:inline">
              Local + Cloud
            </span>
          )}
        </div>
      )}

      {/* Workspace shell */}
      <div className="relative flex min-h-[470px] sm:min-h-[545px] lg:min-h-[600px] bg-white dark:bg-[#1B1B19]">
        {/* Left icon rail */}
        <aside
          aria-label="Workspace tools"
          className="hidden sm:flex w-12 shrink-0 flex-col items-center justify-between border-r border-[#141413]/8 dark:border-white/8 bg-[#F1EAE0] dark:bg-[#191917] py-3"
        >
          <div className="flex flex-col items-center gap-1.5">
            {RAIL_VIEWS.map(({ id, label, icon: Icon }) => {
              const selected = activeRail === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => {
                    setActiveRail(id);
                    if (id !== "chats") showNotice(`${label} connected to ${activeThread.title}`);
                  }}
                  className={`grid size-8 place-items-center rounded-lg transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#B85635] text-[#FAF9F5] dark:bg-[#D97757]"
                      : "text-[#141413]/60 dark:text-white/55 hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084]"
                  }`}
                >
                  <Icon className="size-4" />
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => showNotice("All scheduled routines completed cleanly")}
              className="grid size-8 place-items-center rounded-lg text-[#141413]/55 dark:text-white/50 hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
            >
              <BellPixelIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Workspace settings"
              onClick={() => {
                const next = (modelIdx + 1) % MODELS.length;
                setModelIdx(next);
                showNotice(`Switched default model to ${MODELS[next]}`);
              }}
              className="grid size-8 place-items-center rounded-lg text-[#141413]/55 dark:text-white/50 hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
            >
              <SettingsPixelIcon className="size-4" />
            </button>
          </div>
        </aside>

        {/* Thread & Agent sidebar */}
        <aside
          aria-label="Sessions and agents"
          className="hidden md:flex w-[244px] lg:w-[258px] shrink-0 flex-col border-r border-[#141413]/8 dark:border-white/8 bg-[#F7F2EA] dark:bg-[#141413] p-3.5 gap-3.5"
        >
          <div className="flex items-start justify-between gap-2 pt-0.5">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <FlippedWingMark className="h-5 text-[#B85635] dark:text-[#E6A084]" />
                <span className="font-[family-name:var(--font-heading)] text-[22px] font-medium tracking-[-0.03em] leading-none text-[#141413] dark:text-[#FAF9F5]">
                  perfelyniX&apos;s
                </span>
              </div>
              <p className="mt-1 text-[10px] hw-mono text-[#6E6B63] dark:text-[#B5B2A8]/75">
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
              className="grid size-7 place-items-center rounded-lg bg-[#EBE3D6] dark:bg-white/8 text-[#141413]/70 dark:text-white/75 hover:bg-[#B85635] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <SearchPixelIcon className="size-3.5" />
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter sessions..."
                  className="w-full rounded-lg border border-[#B85635]/25 bg-white dark:bg-[#1A1A18] px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#B85635] dark:focus:border-[#E6A084]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => {
              setExtraByThread((prev) => ({ ...prev, [activeThread.id]: [] }));
              setSelectedChoices((prev) => {
                const copy = { ...prev };
                delete copy[activeThread.id];
                return copy;
              });
              setDraft("Summarize unread priority messages from this morning");
              showNotice("Ready for a new session prompt");
            }}
            className="flex items-center justify-between rounded-lg bg-[#ECE4D8] dark:bg-white/[0.07] hover:bg-[#E4D9C9] dark:hover:bg-white/[0.12] px-3 py-2 text-xs font-semibold text-[#141413] dark:text-[#FAF9F5] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ChatPixelIcon className="size-3.5 text-[#B85635] dark:text-[#E6A084]" />
              <span>New Session</span>
            </span>
            <span className="flex items-center gap-0.5 text-[10px] font-medium opacity-60">
              <kbd className="rounded bg-white/80 dark:bg-black/30 px-1 py-0.5">⌘</kbd>
              <kbd className="rounded bg-white/80 dark:bg-black/30 px-1 py-0.5">N</kbd>
            </span>
          </button>

          {/* Scrollable sidebar tree */}
          <div className="mj-scroll flex-1 overflow-y-auto space-y-3.5 pr-1">
            {/* Pinned */}
            <div>
              <button
                type="button"
                onClick={() => setPinnedOpen((v) => !v)}
                className="flex w-full items-center gap-1 px-1 py-1 text-[11px] font-medium text-[#6E6B63] dark:text-[#B5B2A8]/75 hover:text-[#141413] dark:hover:text-white cursor-pointer"
              >
                <span>Pinned</span>
                <ChevronDownPixelIcon
                  className={`size-3 transition-transform ${pinnedOpen ? "" : "-rotate-90"}`}
                />
              </button>
              {pinnedOpen && (
                <div className="mt-0.5 space-y-0.5">
                  {pinnedThreads.map((item) => {
                    const active = item.id === activeThread.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectThread(item.id)}
                        className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors cursor-pointer ${
                          active
                            ? "bg-[#B85635]/12 dark:bg-[#D97757]/30 font-semibold text-[#B85635] dark:text-[#FAF9F5]"
                            : "font-medium text-[#141413]/85 dark:text-[#E8E6DC]/80 hover:bg-[#EBE3D7] dark:hover:bg-white/[0.06]"
                        }`}
                      >
                        <span
                          className={`size-1.5 rounded-sm rotate-45 shrink-0 ${
                            active ? "bg-[#B85635] dark:bg-[#E6A084]" : "bg-[#141413]/25 dark:bg-white/25"
                          }`}
                        />
                        <span className="truncate">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Agents */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setAgentsOpen((v) => !v)}
                className="flex w-full items-center gap-1 px-1 py-1 text-[11px] font-medium text-[#6E6B63] dark:text-[#B5B2A8]/75 hover:text-[#141413] dark:hover:text-white cursor-pointer"
              >
                <span>Agents</span>
                <ChevronDownPixelIcon
                  className={`size-3 transition-transform ${agentsOpen ? "" : "-rotate-90"}`}
                />
              </button>

              {agentsOpen && (
                <div className="space-y-2.5">
                  {/* Operations royal maroon agent card */}
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setOpsOpen((v) => !v)}
                      className="relative flex w-full items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#7B351E] via-[#B85635] to-[#D97757] px-3 py-2.5 text-left text-[#FAF9F5] shadow-[0_6px_18px_rgba(184,86,53,0.28)] cursor-pointer"
                    >
                      <img
                        src={ART_SWITCHBOARD}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none select-none absolute inset-0 size-full object-cover scale-150 opacity-24 mix-blend-screen grayscale sepia-[.28]"
                      />
                      <span className="relative z-10 grid size-7 place-items-center rounded-full bg-[#2E1C16]/70 border border-[#E39476]/55 text-[#E39476] shrink-0">
                        <SuryaEmblemIcon className="size-3.5" />
                      </span>
                      <div className="relative z-10 min-w-0 flex-1">
                        <div className="text-[12px] font-semibold leading-tight truncate">
                          Operations
                        </div>
                        <div className="text-[10px] text-[#FAF9F5]/75">3 chats</div>
                      </div>
                      <ChevronDownPixelIcon
                        className={`relative z-10 size-3.5 text-[#FAF9F5]/85 transition-transform ${
                          opsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {opsOpen && (
                      <div className="space-y-0.5 pt-0.5">
                        {opsThreads.map((item) => {
                          const active = item.id === activeThread.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectThread(item.id)}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#E9E0D3] dark:bg-white/[0.11] font-semibold text-[#141413] dark:text-[#FAF9F5]"
                                  : "text-[#141413]/78 dark:text-[#E8E6DC]/75 hover:bg-[#EFE8DC] dark:hover:bg-white/[0.05]"
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`size-1.5 rounded-sm rotate-45 shrink-0 ${
                                    active ? "bg-[#D97757] dark:bg-[#E6A084]" : "bg-[#141413]/20 dark:bg-white/20"
                                  }`}
                                />
                                <span className="truncate">{item.title}</span>
                              </span>
                              {item.time && (
                                <span className="text-[10px] opacity-55 shrink-0 tabular-nums">
                                  {item.time}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Sales alabaster carved agent card */}
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setSalesOpen((v) => !v)}
                      className="relative flex w-full items-center gap-2.5 overflow-hidden rounded-xl border border-[#141413]/10 dark:border-white/10 bg-gradient-to-r from-[#ECE4D8] via-[#E5DBCC] to-[#ECE4D8] dark:from-[#222220] dark:via-[#2B2B28] dark:to-[#222220] px-3 py-2.5 text-left cursor-pointer"
                    >
                      <img
                        src={ART_ARCHIVE_ROTUNDA}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none select-none absolute inset-0 size-full object-cover opacity-14 mix-blend-multiply dark:mix-blend-screen grayscale sepia-[.28]"
                      />
                      <span className="relative z-10 grid size-7 place-items-center rounded-full bg-[#B85635] text-[#FAF9F5] shrink-0">
                        <FlippedWingMark className="h-3.5" />
                      </span>
                      <div className="relative z-10 min-w-0 flex-1">
                        <div className="text-[12px] font-semibold leading-tight truncate">Sales</div>
                        <div className="text-[10px] opacity-65">1 chat</div>
                      </div>
                      <ChevronDownPixelIcon
                        className={`relative z-10 size-3.5 opacity-65 transition-transform ${
                          salesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {salesOpen && (
                      <div className="space-y-0.5 pt-0.5">
                        {salesThreads.map((item) => {
                          const active = item.id === activeThread.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectThread(item.id)}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#E9E0D3] dark:bg-white/[0.11] font-semibold text-[#141413] dark:text-[#FAF9F5]"
                                  : "text-[#141413]/78 dark:text-[#E8E6DC]/75 hover:bg-[#EFE8DC] dark:hover:bg-white/[0.05]"
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`size-1.5 rounded-sm rotate-45 shrink-0 ${
                                    active ? "bg-[#D97757] dark:bg-[#E6A084]" : "bg-[#141413]/20 dark:bg-white/20"
                                  }`}
                                />
                                <span className="truncate">{item.title}</span>
                              </span>
                              {item.time && (
                                <span className="text-[10px] opacity-55 shrink-0 tabular-nums">
                                  {item.time}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main interactive chat canvas */}
        <div className="relative flex-1 min-w-0 flex flex-col justify-between overflow-hidden px-4 py-4 sm:px-8 sm:py-6">
          {/* Faint reversed wing architectural watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center text-[#B85635]/[0.035] dark:text-[#E6A084]/[0.045]"
          >
            <FlippedWingMark className="h-[340px]" />
          </div>

          {/* Mobile compact thread switcher strip */}
          <div className="mj-scroll-none relative z-10 flex md:hidden items-center gap-1.5 overflow-x-auto pb-3 mb-2 border-b border-[#141413]/8 dark:border-white/10">
            {THREADS.slice(0, 4).map((t) => {
              const active = t.id === activeThread.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectThread(t.id)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#B85635] text-[#FAF9F5]"
                      : "bg-[#F3EDE3] dark:bg-white/[0.07] text-[#141413]/80 dark:text-white/80"
                  }`}
                >
                  {t.title}
                </button>
              );
            })}
          </div>

          {/* Elevated frosted glass toast card */}
          <div className="pointer-events-none absolute bottom-4 right-4 left-4 sm:left-auto z-30 flex justify-end">
            <AnimatePresence mode="wait">
              {notice && (
                <EditorialToastCard
                  key={notice.id}
                  title={notice.title}
                  description={notice.detail}
                  tone={notice.tone ?? "info"}
                  durationMs={3200}
                  compact
                  onDismiss={() => setNotice(null)}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Conversation body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeThread.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="relative z-10 mx-auto w-full max-w-[540px] space-y-4"
            >
              {/* User message */}
              <div className="flex flex-col items-end gap-1">
                <div className="max-w-[88%] sm:max-w-[78%] rounded-2xl bg-[#F3EDE3] dark:bg-[#242422] border border-[#141413]/6 dark:border-white/8 px-4 py-2.5 text-[12.5px] sm:text-[13.5px] leading-relaxed">
                  {activeThread.prompt}
                </div>
                <span className="text-[10px] text-[#6E6B63] dark:text-[#B5B2A8]/65 pr-1 tabular-nums">
                  {activeThread.timestamp}
                </span>
              </div>

              {/* Expandable tool execution trace */}
              <div>
                <button
                  type="button"
                  aria-expanded={traceExpanded}
                  onClick={() => setTraceExpanded((v) => !v)}
                  className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#B85635]/20 dark:border-[#E39476]/25 bg-[#FAF9F5] dark:bg-[#1D1D1B] hover:border-[#B85635]/40 dark:hover:border-[#E39476]/45 px-3.5 py-2 text-[11.5px] font-medium text-[#6B2F1B] dark:text-[#E6E3DA] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <CheckPixelIcon className="size-3.5 text-[#B85635] dark:text-[#E6A084] shrink-0" />
                    <span className="truncate">{activeThread.traceSummary}</span>
                  </span>
                  <ChevronDownPixelIcon
                    className={`size-3.5 opacity-60 shrink-0 transition-transform ${
                      traceExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {traceExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1.5 rounded-lg border border-[#141413]/10 dark:border-white/10 bg-[#FAF6EF] dark:bg-[#1A1A18] divide-y divide-[#141413]/8 dark:divide-white/8 text-[11px]">
                        {activeThread.traceSteps.map((step) => (
                          <div key={step.source} className="flex items-center justify-between gap-3 px-3.5 py-2">
                            <span className="min-w-0 truncate">
                              <strong className="font-semibold text-[#B85635] dark:text-[#E6A084]">
                                {step.source}:
                              </strong>{" "}
                              <span className="opacity-85">{step.detail}</span>
                            </span>
                            <span className="opacity-55 shrink-0 tabular-nums">{step.duration}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Assistant summary text */}
              <p className="text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#141413] dark:text-[#EFECE4]">
                {activeThread.leadStart}
                <strong className="font-semibold">{activeThread.leadBold1}</strong>
                {activeThread.leadMid}
                <strong className="font-semibold">{activeThread.leadBold2}</strong>
              </p>

              {/* Structured artifact card */}
              <div className="rounded-xl border border-[#141413]/10 dark:border-white/12 bg-white dark:bg-[#1E1E1C] shadow-[0_8px_26px_rgba(20,20,19,0.06)] p-4 sm:p-4.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="grid size-8 place-items-center rounded-lg bg-[#B85635]/10 dark:bg-[#E39476]/15 text-[#B85635] dark:text-[#E6A084] shrink-0">
                      <DocsPixelIcon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold leading-tight truncate">
                        {activeThread.docTitle}
                      </div>
                      <div className="text-[11px] text-[#6E6B63] dark:text-[#B5B2A8]/70 mt-0.5">
                        {activeThread.docMeta}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDocExpanded((v) => !v)}
                    className="text-[12px] font-semibold text-[#B85635] dark:text-[#E6A084] hover:underline underline-offset-4 shrink-0 cursor-pointer"
                  >
                    {docExpanded ? "Close" : "Open"}
                  </button>
                </div>

                <div className="mt-3.5 pl-0 sm:pl-11 divide-y divide-[#141413]/8 dark:divide-white/8 text-[12px] tabular-nums">
                  {activeThread.metrics.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[1.15fr_0.75fr_1.5fr] items-baseline gap-2 py-2 first:pt-1 last:pb-0"
                    >
                      <span className="text-[#5C5952] dark:text-[#CFCBC1]/80 truncate">{row.label}</span>
                      <span className="font-semibold text-[#141413] dark:text-[#FAF9F5]">
                        {row.value}
                      </span>
                      <span className="text-[11px] text-[#6E6B63] dark:text-[#B5B2A8]/70 truncate">
                        {row.note}
                      </span>
                    </div>
                  ))}
                </div>

                <AnimatePresence initial={false}>
                  {docExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 sm:ml-11 rounded-lg bg-[#F8F3EB] dark:bg-[#1F1F1D] border border-[#B85635]/14 dark:border-[#E39476]/20 px-3 py-2.5 text-[11.5px] leading-relaxed text-[#4A261B] dark:text-[#EAE5DB]">
                        {activeThread.docTakeaway}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Follow-up prompt & interactive choices */}
              <div className="space-y-2 pt-0.5">
                <p className="text-[12.5px] sm:text-[13px] text-[#141413] dark:text-[#EFECE4]">
                  {activeThread.followUpQuestion}
                </p>
                <div className="flex flex-col gap-1.5 max-w-[300px]">
                  {activeThread.choices.map((choice, idx) => {
                    const selected = chosenIdx === idx;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => handleChoice(idx, choice)}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-[12px] font-medium transition-all cursor-pointer ${
                          selected
                            ? "bg-[#B85635] text-[#FAF9F5] shadow-sm"
                            : "bg-[#F4EEE4] dark:bg-white/[0.06] text-[#141413]/88 dark:text-[#E8E6DC]/88 hover:bg-[#EAE1D3] dark:hover:bg-white/[0.12]"
                        }`}
                      >
                        <span
                          className={`grid size-4.5 place-items-center rounded text-[10px] font-semibold shrink-0 tabular-nums ${
                            selected
                              ? "bg-[#FAF9F5]/20 text-[#FAF9F5]"
                              : "bg-[#E2D8C8] dark:bg-white/12 text-[#6B2F1B] dark:text-[#FAF9F5]"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="truncate">{choice}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Appended live preview replies */}
              {extras.length > 0 && (
                <div className="space-y-2 pt-1">
                  {extras.map((msg, i) => (
                    <motion.div
                      key={`${i}-${msg.text}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`text-[12px] leading-relaxed ${
                        msg.role === "user"
                          ? "ml-auto max-w-[82%] rounded-xl bg-[#B85635] text-[#FAF9F5] px-3 py-1.5"
                          : "rounded-xl bg-[#F8F3EB] dark:bg-[#1F1F1D] border border-[#B85635]/18 dark:border-[#E39476]/22 px-3 py-2 text-[#141413] dark:text-[#EFECE4]"
                      }`}
                    >
                      {msg.text}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom interactive composer with maroon-to-gold hairline sweep */}
          <form
            onSubmit={handleSend}
            className="relative z-10 mx-auto mt-5 w-full max-w-[540px] rounded-2xl border border-[#141413]/12 dark:border-white/14 bg-[#FBF9F5] dark:bg-[#1B1B19] shadow-[0_10px_28px_rgba(20,20,19,0.06)] overflow-hidden"
          >
            <div className="px-4 pt-3 pb-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E6B63] dark:text-[#B5B2A8]/75">
                <ChatPixelIcon className="size-3.5 opacity-70" />
                <button
                  type="button"
                  onClick={() => setModelIdx((i) => (i + 1) % MODELS.length)}
                  title="Switch AI model"
                  className="inline-flex items-center gap-1 font-medium text-[#141413]/80 dark:text-[#FAF9F5]/85 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
                >
                  <span>{MODELS[modelIdx]}</span>
                  <ChevronDownPixelIcon className="size-3 rotate-180 opacity-65" />
                </button>
              </div>

              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={activeThread.placeholder}
                aria-label="Send a sample message to perfelyniX's"
                className="w-full bg-transparent text-[13px] font-medium text-[#141413] dark:text-[#FAF9F5] placeholder:text-[#141413]/72 dark:placeholder:text-[#E8E6DC]/65 focus:outline-none"
              />
              <p className="text-[11px] text-[#6E6B63]/80 dark:text-[#B5B2A8]/55">
                Add context, memory notes, or schedule a recurring run
              </p>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2 text-[#141413]/65 dark:text-white/65">
                  <button
                    type="button"
                    aria-label="Insert quick prompt"
                    onClick={() => setDraft(`Draft a concise Slack summary of ${activeThread.docTitle}`)}
                    className="grid size-7 place-items-center rounded-md hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
                  >
                    <PlusPixelIcon className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Voice input preview"
                    onClick={() => showNotice("Voice dictation ready on Web & Desktop")}
                    className="grid size-7 place-items-center rounded-md hover:bg-[#B85635]/10 hover:text-[#B85635] dark:hover:text-[#E6A084] transition-colors cursor-pointer"
                  >
                    <MicPixelIcon className="size-3.5" />
                  </button>
                </div>

                <button
                  type="submit"
                  className={`rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-all cursor-pointer ${
                    draft.trim()
                      ? "bg-[#B85635] text-[#FAF9F5] hover:bg-[#D97757]"
                      : "text-[#B85635] dark:text-[#E6A084] hover:bg-[#B85635]/10"
                  }`}
                >
                  Send
                </button>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="h-[2.5px] w-full bg-gradient-to-r from-[#7B351E] via-[#D97757] to-[#E39476]"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
