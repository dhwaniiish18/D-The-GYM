// Vercel function: real Google reviews via the official Places API. Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in Vercel settings.
export default async function handler(req, res) {
  const { GOOGLE_PLACES_API_KEY: key, GOOGLE_PLACE_ID: id } = process.env;
  if (!key || !id) return res.status(200).json({ reviews: [] });
  try {
    const r = await fetch("https://places.googleapis.com/v1/places/" + encodeURIComponent(id), { headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews" } });
    const d = await r.json();
    res.setHeader("Cache-Control", "s-maxage=86400");
    return res.status(200).json({ rating: d.rating, count: d.userRatingCount, reviews: (d.reviews || []).slice(0, 5).map(v => ({ name: v.authorAttribution?.displayName || "Google user", rating: v.rating, text: v.text?.text || "", when: v.relativePublishTimeDescription })) });
  } catch (e) { return res.status(200).json({ reviews: [] }); }
}
