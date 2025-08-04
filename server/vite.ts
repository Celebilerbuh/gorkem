import { createServer as createViteServer } from "vite"
import type { Express } from "express"
import type { Server } from "http"
import path from "path"
import express from "express" // Declare the express variable

export async function setupVite(app: Express, server: Server) {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
    root: path.resolve(process.cwd(), "client"),
  })

  app.use(vite.ssrFixStacktrace)
  app.use(vite.middlewares)
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(process.cwd(), "dist")
  app.use(express.static(distPath))

  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"))
  })
}
