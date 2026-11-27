// Vercel function: the Drona AI brain. The API key lives only here (Vercel environment variable), never in the website.
import { SYSTEM_PROMPT } from "../src/data/knowledge.js";
const hits = new Map();
const tooMany = ip => { const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 60000); a.push(now); hits.set(ip, a); return a.length > 20; }; // 20 messages/minute/visitor
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(200).json({ reply: null, error: "not_configured" });
  if (tooMany(String(req.headers?.["x-forwarded-for"] || "unknown").split(",")[0])) return res.status(429).json({ reply: null, error: "rate_limited" });
  const msgs = (Array.isArray(req.body?.messages) ? req.body.messages : []).slice(-20).map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 800) })).filter(m => m.content);
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return res.status(400).json({ reply: null, error: "bad_request" });
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" }, body: JSON.stringify({ model: process.env.CHAT_MODEL || "claude-haiku-5-5", max_tokens: 400, system: SYSTEM_PROMPT, messages: msgs }) });
    const d = await r.json(); const reply = d.content?.find(b => b.type === "text")?.text?.trim();
    if (!r.ok || !reply) throw new Error("bad response");
    return res.status(200).json({ reply });
  } catch (e) { return res.status(200).json({ reply: null, error: "ai_unavailable" }); }
}
