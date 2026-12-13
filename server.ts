import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { GoogleGenAI } from "@google/genai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

const ALLOWED_MODELS = new Set(["gemini-4-hydrogen", "gemini-3.5-flash-lite"]);
const DEFAULT_MODEL = "gemini-4-hydrogen";

function pickModel(requested: unknown): string {
  if (typeof requested === "string" && ALLOWED_MODELS.has(requested)) {
    return requested;
  }
  return DEFAULT_MODEL;
}

function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function clampString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

interface MemoryContext {
  kind: "memory" | "skill";
  title: string;
  content: string;
}

function extractApiError(err: unknown): { status: number; message: string } {
  if (err && typeof err === "object") {
    const record = err as { status?: unknown; code?: unknown; message?: unknown };
    const rawStatus = typeof record.status === "number" ? record.status : typeof record.code === "number" ? record.code : 500;
    const status = rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500;
    const msg = typeof record.message === "string" && record.message.trim()
      ? record.message.trim().slice(0, 280)
      : "The AI service returned an unexpected error.";
    return { status, message: msg };
  }
  return { status: 500, message: "The AI service returned an unexpected error." };
}

async function generateWithRetry(
  ai: GoogleGenAI,
  params: {
    model: string;
    contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }>;
    systemInstruction: string;
  },
): Promise<string> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: params.model,
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
        },
      });
      const text = (response.text ?? "").trim();
      if (!text) {
        throw Object.assign(new Error("Model returned an empty response."), { status: 502 });
      }
      return text;
    } catch (err) {
      lastErr = err;
      const status =
        err && typeof err === "object" && "status" in err
          ? Number((err as { status?: unknown }).status)
          : 0;
      if (status !== 503 && status !== 429) {
        throw err;
      }
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 850));
      }
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "256kb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      ok: true,
      brand: "ynlinix's",
      product: "perfelyniX's",
      models: Array.from(ALLOWED_MODELS),
    });
  });

  app.post("/api/agent/chat", async (req: Request, res: Response) => {
    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: "AI service is not configured on the server yet (missing GEMINI_API_KEY).",
      });
      return;
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    const message = clampString(body.message, 8000);
    if (!message) {
      res.status(400).json({ error: "Message text is required." });
      return;
    }

    const model = pickModel(body.model);
    const agentName = clampString(body.agentName, 60) || "Operations";
    const agentRole = clampString(body.agentRole, 80) || "Autonomous Operations Specialist";
    const agentPrompt =
      clampString(body.systemPrompt, 2000) ||
      "Help the user plan, synthesize briefs, automate routines, and solve technical or business tasks clearly.";
    const userDisplayName = clampString(body.userDisplayName, 80);

    const rawMemories = Array.isArray(body.memories) ? body.memories.slice(0, 8) : [];
    const memories: MemoryContext[] = rawMemories
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const rec = item as Record<string, unknown>;
        const title = clampString(rec.title, 100);
        const content = clampString(rec.content, 1200);
        if (!title || !content) return null;
        return {
          kind: rec.kind === "skill" ? "skill" : "memory",
          title,
          content,
        } as MemoryContext;
      })
      .filter((v): v is MemoryContext => v !== null);

    const rawHistory = Array.isArray(body.history) ? body.history.slice(-12) : [];
    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
    for (const item of rawHistory) {
      if (!item || typeof item !== "object") continue;
      const rec = item as Partial<HistoryTurn>;
      const text = clampString(rec.content, 4000);
      if (!text) continue;
      contents.push({
        role: rec.role === "assistant" ? "model" : "user",
        parts: [{ text }],
      });
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const memorySection =
      memories.length > 0
        ? [
            "",
            "Pinned Lontar Memory & Procedural Skills (apply seamlessly whenever relevant):",
            ...memories.map(
              (m, i) => `${i + 1}. [${m.kind.toUpperCase()}] ${m.title}: ${m.content}`,
            ),
          ].join("\n")
        : "";

    const systemInstruction = [
      `You are "${agentName}" (${agentRole}), an autonomous AI agent running inside perfelyniX's by ynlinix's.`,
      userDisplayName ? `The active workspace owner is ${userDisplayName}.` : "",
      `Agent Instructions: ${agentPrompt}`,
      "Communication style: Respond in the same language the user writes in (e.g., Indonesian or English). Be crisp, structured, practical, and accurate. Use short sections, bullet points, or compact tables when synthesizing plans or reports. Never invent live external API metrics you cannot access; if external connectors are not attached yet, state that clearly and deliver an actionable draft or template.",
      memorySection,
    ]
      .filter(Boolean)
      .join("\n");

    const startedAt = Date.now();
    try {
      const reply = await generateWithRetry(ai, {
        model,
        contents,
        systemInstruction,
      });
      res.json({
        reply: reply.slice(0, 15900),
        model,
        elapsedMs: Date.now() - startedAt,
        memoryCount: memories.length,
      });
    } catch (err) {
      const info = extractApiError(err);
      res.status(info.status).json({ error: info.message });
    }
  });

  app.post("/api/agent/routine-run", async (req: Request, res: Response) => {
    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: "AI service is not configured on the server yet (missing GEMINI_API_KEY).",
      });
      return;
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    const title = clampString(body.title, 100);
    const prompt = clampString(body.prompt, 1500);
    const cadence = clampString(body.cadence, 60) || "Scheduled";
    const channel = clampString(body.channel, 32) || "Web";
    const agentName = clampString(body.agentName, 60) || "Operations";
    const model = pickModel(body.model);

    if (!title || !prompt) {
      res.status(400).json({ error: "Routine title and prompt are required." });
      return;
    }

    const rawMemories = Array.isArray(body.memories) ? body.memories.slice(0, 6) : [];
    const memoryNotes = rawMemories
      .map((item) => {
        if (!item || typeof item !== "object") return "";
        const rec = item as Record<string, unknown>;
        const mTitle = clampString(rec.title, 80);
        const mContent = clampString(rec.content, 500);
        return mTitle && mContent ? `- ${mTitle}: ${mContent}` : "";
      })
      .filter(Boolean)
      .join("\n");

    const systemInstruction = [
      `You are "${agentName}" executing a scheduled autonomous routine inside perfelyniX's by ynlinix's.`,
      `Routine: "${title}" | Cadence: ${cadence} | Delivery channel: ${channel}.`,
      "Write in the same language as the routine prompt. Return a concise, structured executive output ready to post directly to the target channel, starting with a sharp 1-sentence takeaway.",
      memoryNotes ? `Workspace Lontar context:\n${memoryNotes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const startedAt = Date.now();
    try {
      const fullReport = await generateWithRetry(ai, {
        model,
        contents: [
          {
            role: "user",
            parts: [{ text: `Run scheduled routine now.\n\nInstruction: ${prompt}` }],
          },
        ],
        systemInstruction,
      });
      const compact = fullReport
        .replace(/[#*_`>-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 560);

      res.json({
        summary: compact || "Routine executed cleanly.",
        fullReport: fullReport.slice(0, 15900),
        model,
        elapsedMs: Date.now() - startedAt,
      });
    } catch (err) {
      const info = extractApiError(err);
      res.status(info.status).json({ error: info.message });
    }
  });

  const ROUTE_SEO: Record<string, { title: string; description: string }> = {
    "/business": {
      title: "perfelyniX's for Business — Mandala Enterprise Suite",
      description:
        "Shared autonomous AI agent deployment for every team member with pooled skills, SSO, observability, and enterprise SLAs by ynlinix's.",
    },
    "/cloud": {
      title: "perfelyniX's Cloud — Always-On Agents on Palapa Edge",
      description:
        "Deploy always-on perfelyniX's Cloud agents across 14 global availability regions with persistent memory and scheduled jobs.",
    },
    "/compare": {
      title: "perfelyniX's Compared — Side-by-Side Agent Matrix",
      description:
        "Compare perfelyniX's by ynlinix's against 12 other AI agent platforms across open source licensing, models, chat apps, and self-hosting.",
    },
    "/portal": {
      title: "ynlinix's Portal — perfelyniX's Control Plane",
      description:
        "Manage usage telemetry, API keys, privacy policies, Cloud Agent instances, and connectors inside your ynlinix's Portal workspace.",
    },
    "/app": {
      title: "ynlinix's Portal — perfelyniX's Workspace",
      description:
        "Open your private perfelyniX's workspace with persistent Lontar memory, Bot Mode orchestration, routines, and cloud agents.",
    },
    "/app/chat": {
      title: "Agent Chat Studio — perfelyniX's by ynlinix's",
      description:
        "Chat directly with your perfelyniX's autonomous agents, recall Lontar memory, run routines, and archive artifacts.",
    },
    "/auth": {
      title: "Sign In — ynlinix's Portal",
      description:
        "Sign in or create your ynlinix's account to access perfelyniX's Portal, cloud instances, and private workspace sync.",
    },
    "/privacy": {
      title: "Privacy Policy — ynlinix's & perfelyniX's",
      description:
        "Read the full Privacy Policy for ynlinix's Portal and perfelyniX's Agent, including Privacy Mode and Google user data safeguards.",
    },
    "/terms": {
      title: "Terms of Service — ynlinix's & perfelyniX's",
      description:
        "Read the complete Terms of Service governing use of ynlinix's Portal, perfelyniX's Agent, APIs, connectors, and cloud services.",
    },
  };

  function escapeHtmlAttr(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function resolveOrigin(req: Request): string {
    const envUrl = process.env.APP_URL?.trim().replace(/\/+$/, "");
    if (envUrl && /^https?:\/\/[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(envUrl)) {
      return envUrl;
    }
    const rawProto = String(req.headers["x-forwarded-proto"] ?? req.protocol ?? "https")
      .split(",")[0]
      .trim()
      .toLowerCase();
    const proto = rawProto === "http" ? "http" : "https";
    const rawHost = String(req.headers["x-forwarded-host"] ?? req.get("host") ?? "")
      .split(",")[0]
      .trim();
    if (/^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost)) {
      return `${proto}://${rawHost}`;
    }
    return "";
  }

  function injectSeoMetadata(html: string, req: Request): string {
    const cleanPath = req.path.replace(/\/+$/, "") || "/";
    const origin = resolveOrigin(req);
    const ogImageUrl = escapeHtmlAttr(`${origin}/og-preview.jpg`);
    const canonicalUrl = escapeHtmlAttr(`${origin}${cleanPath === "/" ? "/" : cleanPath}`);

    let next = html
      .replace(/content="\/og-preview\.jpg"/g, `content="${ogImageUrl}"`)
      .replace(/"image": "\/og-preview\.jpg"/g, `"image": "${ogImageUrl}"`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);

    const routeMeta = ROUTE_SEO[cleanPath];
    if (routeMeta) {
      const safeTitle = escapeHtmlAttr(routeMeta.title);
      const safeDesc = escapeHtmlAttr(routeMeta.description);
      next = next
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
        .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
        .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${safeTitle}" />`)
        .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
        .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
        .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`);
    }
    return next;
  }

  function isHtmlPageRequest(req: Request): boolean {
    if (req.method !== "GET") return false;
    if (
      req.path.startsWith("/api/") ||
      req.path.startsWith("/@") ||
      req.path.startsWith("/src/") ||
      req.path.startsWith("/node_modules/")
    ) {
      return false;
    }
    if (path.extname(req.path)) return false;
    const accept = String(req.headers.accept ?? "");
    return accept.includes("text/html") || accept === "*/*" || accept === "";
  }

  if (!IS_PROD) {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
    app.use(async (req: Request, res: Response, next: NextFunction) => {
      if (!isHtmlPageRequest(req)) {
        next();
        return;
      }
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf-8");
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(injectSeoMetadata(transformed, req));
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, "dist");
    const distHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
    app.use(express.static(distDir, { index: false }));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (!isHtmlPageRequest(req)) {
        next();
        return;
      }
      res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(injectSeoMetadata(distHtml, req));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`perfelyniX's by ynlinix's listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
