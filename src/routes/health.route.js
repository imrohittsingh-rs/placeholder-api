import { Router } from "express";
import { healthCheck } from "../controllers/health.controller.js";

const healthRoute = Router();

healthRoute.get("/health", healthCheck);

export default healthRoute;