import express from "express";
import {
  createComment,
  getCommentsByPostId,
} from "../controllers/commentsController.js";

const router = express.Router();

// POST /api/comments - Create a new comment
router.post("/", createComment);

// GET /api/comments/:postId - Get comments for a post
router.get("/:postId", getCommentsByPostId);

export default router;
