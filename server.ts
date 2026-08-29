import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { siteConfig, defaultCuratedTracks } from "./src/config/siteConfig.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Health API Route
  app.get("/api/health", (req, res) => {
    res.json({
      status: "healthy",
      service: "VIBEWAVE Full-Stack Engine",
      timestamp: new Date().toISOString(),
      version: "1.0.0",
    });
  });

  // 2. Site Configuration API Route
  app.get("/api/config", (req, res) => {
    res.json({
      name: siteConfig.name,
      tagline: siteConfig.tagline,
      description: siteConfig.description,
      profileImage: siteConfig.profileImage,
      youtubePlaylistId: siteConfig.youtubePlaylistId,
      youtubePlaylistUrl: siteConfig.youtubePlaylistUrl,
      hero: siteConfig.hero,
      about: siteConfig.about,
      socialLinks: siteConfig.socialLinks,
      theme: siteConfig.theme,
      footer: siteConfig.footer,
    });
  });

  // 3. Playlist API Route
  app.get("/api/playlist", async (req, res) => {
    const playlistId = (req.query.id as string) || siteConfig.youtubePlaylistId;

    try {
      // Return structured playlist data
      res.json({
        id: playlistId,
        title: "VIBEWAVE Curated Sonic Universe",
        description: "Official YouTube Playlist • Handcrafted track collection",
        itemCount: defaultCuratedTracks.length,
        tracks: defaultCuratedTracks,
      });
    } catch (error) {
      console.error("Error serving playlist data:", error);
      res.status(500).json({
        error: "Failed to fetch playlist data",
        fallbackTracks: defaultCuratedTracks,
      });
    }
  });

  // 4. Vite Middleware for Development / Static in Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VIBEWAVE Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
