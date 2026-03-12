import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { logger } from "./utils/logger";
import { errorMiddleware } from "./middleware/error.middleware";
import { authRoutes } from "./modules/auth/auth.routes";
import { monitorRoutes } from "./modules/monitors/monitor.routes";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(pinoHttp({ logger }));

app.get("/health", (_req, res) => {
  res.json({ success: true, message: "API Sentinel running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/monitors", monitorRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(errorMiddleware);

export default app;