import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { insertScanSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  setupAuth(app);

  app.post("/api/scans", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    const parsed = insertScanSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(parsed.error);
    }

    const scan = await storage.createScan({
      ...parsed.data,
      userId: req.user.id,
      status: "pending",
    });

    res.status(201).json(scan);
  });

  app.get("/api/scans", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    const scans = await storage.getScansByUserId(req.user.id);
    res.json(scans);
  });

  const httpServer = createServer(app);
  return httpServer;
}
