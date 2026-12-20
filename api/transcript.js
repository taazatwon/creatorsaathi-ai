module.exports = async (req, res) => {
  const id = String(req.query.v || "").trim();
  if (!/^[\w-]{11}$/.test(id)) {
    res.status(400).json({ error: "bad id" });
    return;
  }
  try {
    const m = await import("youtube-transcript");
    const YT = m.YoutubeTranscript || (m.default && m.default.YoutubeTranscript) || m.default;
    const parts = await YT.fetchTranscript(id);
    const text = parts
      .map((p) => p.text)
      .join(" ")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&");
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: String((e && e.message) || e) });
  }
};
