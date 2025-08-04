import { Hono } from "hono"
import { storage } from "./storage"

const app = new Hono()

// Banks routes
app.get("/api/banks", async (c) => {
  try {
    const banks = await storage.getBanks()
    return c.json(banks)
  } catch (error) {
    console.error("Error fetching banks:", error)
    return c.json({ error: "Failed to fetch banks" }, 500)
  }
})

app.post("/api/banks", async (c) => {
  try {
    const data = await c.req.json()
    const result = await storage.createBank(data)
    return c.json(result)
  } catch (error) {
    console.error("Error creating bank:", error)
    return c.json({ error: "Failed to create bank" }, 500)
  }
})

app.put("/api/banks/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    const data = await c.req.json()
    await storage.updateBank(id, data)
    return c.json({ success: true })
  } catch (error) {
    console.error("Error updating bank:", error)
    return c.json({ error: "Failed to update bank" }, 500)
  }
})

app.delete("/api/banks/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    await storage.deleteBank(id)
    return c.json({ success: true })
  } catch (error) {
    console.error("Error deleting bank:", error)
    return c.json({ error: "Failed to delete bank" }, 500)
  }
})

// Projects routes
app.get("/api/projects", async (c) => {
  try {
    const projects = await storage.getProjects()
    return c.json(projects)
  } catch (error) {
    console.error("Error fetching projects:", error)
    return c.json({ error: "Failed to fetch projects" }, 500)
  }
})

app.post("/api/projects", async (c) => {
  try {
    const data = await c.req.json()
    const result = await storage.createProject(data)
    return c.json(result)
  } catch (error) {
    console.error("Error creating project:", error)
    return c.json({ error: "Failed to create project" }, 500)
  }
})

app.put("/api/projects/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    const data = await c.req.json()
    await storage.updateProject(id, data)
    return c.json({ success: true })
  } catch (error) {
    console.error("Error updating project:", error)
    return c.json({ error: "Failed to update project" }, 500)
  }
})

app.delete("/api/projects/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    await storage.deleteProject(id)
    return c.json({ success: true })
  } catch (error) {
    console.error("Error deleting project:", error)
    return c.json({ error: "Failed to delete project" }, 500)
  }
})

// Guarantee Letters routes
app.get("/api/letters", async (c) => {
  try {
    const letters = await storage.getGuaranteeLetters()
    return c.json(letters)
  } catch (error) {
    console.error("Error fetching letters:", error)
    return c.json({ error: "Failed to fetch letters" }, 500)
  }
})

app.post("/api/letters", async (c) => {
  try {
    const data = await c.req.json()
    const result = await storage.createGuaranteeLetter({
      ...data,
      issueDate: new Date(data.issueDate),
      expiryDate: new Date(data.expiryDate),
    })
    return c.json(result)
  } catch (error) {
    console.error("Error creating letter:", error)
    return c.json({ error: "Failed to create letter" }, 500)
  }
})

app.put("/api/letters/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    const data = await c.req.json()
    await storage.updateGuaranteeLetter(id, {
      ...data,
      issueDate: data.issueDate ? new Date(data.issueDate) : undefined,
      expiryDate: data.expiryDate ? new Date(data.expiryDate) : undefined,
    })
    return c.json({ success: true })
  } catch (error) {
    console.error("Error updating letter:", error)
    return c.json({ error: "Failed to update letter" }, 500)
  }
})

app.delete("/api/letters/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    await storage.deleteGuaranteeLetter(id)
    return c.json({ success: true })
  } catch (error) {
    console.error("Error deleting letter:", error)
    return c.json({ error: "Failed to delete letter" }, 500)
  }
})

// Credits routes
app.get("/api/credits", async (c) => {
  try {
    const credits = await storage.getCredits()
    return c.json(credits)
  } catch (error) {
    console.error("Error fetching credits:", error)
    return c.json({ error: "Failed to fetch credits" }, 500)
  }
})

app.post("/api/credits", async (c) => {
  try {
    const data = await c.req.json()
    const result = await storage.createCredit({
      ...data,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
    })
    return c.json(result)
  } catch (error) {
    console.error("Error creating credit:", error)
    return c.json({ error: "Failed to create credit" }, 500)
  }
})

app.put("/api/credits/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    const data = await c.req.json()
    await storage.updateCredit(id, {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    })
    return c.json({ success: true })
  } catch (error) {
    console.error("Error updating credit:", error)
    return c.json({ error: "Failed to update credit" }, 500)
  }
})

app.delete("/api/credits/:id", async (c) => {
  try {
    const id = Number.parseInt(c.req.param("id"))
    await storage.deleteCredit(id)
    return c.json({ success: true })
  } catch (error) {
    console.error("Error deleting credit:", error)
    return c.json({ error: "Failed to delete credit" }, 500)
  }
})

// Analytics route
app.get("/api/analytics", async (c) => {
  try {
    const analytics = await storage.getAnalytics()
    return c.json(analytics)
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return c.json({ error: "Failed to fetch analytics" }, 500)
  }
})

export default app
