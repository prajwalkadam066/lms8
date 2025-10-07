import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import type { ViteDevServer } from "vite";
import { fileURLToPath } from "url";

// Correct way to get __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function setupVite(app: Express, server: any) {
  const vite: ViteDevServer = await createViteServer({
    server: {
      middlewareMode: true,
      hmr: { server },
    },
    appType: "custom",
  });

  app.use(vite.middlewares);

  // Serve index.html for non-API routes
  app.use(async (req, res, next) => {
    if (
      req.originalUrl.startsWith("/api") ||
      req.originalUrl.startsWith("/lms/api") ||
      req.originalUrl.includes(".")
    ) {
      return next();
    }

    const url = req.originalUrl;

    try {
      // Safer: resolve index.html from project root, not relative to server/
      const clientPath = path.resolve(process.cwd(), "index.html");

      if (!fs.existsSync(clientPath)) {
        console.error(`❌ index.html not found at: ${clientPath}`);
        return res.status(404).send("index.html not found");
      }

      let template = fs.readFileSync(clientPath, "utf-8");
      template = await vite.transformIndexHtml(url, template);

      res.status(200).set({ "Content-Type": "text/html" }).end(template);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });

  return vite;
}
