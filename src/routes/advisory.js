import express from "express";
import { analyzeAdvisory } from "../controllers/advisoryController.js";

const router = express.Router();

// POST /api/advisory/analyze
// Body: { query: string }
router.post("/analyze", analyzeAdvisory);

export default router;
