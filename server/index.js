import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  getCareerDiscovery,
  getPersonalizedRoadmap,
  getSkillGap,
} from "./aiService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

function isValidProfile(profile) {
  return profile && typeof profile === "object" && typeof profile.name === "string";
}

app.get("/api/health", (_req, res) => {
  const aiConfigured = Boolean((process.env.GEMINI_API_KEY || "").trim());
  res.json({
    ok: true,
    service: "caryora-api",
    aiConfigured,
    model: aiConfigured ? process.env.GEMINI_MODEL || "gemini-2.5-flash" : null,
  });
});

app.post("/api/discover", async (req, res) => {
  try {
    const { profile } = req.body || {};
    if (!isValidProfile(profile)) {
      return res.status(400).json({ error: "Valid student profile is required." });
    }
    const result = await getCareerDiscovery(profile);
    return res.json(result);
  } catch (err) {
    console.error("[/api/discover] error:", err);
    return res.status(500).json({ error: "Unable to generate career recommendations." });
  }
});

app.post("/api/skill-gap", async (req, res) => {
  try {
    const { profile, careerTitle } = req.body || {};
    if (!isValidProfile(profile) || typeof careerTitle !== "string" || !careerTitle.trim()) {
      return res
        .status(400)
        .json({ error: "Valid student profile and careerTitle are required." });
    }
    const result = await getSkillGap(profile, careerTitle.trim());
    return res.json(result);
  } catch (err) {
    console.error("[/api/skill-gap] error:", err);
    return res.status(500).json({ error: "Unable to analyze skill gaps." });
  }
});

app.post("/api/roadmap", async (req, res) => {
  try {
    const { profile, careerTitle } = req.body || {};
    if (!isValidProfile(profile) || typeof careerTitle !== "string" || !careerTitle.trim()) {
      return res
        .status(400)
        .json({ error: "Valid student profile and careerTitle are required." });
    }
    const result = await getPersonalizedRoadmap(profile, careerTitle.trim());
    return res.json(result);
  } catch (err) {
    console.error("[/api/roadmap] error:", err);
    return res.status(500).json({ error: "Unable to generate learning roadmap." });
  }
});

// Serve production Vite build when dist/ exists
const distDir = path.resolve(__dirname, "../dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(PORT, () => {
  const aiStatus = (process.env.GEMINI_API_KEY || "").trim()
    ? `Gemini AI enabled (${process.env.GEMINI_MODEL || "gemini-2.5-flash"})`
    : "Rule-based fallback active (set GEMINI_API_KEY in .env to enable Gemini AI)";
  console.log(`Caryora API listening on http://localhost:${PORT} — ${aiStatus}`);
});
