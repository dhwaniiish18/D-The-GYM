// Vercel function: Instagram DM chatbot. Replies with an answer, the website link and quick-reply buttons.
// Flow: Instagram DM -> this bot -> website -> Enquire Now -> WhatsApp. Not active until Meta setup is done (see README.md).
import { answer, byId, IG_QUICK } from "../src/data/knowledge.js";
export default async function handler(req, res) {
  if (req.method === "GET") {
    const q = req.query || {};
    if (q["hub.mode"] === "subscribe" && q["hub.verify_token"] === process.env.IG_VERIFY_TOKEN) return res.status(200).send(q["hub.challenge"]);
    return res.status(403).end();
  }
  if (req.method !== "POST") return res.status(405).end();
  const events = (req.body?.entry || []).flatMap(e => e.messaging || []);
  const site = process.env.SITE_URL ? "\n\nBook or enquire on our website: " + process.env.SITE_URL : "";
  const replies = IG_QUICK.map(([title, payload]) => ({ content_type: "text", title, payload }));
  await Promise.all(events.filter(m => m.message && !m.message.is_echo && m.sender?.id).map(m => {
    const body = byId(m.message.quick_reply?.payload) || answer(m.message.text || "");
    return fetch("https://graph.instagram.com/v21.0/me/messages", { method: "POST", headers: { "content-type": "application/json", Authorization: "Bearer " + process.env.IG_ACCESS_TOKEN }, body: JSON.stringify({ recipient: { id: m.sender.id }, message: { text: (body + site).slice(0, 950), quick_replies: replies } }) }).catch(() => {});
  }));
  return res.status(200).send("ok");
}
