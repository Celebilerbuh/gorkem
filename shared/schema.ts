import { mysqlTable, varchar, decimal, date, timestamp, text } from "drizzle-orm/mysql-core"
import { createInsertSchema, createSelectSchema } from "drizzle-zod"
import { relations } from "drizzle-orm"

// Banks table
export const banks = mysqlTable("banks", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  code: varchar("code", { length: 10 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})

// Projects table
export const projects = mysqlTable("projects", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})

// Letters table
export const letters = mysqlTable("letters", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  letterNumber: varchar("letter_number", { length: 100 }).notNull(),
  bankId: varchar("bank_id", { length: 36 }).notNull(),
  projectId: varchar("project_id", { length: 36 }).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull().default("0.00"),
  currency: varchar("currency", { length: 3 }).notNull().default("TRY"),
  issueDate: date("issue_date").notNull(),
  expiryDate: date("expiry_date").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})

// Credits table
export const credits = mysqlTable("credits", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  bankId: varchar("bank_id", { length: 36 }).notNull(),
  projectId: varchar("project_id", { length: 36 }).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull().default("0.00"),
  currency: varchar("currency", { length: 3 }).notNull().default("TRY"),
  interestRate: decimal("interest_rate", { precision: 5, scale: 2 }).notNull().default("0.00"),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})

// Exchange rates table
export const exchangeRates = mysqlTable("exchange_rates", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  fromCurrency: varchar("from_currency", { length: 3 }).notNull(),
  toCurrency: varchar("to_currency", { length: 3 }).notNull(),
  rate: decimal("rate", { precision: 10, scale: 6 }).notNull(),
  date: date("date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// Relations
export const banksRelations = relations(banks, ({ many }) => ({
  letters: many(letters),
  credits: many(credits),
}))

export const projectsRelations = relations(projects, ({ many }) => ({
  letters: many(letters),
  credits: many(credits),
}))

export const lettersRelations = relations(letters, ({ one }) => ({
  bank: one(banks, {
    fields: [letters.bankId],
    references: [banks.id],
  }),
  project: one(projects, {
    fields: [letters.projectId],
    references: [projects.id],
  }),
}))

export const creditsRelations = relations(credits, ({ one }) => ({
  bank: one(banks, {
    fields: [credits.bankId],
    references: [banks.id],
  }),
  project: one(projects, {
    fields: [credits.projectId],
    references: [projects.id],
  }),
}))

// Zod schemas
export const insertBankSchema = createInsertSchema(banks)
export const selectBankSchema = createSelectSchema(banks)
export const updateBankSchema = insertBankSchema.partial().omit({ id: true })

export const insertProjectSchema = createInsertSchema(projects)
export const selectProjectSchema = createSelectSchema(projects)
export const updateProjectSchema = insertProjectSchema.partial().omit({ id: true })

export const insertLetterSchema = createInsertSchema(letters)
export const selectLetterSchema = createSelectSchema(letters)
export const updateLetterSchema = insertLetterSchema.partial().omit({ id: true })

export const insertCreditSchema = createInsertSchema(credits)
export const selectCreditSchema = createSelectSchema(credits)
export const updateCreditSchema = insertCreditSchema.partial().omit({ id: true })

export const insertExchangeRateSchema = createInsertSchema(exchangeRates)
export const selectExchangeRateSchema = createSelectSchema(exchangeRates)

export type Bank = typeof banks.$inferSelect
export type NewBank = typeof banks.$inferInsert
export type Project = typeof projects.$inferSelect
export type NewProject = typeof projects.$inferInsert
export type Letter = typeof letters.$inferSelect
export type NewLetter = typeof letters.$inferInsert
export type Credit = typeof credits.$inferSelect
export type NewCredit = typeof credits.$inferInsert
export type ExchangeRate = typeof exchangeRates.$inferSelect
export type NewExchangeRate = typeof exchangeRates.$inferInsert
