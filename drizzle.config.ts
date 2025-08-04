import type { Config } from "drizzle-kit"

export default {
  schema: "./shared/schema.ts",
  out: "./drizzle",
  driver: "mysql2",
  dbCredentials: {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "guarantee_letters",
    port: Number.parseInt(process.env.DB_PORT || "3306"),
  },
} satisfies Config
