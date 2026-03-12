import { Router } from "express";

export const authRoutes = Router();

// Placeholder - implement auth endpoints (register, login) in auth.controller
authRoutes.get("/me", (_req, res) => {
  res.json({ success: true, message: "Auth routes" });
});
