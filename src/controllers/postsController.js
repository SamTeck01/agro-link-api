import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";
import { db, COLLECTIONS } from "../config/firebase.js";

// Create a new post
export const createPost = async (req, res) => {
    
  try {
    const { content, hashtags, mediaUrl, userId } = req.body;

    // Validation
    if (!content || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Post content is required",
      });
    }

    if (content.length > 280) {
      return res.status(400).json({
        success: false,
        error: "Post content must be 280 characters or less",
      });
    }
     
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: "User authentication required",
      });
    }

    // Create post document
    const postRef = doc(collection(db, COLLECTIONS.POSTS));
    const postId = postRef.id;
    
    const postData = {
      id: postId,
      content: content.trim(),
      authorId: userId,
      createdAt: serverTimestamp(),
      likes: 0,
      comments: 0,
      reposts: 0,
      hashtags: hashtags || [],
      mediaUrl: mediaUrl || null,
      replyTo: null,
      quoteTweet: null,
      visibility: "public",
    };

    await setDoc(postRef, postData);

    // Fetch the created post
    const createdPost = await getDoc(postRef);

    return res.status(201).json({
      success: true,
      data: {
        id: createdPost.id,
        ...createdPost.data(),
      },
    });
  } catch (error) {
    console.error("Create post error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to create post",
      message: error.message,
    });
  }
};

// Get all posts
export const getPosts = async (req, res) => {
  try {
    const limitCount = parseInt(req.query.limit) || 20;

    const postsRef = collection(db, COLLECTIONS.POSTS);
    const postsQuery = query(
      postsRef,
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );

    const postsSnapshot = await getDocs(postsQuery);

    const posts = [];
    postsSnapshot.forEach((doc) => {
      posts.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return res.json({
      success: true,
      data: posts,
      count: posts.length,
      hasMore: posts.length === limitCount,
    });
  } catch (error) {
    console.error("Fetch posts error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch posts",
      message: error.message,
    });
  }
};

// Get a single post by ID
export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    const postRef = doc(db, COLLECTIONS.POSTS, id);
    const postDoc = await getDoc(postRef);

    if (!postDoc.exists()) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      });
    }

    return res.json({
      success: true,
      data: {
        id: postDoc.id,
        ...postDoc.data(),
      },
    });
  } catch (error) {
    console.error("Fetch post error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch post",
      message: error.message,
    });
  }
};

