import { db } from "./db"
import { banks, projects, letters, credits, exchangeRates } from "@shared/schema"
import { eq, desc, sql } from "drizzle-orm"
import type {
  Bank,
  Project,
  Letter,
  Credit,
  ExchangeRate,
  NewBank,
  NewProject,
  NewLetter,
  NewCredit,
  NewExchangeRate,
} from "@shared/schema"

// Banks
export async function getBanks(): Promise<Bank[]> {
  try {
    return await db.select().from(banks).orderBy(desc(banks.createdAt))
  } catch (error) {
    console.error("Error fetching banks:", error)
    throw new Error("Failed to fetch banks")
  }
}

export async function createBank(data: Omit<NewBank, "id" | "createdAt" | "updatedAt">): Promise<Bank> {
  try {
    const [result] = await db.insert(banks).values(data)
    const [newBank] = await db.select().from(banks).where(eq(banks.id, result.insertId.toString()))
    return newBank
  } catch (error) {
    console.error("Error creating bank:", error)
    throw new Error("Failed to create bank")
  }
}

export async function updateBank(
  id: string,
  data: Partial<Omit<Bank, "id" | "createdAt" | "updatedAt">>,
): Promise<Bank | null> {
  try {
    await db.update(banks).set(data).where(eq(banks.id, id))
    const [updatedBank] = await db.select().from(banks).where(eq(banks.id, id))
    return updatedBank || null
  } catch (error) {
    console.error("Error updating bank:", error)
    throw new Error("Failed to update bank")
  }
}

export async function deleteBank(id: string): Promise<boolean> {
  try {
    const result = await db.delete(banks).where(eq(banks.id, id))
    return result.affectedRows > 0
  } catch (error) {
    console.error("Error deleting bank:", error)
    throw new Error("Failed to delete bank")
  }
}

// Projects
export async function getProjects(): Promise<Project[]> {
  try {
    return await db.select().from(projects).orderBy(desc(projects.createdAt))
  } catch (error) {
    console.error("Error fetching projects:", error)
    throw new Error("Failed to fetch projects")
  }
}

export async function createProject(data: Omit<NewProject, "id" | "createdAt" | "updatedAt">): Promise<Project> {
  try {
    const [result] = await db.insert(projects).values(data)
    const [newProject] = await db.select().from(projects).where(eq(projects.id, result.insertId.toString()))
    return newProject
  } catch (error) {
    console.error("Error creating project:", error)
    throw new Error("Failed to create project")
  }
}

export async function updateProject(
  id: string,
  data: Partial<Omit<Project, "id" | "createdAt" | "updatedAt">>,
): Promise<Project | null> {
  try {
    await db.update(projects).set(data).where(eq(projects.id, id))
    const [updatedProject] = await db.select().from(projects).where(eq(projects.id, id))
    return updatedProject || null
  } catch (error) {
    console.error("Error updating project:", error)
    throw new Error("Failed to update project")
  }
}

export async function deleteProject(id: string): Promise<boolean> {
  try {
    const result = await db.delete(projects).where(eq(projects.id, id))
    return result.affectedRows > 0
  } catch (error) {
    console.error("Error deleting project:", error)
    throw new Error("Failed to delete project")
  }
}

// Letters
export async function getLetters(): Promise<any[]> {
  try {
    return await db
      .select({
        id: letters.id,
        letterNumber: letters.letterNumber,
        amount: letters.amount,
        currency: letters.currency,
        issueDate: letters.issueDate,
        expiryDate: letters.expiryDate,
        type: letters.type,
        status: letters.status,
        bankName: banks.name,
        projectName: projects.name,
        createdAt: letters.createdAt,
      })
      .from(letters)
      .leftJoin(banks, eq(letters.bankId, banks.id))
      .leftJoin(projects, eq(letters.projectId, projects.id))
      .orderBy(desc(letters.createdAt))
  } catch (error) {
    console.error("Error fetching letters:", error)
    throw new Error("Failed to fetch letters")
  }
}

export async function createLetter(data: Omit<NewLetter, "id" | "createdAt" | "updatedAt">): Promise<Letter> {
  try {
    const [result] = await db.insert(letters).values(data)
    const [newLetter] = await db.select().from(letters).where(eq(letters.id, result.insertId.toString()))
    return newLetter
  } catch (error) {
    console.error("Error creating letter:", error)
    throw new Error("Failed to create letter")
  }
}

export async function updateLetter(
  id: string,
  data: Partial<Omit<Letter, "id" | "createdAt" | "updatedAt">>,
): Promise<Letter | null> {
  try {
    await db.update(letters).set(data).where(eq(letters.id, id))
    const [updatedLetter] = await db.select().from(letters).where(eq(letters.id, id))
    return updatedLetter || null
  } catch (error) {
    console.error("Error updating letter:", error)
    throw new Error("Failed to update letter")
  }
}

export async function deleteLetter(id: string): Promise<boolean> {
  try {
    const result = await db.delete(letters).where(eq(letters.id, id))
    return result.affectedRows > 0
  } catch (error) {
    console.error("Error deleting letter:", error)
    throw new Error("Failed to delete letter")
  }
}

// Credits
export async function getCredits(): Promise<any[]> {
  try {
    return await db
      .select({
        id: credits.id,
        amount: credits.amount,
        currency: credits.currency,
        interestRate: credits.interestRate,
        startDate: credits.startDate,
        endDate: credits.endDate,
        status: credits.status,
        bankName: banks.name,
        projectName: projects.name,
        createdAt: credits.createdAt,
      })
      .from(credits)
      .leftJoin(banks, eq(credits.bankId, banks.id))
      .leftJoin(projects, eq(credits.projectId, projects.id))
      .orderBy(desc(credits.createdAt))
  } catch (error) {
    console.error("Error fetching credits:", error)
    throw new Error("Failed to fetch credits")
  }
}

export async function createCredit(data: Omit<NewCredit, "id" | "createdAt" | "updatedAt">): Promise<Credit> {
  try {
    const [result] = await db.insert(credits).values(data)
    const [newCredit] = await db.select().from(credits).where(eq(credits.id, result.insertId.toString()))
    return newCredit
  } catch (error) {
    console.error("Error creating credit:", error)
    throw new Error("Failed to create credit")
  }
}

export async function updateCredit(
  id: string,
  data: Partial<Omit<Credit, "id" | "createdAt" | "updatedAt">>,
): Promise<Credit | null> {
  try {
    await db.update(credits).set(data).where(eq(credits.id, id))
    const [updatedCredit] = await db.select().from(credits).where(eq(credits.id, id))
    return updatedCredit || null
  } catch (error) {
    console.error("Error updating credit:", error)
    throw new Error("Failed to update credit")
  }
}

export async function deleteCredit(id: string): Promise<boolean> {
  try {
    const result = await db.delete(credits).where(eq(credits.id, id))
    return result.affectedRows > 0
  } catch (error) {
    console.error("Error deleting credit:", error)
    throw new Error("Failed to delete credit")
  }
}

// Exchange Rates
export async function getExchangeRates(): Promise<ExchangeRate[]> {
  try {
    return await db.select().from(exchangeRates).orderBy(desc(exchangeRates.date))
  } catch (error) {
    console.error("Error fetching exchange rates:", error)
    throw new Error("Failed to fetch exchange rates")
  }
}

export async function createExchangeRate(data: Omit<NewExchangeRate, "id" | "createdAt">): Promise<ExchangeRate> {
  try {
    const [result] = await db.insert(exchangeRates).values(data)
    const [newRate] = await db.select().from(exchangeRates).where(eq(exchangeRates.id, result.insertId.toString()))
    return newRate
  } catch (error) {
    console.error("Error creating exchange rate:", error)
    throw new Error("Failed to create exchange rate")
  }
}

// Analytics
export async function getAnalytics() {
  try {
    const [totalLetters] = await db.select({ count: sql<number>`count(*)` }).from(letters)
    const [totalCredits] = await db.select({ count: sql<number>`count(*)` }).from(credits)
    const [totalBanks] = await db.select({ count: sql<number>`count(*)` }).from(banks)
    const [totalProjects] = await db.select({ count: sql<number>`count(*)` }).from(projects)

    const [letterSum] = await db
      .select({
        sum: sql<number>`COALESCE(SUM(CAST(amount AS DECIMAL(15,2))), 0)`,
      })
      .from(letters)
      .where(eq(letters.status, "active"))

    const [creditSum] = await db
      .select({
        sum: sql<number>`COALESCE(SUM(CAST(amount AS DECIMAL(15,2))), 0)`,
      })
      .from(credits)
      .where(eq(credits.status, "active"))

    return {
      totalLetters: totalLetters.count,
      totalCredits: totalCredits.count,
      totalBanks: totalBanks.count,
      totalProjects: totalProjects.count,
      totalLetterAmount: letterSum.sum,
      totalCreditAmount: creditSum.sum,
    }
  } catch (error) {
    console.error("Error fetching analytics:", error)
    throw new Error("Failed to fetch analytics")
  }
}
