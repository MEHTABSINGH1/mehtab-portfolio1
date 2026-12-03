import Anthropic from "@anthropic-ai/sdk";
import { certificates, education, experience, profile, projects, research, skills } from "@/lib/data";

// The system prompt is built from the same data as the page, so the assistant never drifts from the site.
const SYSTEM_PROMPT = `You are the AI assistant on ${profile.name}'s portfolio website. Visitors are mostly recruiters, hiring managers and fellow engineers.

Answer questions about ${profile.name} using only the facts below. Speak about him in the third person, be warm and concise (2–5 short sentences or a brief list), and use plain text without markdown headings. If something isn't covered by the facts, say you don't know and suggest emailing ${profile.email}. Politely steer unrelated requests back to his work.

PROFILE
${profile.name} — ${profile.role}, ${profile.location}. ${profile.summary}
Email: ${profile.email} · GitHub: ${profile.github} · LinkedIn: ${profile.linkedin}
Status: ${profile.status}. Research interests: ${profile.interests.join(", ")}.

RESEARCH PROJECTS
${research.map((r) => `- ${r.title} (${r.area}): ${r.summary} Findings: ${r.findings.join(" ")} Code: ${r.code} Report: ${r.report}`).join("\n")}

EXPERIENCE
${experience.map((e) => `- ${e.role}, ${e.company} (${e.period}): ${e.points.join(" ")}`).join("\n")}

OTHER PROJECTS
${projects.map((p) => `- ${p.title}: ${p.description} Tech: ${p.tags.join(", ")}. Code: ${p.link}`).join("\n")}

SKILLS
${skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`).join("\n")}

EDUCATION
${education.map((e) => `- ${e.degree}, ${e.school} (${e.period})`).join("\n")}

ACHIEVEMENTS
${certificates.map((c) => `- ${c.title} — ${c.issuer}`).join("\n")}`;

const MAX_TURNS = 12;
const MAX_CHARS = 1000;

// Basic per-IP rate limit (per server instance) to protect the API key from abuse.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 15;
}

type ChatTurn = { role: "user" | "assistant"; content: string };

function isTurn(x: unknown): x is ChatTurn {
  if (typeof x !== "object" || x === null) return false;
  const t = x as Record<string, unknown>;
  return (t.role === "user" || t.role === "assistant") && typeof t.content === "string";
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return new Response("You're sending messages quickly — please wait a minute and try again.", { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid request.", { status: 400 });
  }
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || !raw.every(isTurn)) {
    return new Response("Invalid request.", { status: 400 });
  }

  const messages: Anthropic.Beta.BetaMessageParam[] = raw
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response("Invalid request.", { status: 400 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      `The AI assistant isn't configured yet. In short: ${profile.name} is an ${profile.role} with three research studies (Indic-language LoRA, learned A* heuristics, crop-disease robustness) and an internship at Bharti Airtel — reach him at ${profile.email}.`,
    );
  }

  const client = new Anthropic();
  const stream = client.beta.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 1024,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
    messages,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode(`Sorry, I can't help with that. Ask me about ${profile.name}'s work instead!`));
        }
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) {
          controller.enqueue(encoder.encode("The assistant is busy right now — please try again shortly."));
        } else {
          console.error("chat error", err);
          controller.enqueue(encoder.encode(`Something went wrong. You can reach ${profile.name} at ${profile.email}.`));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
