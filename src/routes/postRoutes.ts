import { adminMiddleware } from "../middleware/adminMiddleware";
import { adminDeletePost } from "../controllers/postController";
import { updatePost } from "../controllers/postController";

import express from "express";
import {
  createPost,
  getPosts,
  deletePost,
  likePost,
} from "../controllers/postController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/", authMiddleware, createPost);
router.get("/", getPosts);
router.delete("/:id", authMiddleware, deletePost);
router.put("/like/:id", authMiddleware, likePost);
router.delete("/admin/:id", authMiddleware, adminMiddleware, adminDeletePost);
router.put("/:id", authMiddleware, updatePost);

export default router;
