// Vercel function: latest Instagram posts through the official Instagram API. Needs IG_FEED_TOKEN (see README.md).
// Until it is configured it returns no posts: nothing is ever faked.
export default async function handler(req, res) {
  const token = process.env.IG_FEED_TOKEN;
  if (!token) return res.status(200).json({ posts: [] });
  try {
    const r = await fetch("https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=6&access_token=" + encodeURIComponent(token));
    const d = await r.json();
    if (!r.ok || !Array.isArray(d.data)) throw new Error("bad response");
    res.setHeader("Cache-Control", "s-maxage=1800");
    return res.status(200).json({ posts: d.data.map(p => ({ permalink: p.permalink, image: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url, caption: p.caption || "" })).filter(p => p.permalink && p.image) });
  } catch (e) { return res.status(200).json({ posts: [] }); }
}
