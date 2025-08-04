import { db } from "./db"
import { banks, projects, guaranteeLetters, credits } from "../shared/schema"
import { eq, desc, sql } from "drizzle-orm"

export class Storage {
  // Banks
  async getBanks() {
    return await db.select().from(banks).orderBy(banks.name)
  }

  async createBank(data: { name: string; code: string; contactInfo?: string }) {
    const [result] = await db.insert(banks).values(data)
    return result
  }

  async updateBank(id: number, data: Partial<{ name: string; code: string; contactInfo: string }>) {
    await db.update(banks).set(data).where(eq(banks.id, id))
  }

  async deleteBank(id: number) {
    await db.delete(banks).where(eq(banks.id, id))
  }

  // Projects
  async getProjects() {
    return await db.select().from(projects).orderBy(projects.name)
  }

  async createProject(data: { name: string; description?: string; startDate?: Date; endDate?: Date }) {
    const [result] = await db.insert(projects).values(data)
    return result
  }

  async updateProject(
    id: number,
    data: Partial<{ name: string; description: string; startDate: Date; endDate: Date }>,
  ) {
    await db.update(projects).set(data).where(eq(projects.id, id))
  }

  async deleteProject(id: number) {
    await db.delete(projects).where(eq(projects.id, id))
  }

  // Guarantee Letters
  async getGuaranteeLetters() {
    return await db
      .select({
        id: guaranteeLetters.id,
        letterNumber: guaranteeLetters.letterNumber,
        bankName: banks.name,
        projectName: projects.name,
        amount: guaranteeLetters.amount,
        currency: guaranteeLetters.currency,
        issueDate: guaranteeLetters.issueDate,
        expiryDate: guaranteeLetters.expiryDate,
        type: guaranteeLetters.type,
        status: guaranteeLetters.status,
        bankId: guaranteeLetters.bankId,
        projectId: guaranteeLetters.projectId,
      })
      .from(guaranteeLetters)
      .leftJoin(banks, eq(guaranteeLetters.bankId, banks.id))
      .leftJoin(projects, eq(guaranteeLetters.projectId, projects.id))
      .orderBy(desc(guaranteeLetters.createdAt))
  }

  async createGuaranteeLetter(data: {
    letterNumber: string
    bankId: number
    projectId: number
    amount: number
    currency: string
    issueDate: Date
    expiryDate: Date
    type: string
    status: string
  }) {
    const [result] = await db.insert(guaranteeLetters).values(data)
    return result
  }

  async updateGuaranteeLetter(
    id: number,
    data: Partial<{
      letterNumber: string
      bankId: number
      projectId: number
      amount: number
      currency: string
      issueDate: Date
      expiryDate: Date
      type: string
      status: string
    }>,
  ) {
    await db.update(guaranteeLetters).set(data).where(eq(guaranteeLetters.id, id))
  }

  async deleteGuaranteeLetter(id: number) {
    await db.delete(guaranteeLetters).where(eq(guaranteeLetters.id, id))
  }

  // Credits
  async getCredits() {
    return await db
      .select({
        id: credits.id,
        bankName: banks.name,
        projectName: projects.name,
        amount: credits.amount,
        currency: credits.currency,
        interestRate: credits.interestRate,
        startDate: credits.startDate,
        endDate: credits.endDate,
        status: credits.status,
        bankId: credits.bankId,
        projectId: credits.projectId,
      })
      .from(credits)
      .leftJoin(banks, eq(credits.bankId, banks.id))
      .leftJoin(projects, eq(credits.projectId, projects.id))
      .orderBy(desc(credits.createdAt))
  }

  async createCredit(data: {
    bankId: number
    projectId: number
    amount: number
    currency: string
    interestRate: number
    startDate: Date
    endDate: Date
    status: string
  }) {
    const [result] = await db.insert(credits).values(data)
    return result
  }

  async updateCredit(
    id: number,
    data: Partial<{
      bankId: number
      projectId: number
      amount: number
      currency: string
      interestRate: number
      startDate: Date
      endDate: Date
      status: string
    }>,
  ) {
    await db.update(credits).set(data).where(eq(credits.id, id))
  }

  async deleteCredit(id: number) {
    await db.delete(credits).where(eq(credits.id, id))
  }

  // Analytics
  async getAnalytics() {
    const [letterStats] = await db
      .select({
        totalLetters: sql<number>`COUNT(*)`,
        totalLetterAmount: sql<number>`SUM(${guaranteeLetters.amount})`,
      })
      .from(guaranteeLetters)

    const [creditStats] = await db
      .select({
        totalCredits: sql<number>`COUNT(*)`,
        totalCreditAmount: sql<number>`SUM(${credits.amount})`,
      })
      .from(credits)

    const [bankStats] = await db
      .select({
        totalBanks: sql<number>`COUNT(*)`,
      })
      .from(banks)

    const [projectStats] = await db
      .select({
        totalProjects: sql<number>`COUNT(*)`,
      })
      .from(projects)

    return {
      totalLetters: letterStats.totalLetters || 0,
      totalLetterAmount: letterStats.totalLetterAmount || 0,
      totalCredits: creditStats.totalCredits || 0,
      totalCreditAmount: creditStats.totalCreditAmount || 0,
      totalBanks: bankStats.totalBanks || 0,
      totalProjects: projectStats.totalProjects || 0,
    }
  }
}

export const storage = new Storage()
