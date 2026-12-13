export interface ToolCapabilityRow {
  tool: string;
  scope: string;
  mode: string;
}

export const TOOL_CAPABILITY_GROUPS: Array<{ provider: string; rows: ToolCapabilityRow[] }> = [
  {
    provider: "BROWSER-USE",
    rows: [
      { tool: "Headless browser session", scope: "Interactive navigation", mode: "Isolated" },
      { tool: "Stealth session relay", scope: "Authenticated pages", mode: "Encrypted" },
      { tool: "Snapshot & DOM extraction", scope: "Live visual verification", mode: "On demand" },
    ],
  },
  {
    provider: "EXA",
    rows: [
      { tool: "Neural web search", scope: "Semantic retrieval", mode: "Instant" },
      { tool: "Deep research crawl", scope: "Multi-source synthesis", mode: "Parallel" },
      { tool: "Clean page content fetch", scope: "Structured markdown", mode: "Cached" },
    ],
  },
  {
    provider: "FIRECRAWL",
    rows: [
      { tool: "Markdown scrape", scope: "Full-page capture", mode: "Clean text" },
      { tool: "Structured schema extract", scope: "Typed JSON extraction", mode: "Validated" },
    ],
  },
  {
    provider: "MODAL",
    rows: [
      { tool: "Ephemeral CPU sandbox", scope: "Script execution", mode: "Scale-to-zero" },
      { tool: "Warm snapshot storage", scope: "Persistent Lontar state", mode: "Synced" },
    ],
  },
  {
    provider: "AUDIO-SPEECH",
    rows: [
      { tool: "Voice transcription", scope: "Streaming recognition", mode: "Low latency" },
      { tool: "Neural speech synthesis", scope: "Natural narration", mode: "Adaptive" },
    ],
  },
  {
    provider: "PERPLEXITY",
    rows: [
      { tool: "Grounded instant answer", scope: "Verified citations", mode: "Real-time" },
      { tool: "Multi-step citation brief", scope: "Deep verification", mode: "Source-linked" },
    ],
  },
];

export interface PortalModelEntry {
  id: string;
  provider: string;
  label: string;
  noTraining: boolean;
  zeroDataRetention: boolean;
  contextWindow: string;
}

export const MODEL_CATALOG: PortalModelEntry[] = [
  { id: "google-gemini-4-hydrogen", provider: "GOOGLE", label: "Google: Gemini Hydrogen Latest", noTraining: true, zeroDataRetention: true, contextWindow: "1M" },
  { id: "google-gemini-flash", provider: "GOOGLE", label: "Google: Gemini Flash Lite Latest", noTraining: true, zeroDataRetention: true, contextWindow: "1M" },
  { id: "google-gemini-pro", provider: "GOOGLE", label: "Google: Gemini Pro Latest", noTraining: true, zeroDataRetention: true, contextWindow: "2M" },
  { id: "google-gemma-3-27b", provider: "GOOGLE", label: "Google: Gemma 3 27B", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },
  { id: "google-gemma-4-31b", provider: "GOOGLE", label: "Google: Gemma 4 31B (TEE)", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },

  { id: "openai-gpt-54-mini", provider: "OPENAI", label: "OpenAI: GPT-5.4 Mini", noTraining: true, zeroDataRetention: true, contextWindow: "400K" },
  { id: "openai-gpt-54", provider: "OPENAI", label: "OpenAI: GPT-5.4", noTraining: true, zeroDataRetention: false, contextWindow: "400K" },
  { id: "openai-o4-mini", provider: "OPENAI", label: "OpenAI: o4-mini", noTraining: true, zeroDataRetention: true, contextWindow: "200K" },

  { id: "xai-grok-47", provider: "XAI", label: "xAI: Grok 4.7", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },
  { id: "xai-grok-46", provider: "XAI", label: "xAI: Grok 4.6 Mini", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },

  { id: "deepseek-v4-pro", provider: "DEEPSEEK", label: "DeepSeek: DeepSeek V4 Pro", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },
  { id: "deepseek-v41-flash", provider: "DEEPSEEK", label: "DeepSeek: DeepSeek V4.1 Flash", noTraining: false, zeroDataRetention: false, contextWindow: "128K" },
  { id: "deepseek-r2", provider: "DEEPSEEK", label: "DeepSeek: DeepSeek R2 (TEE)", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },

  { id: "qwen-38-flash", provider: "QWEN", label: "Qwen: Qwen3.8 Flash", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },
  { id: "qwen-3-coder", provider: "QWEN", label: "Qwen: Qwen3 Coder 480B", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },

  { id: "cohere-command-a", provider: "COHERE", label: "Cohere: Command A Reasoning", noTraining: true, zeroDataRetention: false, contextWindow: "256K" },
  { id: "cohere-rerank-4", provider: "COHERE", label: "Cohere: Rerank 4 Multilingual", noTraining: true, zeroDataRetention: true, contextWindow: "64K" },

  { id: "zai-glm-53", provider: "Z.AI", label: "Z.ai: GLM 5.3", noTraining: true, zeroDataRetention: true, contextWindow: "200K" },
  { id: "zai-glm-53-flash", provider: "Z.AI", label: "Z.ai: GLM 5.3 Flash", noTraining: true, zeroDataRetention: true, contextWindow: "200K" },
  { id: "zai-glm-52", provider: "Z.AI", label: "Z.ai: GLM 5.2 (TEE)", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },

  { id: "amazon-ergo", provider: "AMAZON", label: "Amazon: Ergo", noTraining: true, zeroDataRetention: true, contextWindow: "300K" },
  { id: "amazon-ergo-tee", provider: "AMAZON", label: "Amazon: Ergo (TEE)", noTraining: true, zeroDataRetention: true, contextWindow: "300K" },
  { id: "amazon-nova-2-lite", provider: "AMAZON", label: "Amazon: Nova 2 Lite", noTraining: true, zeroDataRetention: false, contextWindow: "300K" },
  { id: "amazon-nova-micro", provider: "AMAZON", label: "Amazon: Nova Micro 1.0", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },

  { id: "moonshot-kimi-k3", provider: "MOONSHOT AI", label: "MoonshotAI: Kimi K3", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },
  { id: "moonshot-kimi-k2-lite", provider: "MOONSHOT AI", label: "MoonshotAI: Kimi K2 Lite", noTraining: true, zeroDataRetention: false, contextWindow: "128K" },

  { id: "minimax-m3", provider: "MINIMAX", label: "MiniMax: MiniMax M3", noTraining: true, zeroDataRetention: true, contextWindow: "256K" },
  { id: "stepfun-step-3", provider: "STEPFUN", label: "StepFun: Step 3 Vision", noTraining: false, zeroDataRetention: false, contextWindow: "128K" },
  { id: "inclusion-ling-38", provider: "INCLUSION AI", label: "InclusionAI: Ling 3.8 Flash", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },
  { id: "upstage-solar-pro-4", provider: "UPSTAGE", label: "Upstage: Solar Pro 4", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },
  { id: "xiaomi-mimo-pro", provider: "XIAOMI", label: "Xiaomi: MiMo-V2.6-Pro", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },
  { id: "xiaomi-mimo-flash", provider: "XIAOMI", label: "Xiaomi: MiMo-V2.6-Flash", noTraining: false, zeroDataRetention: false, contextWindow: "128K" },
  { id: "nvidia-nemotron-3", provider: "NVIDIA", label: "NVIDIA: Nemotron 3 Super", noTraining: true, zeroDataRetention: true, contextWindow: "128K" },
  { id: "meta-llama-4-maverick", provider: "META", label: "Meta: Llama 4 Maverick", noTraining: true, zeroDataRetention: false, contextWindow: "1M" },
  { id: "anthropic-sonnet", provider: "ANTHROPIC", label: "Anthropic: Claude Sonnet 4.6", noTraining: true, zeroDataRetention: false, contextWindow: "1M" },
  { id: "anthropic-opus", provider: "ANTHROPIC", label: "Anthropic: Claude Opus 4.6", noTraining: true, zeroDataRetention: false, contextWindow: "1M" },
];

export const MODEL_PROVIDERS = Array.from(new Set(MODEL_CATALOG.map((m) => m.provider)));

export const MCP_CONNECTORS = [
  { id: "github-mcp", name: "GitHub Repositories", category: "Engineering", summary: "Read diffs, inspect issues, and draft pull request briefs inside Cloud agents." },
  { id: "linear-mcp", name: "Linear Issues", category: "Engineering", summary: "Triage sprint cycles, link blockers, and post scheduled status recaps." },
  { id: "notion-mcp", name: "Notion Workspace", category: "Knowledge", summary: "Search docs and sync curated Lontar skills into shared team wikis." },
  { id: "calendar-mcp", name: "Google Calendar", category: "Productivity", summary: "Prepare morning meeting dossiers and check open slots automatically." },
  { id: "gmail-mcp", name: "Gmail Threads", category: "Productivity", summary: "Summarize priority inboxes and prepare draft replies for approval." },
  { id: "ops-mcp", name: "Operations Telemetry", category: "Operations", summary: "Read-only service health, uptime, and release snapshots for weekly updates." },
  { id: "postgres-mcp", name: "Postgres Read-Only", category: "Data", summary: "Run parameterized analytical queries against staging or warehouse replicas." },
  { id: "browser-mcp", name: "Browser Sandbox", category: "Automation", summary: "Navigate authenticated pages, capture screenshots, and verify live deploys." },
] as const;

export interface PortalApiKeyRecord {
  id: string;
  name: string;
  maskedPrefix: string;
  createdAtMs: number;
  requests: number;
  status: "active" | "revoked";
}

export interface PortalReferralLink {
  slug: string;
  isDefault: boolean;
  createdAtMs: number;
}

export interface PortalLocalState {
  noTraining: boolean;
  zeroDataRetention: boolean;
  apiKeys: PortalApiKeyRecord[];
  referralLinks: PortalReferralLink[];
  enabledConnectors: string[];
  cloudTierSize: "1GB" | "4GB" | "8GB";
}

function defaultSlugFromEmail(email: string, displayName: string): string {
  const raw = (email.split("@")[0] || displayName || "member")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
  return raw.length >= 3 ? raw : "ynlinix-member";
}

export function createDefaultPortalState(email: string, displayName: string): PortalLocalState {
  return {
    noTraining: false,
    zeroDataRetention: false,
    apiKeys: [],
    referralLinks: [
      {
        slug: defaultSlugFromEmail(email, displayName),
        isDefault: true,
        createdAtMs: Date.now(),
      },
    ],
    enabledConnectors: ["browser-mcp", "github-mcp"],
    cloudTierSize: "4GB",
  };
}

const STORAGE_PREFIX = "ynlinix_portal_state_v2_";

export function loadPortalLocalState(uid: string, email: string, displayName: string): PortalLocalState {
  const fallback = createDefaultPortalState(email, displayName);
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${uid}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PortalLocalState>;
    return {
      ...fallback,
      noTraining: Boolean(parsed.noTraining),
      zeroDataRetention: Boolean(parsed.zeroDataRetention),
      cloudTierSize: parsed.cloudTierSize === "1GB" || parsed.cloudTierSize === "8GB" ? parsed.cloudTierSize : "4GB",
      apiKeys: Array.isArray(parsed.apiKeys) ? parsed.apiKeys : [],
      referralLinks:
        Array.isArray(parsed.referralLinks) && parsed.referralLinks.length > 0
          ? parsed.referralLinks
          : fallback.referralLinks,
      enabledConnectors: Array.isArray(parsed.enabledConnectors)
        ? parsed.enabledConnectors
        : fallback.enabledConnectors,
    };
  } catch {
    return fallback;
  }
}

export function savePortalLocalState(uid: string, state: PortalLocalState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${uid}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function generateSandboxKeyToken(): { fullToken: string; maskedPrefix: string } {
  const bytes = new Uint8Array(24);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let secret = "";
  for (let i = 0; i < bytes.length; i += 1) {
    secret += alphabet[bytes[i] % alphabet.length];
  }
  const fullToken = `ynx_live_${secret}`;
  const maskedPrefix = `ynx_live_${secret.slice(0, 6)}••••${secret.slice(-4)}`;
  return { fullToken, maskedPrefix };
}
