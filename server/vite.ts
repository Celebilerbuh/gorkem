import type { ViteDevServer } from "vite"

let vite: ViteDevServer

if (process.env.NODE_ENV === "development") {
  const { createServer } = await import("vite")
  vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
  })
}

export { vite }
