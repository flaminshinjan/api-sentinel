import { Router } from "express";

export const dashboardRoutes = Router();

// Placeholder - implement dashboard endpoints in dashboard.controller
dashboardRoutes.get("/", (_req, res) => {
  res.json({ success: true, message: "Dashboard routes" });
});
