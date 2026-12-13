import {
  ART_ARCHIVE_ROTUNDA,
  ART_ASTROLABE,
  ART_CONSERVATORY,
  ART_ORBITAL_VAULT,
  ART_SWITCHBOARD,
  MAJAPAHIT_PORTAL_SURYA,
} from "./majapahit-assets";

export interface FeatureItem {
  index: string;
  label: string;
  icon: "connect" | "memory" | "schedule" | "delegate" | "search" | "sandbox" | "deploy" | "cloud";
  title: string;
  description: string;
  image: string;
  imageModifier: string;
  artClass: string;
}

export const HOME_FEATURES: FeatureItem[] = [
  {
    index: "01",
    label: "Connect",
    icon: "connect",
    title: "Lives Everywhere",
    description:
      "Telegram, Discord, Slack, WhatsApp, Signal, Email, CLI — and a growing list of platforms. One agent, one memory, every surface.",
    image: ART_CONSERVATORY,
    imageModifier: "object-[50%_38%]",
    artClass: "landing-feature-art--connect",
  },
  {
    index: "02",
    label: "Remember",
    icon: "memory",
    title: "Persistent Memory",
    description:
      "It learns your projects, auto-generates skills, and never forgets how it solved a problem.",
    image: ART_ARCHIVE_ROTUNDA,
    imageModifier: "object-[50%_46%]",
    artClass: "landing-feature-art--memory",
  },
  {
    index: "03",
    label: "Schedule",
    icon: "schedule",
    title: "Focused Automation",
    description:
      "Natural-language scheduling for reports, backups, and briefings — running unattended through the gateway, focused every time.",
    image: ART_ASTROLABE,
    imageModifier: "object-center scale-[1.06]",
    artClass: "landing-feature-art--automation",
  },
  {
    index: "04",
    label: "Delegate",
    icon: "delegate",
    title: "Tasks Multiplied",
    description:
      "Isolated subagents with their own conversations, terminals, and Python RPC scripts for zero-context-cost pipelines.",
    image: ART_SWITCHBOARD,
    imageModifier: "object-[50%_42%]",
    artClass: "landing-feature-art--delegate",
  },
  {
    index: "05",
    label: "Search",
    icon: "search",
    title: "Browse the Web",
    description:
      "Web search, browser automation, vision, image generation, text-to-speech, and multi-model reasoning.",
    image: MAJAPAHIT_PORTAL_SURYA,
    imageModifier: "object-center scale-[1.12]",
    artClass: "landing-feature-art--search",
  },
  {
    index: "06",
    label: "Experiment",
    icon: "sandbox",
    title: "Isolated Sandboxing",
    description:
      "Five backends — local, Docker, SSH, Singularity, Modal — with container hardening and namespace isolation.",
    image: ART_ORBITAL_VAULT,
    imageModifier: "object-[50%_48%] scale-[1.06]",
    artClass: "landing-feature-art--sandbox",
  },
];

export const HOME_FAQS = [
  {
    question: "How is perfelyniX's structured and licensed?",
    answer:
      "perfelyniX's is free and open source under the MIT license. Run it locally on your own computer, self-host on your own servers, or deploy dedicated cloud workspaces inside ynlinix's Portal with full control over API keys and model routing policies.",
  },
  {
    question: "How do I get started?",
    answer:
      "Choose Launch perfelyniX's. Sign in, and your workspace is ready in seconds — synced across web, desktop, and mobile. Prefer to run it yourself? Download perfelyniX's Desktop or use the terminal install command above.",
  },
  {
    question: "How do I chat with my agent?",
    answer:
      "Open your agent in the browser, use perfelyniX's Desktop or the terminal, or connect a messaging platform such as Telegram, Discord, Slack, WhatsApp, Signal, or email. The documentation walks you through each integration.",
  },
  {
    question: "Does my agent keep its data between sessions?",
    answer:
      "Yes. perfelyniX's stores conversations, Lontar memories, and procedural skills so you can return to your work in a later session across any connected device.",
  },
  {
    question: "What happens when I pause my cloud agent?",
    answer:
      "Pausing an agent doesn't delete its saved conversations, memories, or skills. Resume it at any time to continue right where you left off. Scheduled routines stay preserved while paused.",
  },
];

export const BUSINESS_FEATURES: FeatureItem[] = [
  {
    index: "01",
    label: "Automate",
    icon: "deploy",
    title: "Gain Collective Wisdom",
    description:
      "The best skills anyone on your team discovers are automatically shared across your whole organization.",
    image: ART_ARCHIVE_ROTUNDA,
    imageModifier: "object-[50%_45%]",
    artClass: "landing-feature-art--connect",
  },
  {
    index: "02",
    label: "Optimize",
    icon: "search",
    title: "Unified Model Intelligence",
    description:
      "One clean harness across every AI model, with full visibility into throughput, reliability, and policy guardrails.",
    image: ART_SWITCHBOARD,
    imageModifier: "object-center scale-[1.06]",
    artClass: "landing-feature-art--memory",
  },
  {
    index: "03",
    label: "Scale",
    icon: "delegate",
    title: "Own Your Frontier",
    description:
      "Every skill, memory, and workflow your team builds compounds into durable proprietary capability.",
    image: ART_CONSERVATORY,
    imageModifier: "object-[50%_40%]",
    artClass: "landing-feature-art--delegate",
  },
];

export const BUSINESS_FAQS = [
  {
    question: "What is perfelyniX's Business?",
    answer:
      "A shared perfelyniX's deployment for your whole team: hosted agents for every member, central policy controls, and Lontar skills that compound across the organization automatically.",
  },
  {
    question: "How does team orchestration work?",
    answer:
      "Members share curated procedural skills and approved model policies in one tenant while keeping private execution threads isolated per project.",
  },
  {
    question: "How do we manage members and access?",
    answer:
      "Invite collaborators from the workspace directory. Owners and admins manage roles, provider policies, and API keys; members sign in and start immediately.",
  },
  {
    question: "What's the difference between Business and Enterprise?",
    answer:
      "Business is self-serve on perfelyniX's infrastructure. Enterprise adds dedicated compute capacity, dedicated support with SLAs, SSO, and white-glove onboarding, with on-prem and private cloud options for organizations of more than 500 people.",
  },
  {
    question: "Which AI models can we use?",
    answer:
      "Every model on the perfelyniX's inference gateway, plus your own provider keys and self-hosted open-weights endpoints.",
  },
  {
    question: "How are skills shared across the team?",
    answer:
      "Skills any member builds can be published to the shared team library and become available to everyone's agent immediately.",
  },
  {
    question: "Where does our data live?",
    answer:
      "In an isolated tenant per team on perfelyniX's infrastructure. Organizations of more than 500 people can run dedicated on-prem or private cloud deployments.",
  },
  {
    question: "What integrations does perfelyniX's work with?",
    answer:
      "Discord, Telegram, Slack, and WhatsApp through the Team Gateway, plus the terminal, desktop apps, and the cloud.",
  },
];

export const CLOUD_FEATURES: FeatureItem[] = [
  {
    index: "01",
    label: "Deploy",
    icon: "deploy",
    title: "One-click deploy",
    description:
      "Pick a name, region and model. Your agent is online in seconds. No servers, no DevOps, no YAML.",
    image: ART_ORBITAL_VAULT,
    imageModifier: "object-[50%_42%]",
    artClass: "landing-feature-art--connect",
  },
  {
    index: "02",
    label: "Always on",
    icon: "cloud",
    title: "Runs while you sleep",
    description:
      "Your agent lives in the cloud 24/7 in a dedicated container, waking instantly whenever channels or routines trigger.",
    image: ART_ASTROLABE,
    imageModifier: "object-[50%_46%]",
    artClass: "landing-feature-art--memory",
  },
  {
    index: "03",
    label: "Schedule",
    icon: "schedule",
    title: "Focused automation",
    description:
      "Natural-language scheduling for reports, backups, and briefings, running unattended through the gateway.",
    image: ART_SWITCHBOARD,
    imageModifier: "object-[50%_50%] scale-[1.06]",
    artClass: "landing-feature-art--automation",
  },
  {
    index: "04",
    label: "Connect",
    icon: "connect",
    title: "Every channel",
    description:
      "Telegram, Discord, Slack, Email, CLI. One cloud agent, one memory, every surface you already use.",
    image: ART_CONSERVATORY,
    imageModifier: "object-[50%_48%]",
    artClass: "landing-feature-art--delegate",
  },
  {
    index: "05",
    label: "Remember",
    icon: "memory",
    title: "Persistent memory",
    description:
      "Memory lives with the agent, not the device. It never forgets how it solved a problem, wherever you log in.",
    image: ART_ARCHIVE_ROTUNDA,
    imageModifier: "object-[50%_44%]",
    artClass: "landing-feature-art--search",
  },
  {
    index: "06",
    label: "Scale",
    icon: "sandbox",
    title: "Isolated sandboxes",
    description:
      "Every agent gets its own hardened container. Spin up parallel subagents without burning your context.",
    image: MAJAPAHIT_PORTAL_SURYA,
    imageModifier: "object-[50%_52%]",
    artClass: "landing-feature-art--sandbox",
  },
];

export interface CloudRegion {
  city: string;
  zone: string;
  country: string;
}

export const CLOUD_LOCATIONS: CloudRegion[] = [
  { city: "Amsterdam", zone: "eu-west", country: "Netherlands" },
  { city: "Stockholm", zone: "eu-north", country: "Sweden" },
  { city: "Mumbai", zone: "ap-south", country: "India" },
  { city: "Paris", zone: "eu-west", country: "France" },
  { city: "Dallas", zone: "us-central", country: "United States" },
  { city: "Frankfurt", zone: "eu-central", country: "Germany" },
  { city: "Los Angeles", zone: "us-west", country: "United States" },
  { city: "London", zone: "eu-west", country: "United Kingdom" },
  { city: "Tokyo", zone: "ap-northeast", country: "Japan" },
  { city: "Chicago", zone: "us-central", country: "United States" },
  { city: "Singapore", zone: "ap-southeast", country: "Singapore" },
  { city: "San Jose", zone: "us-west", country: "United States" },
  { city: "Sydney", zone: "ap-southeast", country: "Australia" },
  { city: "Toronto", zone: "ca-central", country: "Canada" },
];

export const CLOUD_FAQS = [
  {
    question: "What is perfelyniX's Cloud?",
    answer:
      "perfelyniX's Cloud runs your own hosted agent on a dedicated cloud instance that stays always on, with its own workspace, persistent Lontar memory, and live telemetry dashboard.",
  },
  {
    question: "How do running and paused container states work?",
    answer:
      "Your container stays active in your chosen edge region while running scheduled jobs and replying across chat apps. Pausing halts active compute while keeping all files, skills, and conversation state intact.",
  },
  {
    question: "Where are the servers located?",
    answer:
      "We pick the location closest to you that has availability: Amsterdam, Stockholm, Mumbai, Paris, Dallas, Frankfurt, Los Angeles, London, Tokyo, Chicago, Singapore, San Jose, Sydney, and Toronto.",
  },
  {
    question: "Does my agent keep its data between sessions?",
    answer:
      "Yes. Your agent has its own dedicated, persistent workspace, so its files, memory, and configuration stay with it and build up over time, whether it is running or paused.",
  },
  {
    question: "What happens when I stop my agent?",
    answer:
      "Stopping pauses the container without touching your stored artifacts, memories, or routines. Start it again whenever you want to resume live automation.",
  },
];

export interface CompareRow {
  product: string;
  openSource: string;
  isOpenSource: boolean;
  runsOn: string;
  isSelfHostable: boolean;
  models: string;
  chatApps: string;
  hasWideChat: boolean;
  learns: string;
  availability: string;
  highlight?: boolean;
}

export const COMPARE_MATRIX: CompareRow[] = [
  {
    product: "perfelyniX's",
    openSource: "Yes (MIT)",
    isOpenSource: true,
    runsOn: "Your hardware or perfelyniX's Cloud",
    isSelfHostable: true,
    models: "Hundreds, plus local models",
    chatApps: "More than 20 platforms",
    hasWideChat: true,
    learns: "Remembers, writes own skills",
    availability: "Open source & Portal ready",
    highlight: true,
  },
  {
    product: "OpenClaw",
    openSource: "Yes (MIT)",
    isOpenSource: true,
    runsOn: "Your computer, server or VPS",
    isSelfHostable: true,
    models: "Many providers, local models",
    chatApps: "WhatsApp, Teams and 20+ more",
    hasWideChat: true,
    learns: "Yes, learned skills",
    availability: "Self-hosted CLI",
  },
  {
    product: "ChatGPT dots",
    openSource: "No source code documented",
    isOpenSource: false,
    runsOn: "OpenAI's cloud",
    isSelfHostable: false,
    models: "GPT family, fixed routing",
    chatApps: "ChatGPT, Slack, Teams (limited)",
    hasWideChat: false,
    learns: "Individual memories not viewable",
    availability: "Cloud workspace account",
  },
  {
    product: "Muse",
    openSource: "No",
    isOpenSource: false,
    runsOn: "Meta's cloud",
    isSelfHostable: false,
    models: "Meta's Muse models",
    chatApps: "Own apps, web, WhatsApp",
    hasWideChat: false,
    learns: "Editable memory file",
    availability: "Hosted consumer app",
  },
  {
    product: "Claude Duet",
    openSource: "No, proprietary",
    isOpenSource: false,
    runsOn: "Anthropic's cloud",
    isSelfHostable: false,
    models: "Single vendor family",
    chatApps: "Its own app, plus the web",
    hasWideChat: false,
    learns: "Account memory, opt-out controls",
    availability: "Cloud workspace account",
  },
  {
    product: "Instinct",
    openSource: "No, proprietary",
    isOpenSource: false,
    runsOn: "Instinct's own cloud",
    isSelfHostable: false,
    models: "No picker in its docs",
    chatApps: "iMessage, WhatsApp, SMS",
    hasWideChat: false,
    learns: "Fixed behaviour",
    availability: "Invite-only beta",
  },
  {
    product: "Grok Bot",
    openSource: "No, proprietary",
    isOpenSource: false,
    runsOn: "Vendor cloud, no self-hosting",
    isSelfHostable: false,
    models: "Picked per request, no picker",
    chatApps: "No Telegram, Discord or Signal",
    hasWideChat: false,
    learns: "Memory, taught skills",
    availability: "Platform account required",
  },
  {
    product: "Claude Cowork",
    openSource: "No, proprietary",
    isOpenSource: false,
    runsOn: "Anthropic's cloud by default",
    isSelfHostable: false,
    models: "Claude models only",
    chatApps: "Native apps only",
    hasWideChat: false,
    learns: "Memory and skills",
    availability: "Desktop & web app",
  },
  {
    product: "Manus",
    openSource: "No",
    isOpenSource: false,
    runsOn: "Cloud sandbox by default",
    isSelfHostable: false,
    models: "Vendor routing only",
    chatApps: "Telegram, LINE, Slack, email",
    hasWideChat: false,
    learns: "Skills saved when you ask",
    availability: "Cloud queue access",
  },
  {
    product: "Viktor",
    openSource: "No, proprietary",
    isOpenSource: false,
    runsOn: "Viktor's cloud",
    isSelfHostable: false,
    models: "Multi-provider or custom key",
    chatApps: "Slack, Teams, Discord, email",
    hasWideChat: false,
    learns: "Shared workspace memory",
    availability: "Team cloud onboarding",
  },
  {
    product: "Claude Code",
    openSource: "No, proprietary",
    isOpenSource: false,
    runsOn: "Local or Anthropic cloud",
    isSelfHostable: true,
    models: "Single vendor supported",
    chatApps: "Preview channels, Slack",
    hasWideChat: false,
    learns: "Auto memory notes",
    availability: "CLI or API endpoint",
  },
  {
    product: "Codex",
    openSource: "CLI and SDK, Apache-2.0",
    isOpenSource: true,
    runsOn: "Local or OpenAI cloud",
    isSelfHostable: true,
    models: "OpenAI, Bedrock, Vertex, local",
    chatApps: "Slack or Teams, admin setup",
    hasWideChat: false,
    learns: "Opt-in local memories",
    availability: "CLI + Cloud workspace",
  },
  {
    product: "OpenCode",
    openSource: "Yes (MIT)",
    isOpenSource: true,
    runsOn: "Your computer or server",
    isSelfHostable: true,
    models: "Multiple providers, local",
    chatApps: "Slack agent in early access",
    hasWideChat: false,
    learns: "AGENTS.md files you add",
    availability: "Self-hosted open source",
  },
];

export const COMPARE_FAQS = [
  {
    question: "Is perfelyniX's open source?",
    answer:
      "Yes. perfelyniX's is free and open source under the MIT license, and supports local models alongside connected cloud gateways through ynlinix's Portal.",
  },
  {
    question: "How is perfelyniX's different from OpenClaw?",
    answer:
      "Both are open, MIT-licensed agents you can host yourself. perfelyniX's also integrates directly with ynlinix's Portal and Cloud edge instances, where your bots run 24/7 with unified privacy policies and tool connectors.",
  },
  {
    question: "How do I switch to perfelyniX's from another agent?",
    answer:
      "Run perfelyniX migrate. It finds an existing OpenClaw, Claude Code, Codex CLI, Cursor, Grok Bot or OpenBot setup on your computer and offers to import it cleanly after previewing changes.",
  },
  {
    question: "Can perfelyniX's run in the cloud?",
    answer:
      "Yes. Pick a name and a model in ynlinix's Portal, and perfelyniX's Cloud runs your agent 24/7 in its own container, so it handles scheduled jobs and answers on any channel while your laptop is closed.",
  },
  {
    question: "Can perfelyniX's run a team of agents?",
    answer:
      "Yes. Bot Mode, on by default in perfelyniX's Desktop, gives you named bots, each with its own role, model, memory and skills. Bots run routines, message each other and share Group Chats.",
  },
  {
    question: "Which messaging apps does perfelyniX's work with?",
    answer:
      "perfelyniX's works on more than 20 messaging platforms, including Telegram, Discord, Slack, WhatsApp, Signal, Microsoft Teams, Matrix, LINE, SMS, email and iMessage.",
  },
];
