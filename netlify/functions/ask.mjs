// "Ask about Jack" chat endpoint. Runs as a Netlify Function at /api/ask.
// The Anthropic API key lives only in Netlify's environment variables
// (ANTHROPIC_API_KEY) and is never sent to the browser.

import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-opus-5-5";
const MAX_QUESTION_CHARS = 500;
const MAX_HISTORY_MESSAGES = 12; // last 6 exchanges
const MAX_HISTORY_CHARS = 2000; // per message
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 20 }; // per IP, per warm instance

const SYSTEM_PROMPT = `You are the assistant on a personal portfolio site. Answer only from the profile below. Never guess, and never share a phone number or home address.

PROFILE
(left out of the public repo)`;

let client; // created on first request; reads ANTHROPIC_API_KEY from the environment
const hits = new Map(); // ip -> array of request timestamps

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT.max;
}

// Accept only a clean, alternating user/assistant history ending in a user turn.
function cleanMessages(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const msgs = raw.slice(-MAX_HISTORY_MESSAGES).map((m) => ({
    role: m?.role === "assistant" ? "assistant" : "user",
    content: typeof m?.content === "string" ? m.content.trim().slice(0, MAX_HISTORY_CHARS) : "",
  }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  const last = msgs[msgs.length - 1];
  if (!last || last.role !== "user" || !last.content) return null;
  if (last.content.length > MAX_QUESTION_CHARS) return "too_long";
  for (let i = 0; i < msgs.length; i++) {
    if (!msgs[i].content) return null;
    if (i > 0 && msgs[i].role === msgs[i - 1].role) return null;
  }
  return msgs;
}

export default async (req, context) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed." });

  const origin = req.headers.get("origin");
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === new URL(req.url).host;
    } catch {}
    if (!sameSite) return json(403, { error: "Requests must come from this site." });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return json(503, { error: "The assistant isn't set up yet." });
  }

  if (rateLimited(context?.ip || "unknown")) {
    return json(429, { error: "You've asked a lot of questions in a short time. Please try again in a few minutes." });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "Invalid request." });
  }

  const messages = cleanMessages(body?.messages);
  if (messages === "too_long") {
    return json(400, { error: `Please keep questions under ${MAX_QUESTION_CHARS} characters.` });
  }
  if (!messages) return json(400, { error: "Invalid request." });

  try {
    client ??= new Anthropic();
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 2048, // answers are short; this also caps cost on a public endpoint
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages,
    });

    if (response.stop_reason === "refusal") {
      return json(200, { answer: "I can't help with that one, but I'm happy to answer questions about Jack's experience, projects, or background." });
    }

    const answer = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    if (!answer) {
      return json(502, { error: "The assistant didn't return an answer. Please try again." });
    }
    return json(200, { answer });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      console.error("Anthropic rate limit:", error.message);
      return json(503, { error: "The assistant is busy right now. Please try again in a minute." });
    }
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error("Anthropic auth error (check ANTHROPIC_API_KEY):", error.message);
      return json(503, { error: "The assistant is temporarily unavailable." });
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`Anthropic API error ${error.status}:`, error.message);
      return json(502, { error: "The assistant is temporarily unavailable. Please try again shortly." });
    }
    console.error("Unexpected error:", error);
    return json(500, { error: "Something went wrong. Please try again." });
  }
};

export const config = { path: "/api/ask" };
