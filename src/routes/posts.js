import express from "express";
import {
  createPost,
  getPosts,
  getPostById,
} from "../controllers/postsController.js";

const router = express.Router();

// POST /api/posts - Create a new post
router.post("/", createPost);

// GET /api/posts - Get all posts
router.get("/", getPosts);

// GET /api/posts/:id - Get a single post
router.get("/:id", getPostById);

export default router;
