import express from "express";
import { addComment, getComments } from "../controllers/commentController";
import { authMiddleware } from "../middleware/authMiddleware";
import { updateComment } from "../controllers/commentController";

const router = express.Router();

router.post("/", authMiddleware, addComment);
router.get("/:postId", getComments);
router.put("/:id", authMiddleware, updateComment);

export default router;
