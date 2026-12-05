import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

const trackSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  audioUrl: { type: String, default: "" },
  artworkUrl: { type: String, default: "" },
  duration: { type: Number, default: 0 },
  source: { type: String, default: "user-upload" }
}, { timestamps: true });
const Track = mongoose.models.Track || mongoose.model("Track", trackSchema);

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "MELORIQ" }));
app.get("/api/tracks", async (_req, res) => {
  try { res.json(await Track.find().sort({ createdAt: -1 }).limit(100)); }
  catch { res.status(500).json({ error: "Could not load tracks" }); }
});
app.post("/api/tracks", async (req, res) => {
  try {
    const { title, artist, audioUrl = "", artworkUrl = "", duration = 0 } = req.body;
    if (!title?.trim() || !artist?.trim()) return res.status(400).json({ error: "Title and artist are required" });
    const track = await Track.create({ title: title.trim(), artist: artist.trim(), audioUrl, artworkUrl, duration });
    res.status(201).json(track);
  } catch { res.status(500).json({ error: "Could not save track" }); }
});
const port = process.env.PORT || 5000;
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => app.listen(port, () => console.log("MELORIQ API listening on", port)))
    .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
} else {
  console.warn("MONGODB_URI is missing; starting API without database.");
  app.listen(port, () => console.log("MELORIQ API listening on", port));
}
