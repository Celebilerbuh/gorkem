import type { Express } from "express"
import { createServer } from "http"
import { z } from "zod"
import {
  getBanks,
  createBank,
  updateBank,
  deleteBank,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getLetters,
  createLetter,
  updateLetter,
  deleteLetter,
  getCredits,
  createCredit,
  updateCredit,
  deleteCredit,
  getExchangeRates,
  createExchangeRate,
  getAnalytics,
} from "./storage"
import {
  insertBankSchema,
  updateBankSchema,
  insertProjectSchema,
  updateProjectSchema,
  insertLetterSchema,
  updateLetterSchema,
  insertCreditSchema,
  updateCreditSchema,
  insertExchangeRateSchema,
} from "@shared/schema"

export function registerRoutes(app: Express) {
  const server = createServer(app)

  // Banks routes
  app.get("/api/banks", async (req, res) => {
    try {
      const banks = await getBanks()
      res.json(banks)
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch banks" })
    }
  })

  app.post("/api/banks", async (req, res) => {
    try {
      const data = insertBankSchema.parse(req.body)
      const bank = await createBank(data)
      res.status(201).json(bank)
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to create bank" })
      }
    }
  })

  app.put("/api/banks/:id", async (req, res) => {
    try {
      const { id } = req.params
      const data = updateBankSchema.parse(req.body)
      const bank = await updateBank(id, data)
      if (!bank) {
        res.status(404).json({ error: "Bank not found" })
      } else {
        res.json(bank)
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to update bank" })
      }
    }
  })

  app.delete("/api/banks/:id", async (req, res) => {
    try {
      const { id } = req.params
      const success = await deleteBank(id)
      if (!success) {
        res.status(404).json({ error: "Bank not found" })
      } else {
        res.status(204).send()
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete bank" })
    }
  })

  // Projects routes
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await getProjects()
      res.json(projects)
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" })
    }
  })

  app.post("/api/projects", async (req, res) => {
    try {
      const data = insertProjectSchema.parse(req.body)
      const project = await createProject(data)
      res.status(201).json(project)
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to create project" })
      }
    }
  })

  app.put("/api/projects/:id", async (req, res) => {
    try {
      const { id } = req.params
      const data = updateProjectSchema.parse(req.body)
      const project = await updateProject(id, data)
      if (!project) {
        res.status(404).json({ error: "Project not found" })
      } else {
        res.json(project)
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to update project" })
      }
    }
  })

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const { id } = req.params
      const success = await deleteProject(id)
      if (!success) {
        res.status(404).json({ error: "Project not found" })
      } else {
        res.status(204).send()
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete project" })
    }
  })

  // Letters routes
  app.get("/api/letters", async (req, res) => {
    try {
      const letters = await getLetters()
      res.json(letters)
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch letters" })
    }
  })

  app.post("/api/letters", async (req, res) => {
    try {
      const data = insertLetterSchema.parse(req.body)
      const letter = await createLetter(data)
      res.status(201).json(letter)
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to create letter" })
      }
    }
  })

  app.put("/api/letters/:id", async (req, res) => {
    try {
      const { id } = req.params
      const data = updateLetterSchema.parse(req.body)
      const letter = await updateLetter(id, data)
      if (!letter) {
        res.status(404).json({ error: "Letter not found" })
      } else {
        res.json(letter)
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to update letter" })
      }
    }
  })

  app.delete("/api/letters/:id", async (req, res) => {
    try {
      const { id } = req.params
      const success = await deleteLetter(id)
      if (!success) {
        res.status(404).json({ error: "Letter not found" })
      } else {
        res.status(204).send()
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete letter" })
    }
  })

  // Credits routes
  app.get("/api/credits", async (req, res) => {
    try {
      const credits = await getCredits()
      res.json(credits)
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch credits" })
    }
  })

  app.post("/api/credits", async (req, res) => {
    try {
      const data = insertCreditSchema.parse(req.body)
      const credit = await createCredit(data)
      res.status(201).json(credit)
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to create credit" })
      }
    }
  })

  app.put("/api/credits/:id", async (req, res) => {
    try {
      const { id } = req.params
      const data = updateCreditSchema.parse(req.body)
      const credit = await updateCredit(id, data)
      if (!credit) {
        res.status(404).json({ error: "Credit not found" })
      } else {
        res.json(credit)
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to update credit" })
      }
    }
  })

  app.delete("/api/credits/:id", async (req, res) => {
    try {
      const { id } = req.params
      const success = await deleteCredit(id)
      if (!success) {
        res.status(404).json({ error: "Credit not found" })
      } else {
        res.status(204).send()
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete credit" })
    }
  })

  // Exchange rates routes
  app.get("/api/exchange-rates", async (req, res) => {
    try {
      const rates = await getExchangeRates()
      res.json(rates)
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch exchange rates" })
    }
  })

  app.post("/api/exchange-rates", async (req, res) => {
    try {
      const data = insertExchangeRateSchema.parse(req.body)
      const rate = await createExchangeRate(data)
      res.status(201).json(rate)
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors })
      } else {
        res.status(500).json({ error: "Failed to create exchange rate" })
      }
    }
  })

  // Analytics route
  app.get("/api/analytics", async (req, res) => {
    try {
      const analytics = await getAnalytics()
      res.json(analytics)
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" })
    }
  })

  return server
}
