import { mysqlTable, int, varchar, decimal, date, timestamp, text } from "drizzle-orm/mysql-core"

export const banks = mysqlTable("banks", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  contactInfo: text("contact_info"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
})

export const projects = mysqlTable("projects", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  startDate: date("start_date"),
  endDate: date("end_date"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
})

export const guaranteeLetters = mysqlTable("guarantee_letters", {
  id: int("id").primaryKey().autoincrement(),
  letterNumber: varchar("letter_number", { length: 100 }).notNull().unique(),
  bankId: int("bank_id").notNull(),
  projectId: int("project_id").notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull().default("TRY"),
  issueDate: date("issue_date").notNull(),
  expiryDate: date("expiry_date").notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
})

export const credits = mysqlTable("credits", {
  id: int("id").primaryKey().autoincrement(),
  bankId: int("bank_id").notNull(),
  projectId: int("project_id").notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull().default("TRY"),
  interestRate: decimal("interest_rate", { precision: 5, scale: 2 }).notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
})
