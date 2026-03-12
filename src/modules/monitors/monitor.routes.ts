import { Router } from "express";

export const monitorRoutes = Router();

// Placeholder - implement CRUD in monitor.controller
monitorRoutes.get("/", (_req, res) => {
  res.json({ success: true, message: "Monitor routes" });
});
