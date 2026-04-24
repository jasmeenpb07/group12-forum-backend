import express from "express";
import { getAnalytics } from "../controllers/adminController";
import { authMiddleware } from "../middleware/authMiddleware";
import { adminMiddleware } from "../middleware/adminMiddleware";

const router = express.Router();

router.get("/analytics", authMiddleware, adminMiddleware, getAnalytics);

export default router;
