import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";
import { db, COLLECTIONS } from "../config/firebase.js";

// Create a new comment
export const createComment = async (req, res) => {
    
  try {
    const { postId, content, userId, author } = req.body;

    // Validation
    if (!postId || !content || !userId) {
      return res.status(400).json({
        success: false,
        error: "Post ID, content, and user ID are required",
      });
    }

    if (content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Comment content cannot be empty",
      });
    }

    // Create comment document
    const commentRef = doc(collection(db, COLLECTIONS.COMMENTS));
    const commentId = commentRef.id;

    // Prepare author data with defaults for undefined fields
    const authorData = {
      id: userId,
      name: author?.name || "Anonymous",
      avatar: author?.avatar || "", // Use empty string instead of undefined
    };


    const commentData = {
      id: commentId,
      postId,
      content: content.trim(),
      authorId: userId,
      author: authorData,
      createdAt: serverTimestamp(),
      likes: 0,
    };

    await setDoc(commentRef, commentData);

    return res.status(201).json({
      success: true,
      data: {
        id: commentId,
        ...commentData,
      },
    });
  } catch (error) {
    console.error("Create comment error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to create comment",
      message: error.message,
    });
  }
};

// Get comments for a post
export const getCommentsByPostId = async (req, res) => {
  try {
    const { postId } = req.params;
    const limitCount = parseInt(req.query.limit) || 50;

    const commentsRef = collection(db, COLLECTIONS.COMMENTS);
    const commentsQuery = query(
      commentsRef,
      where("postId", "==", postId),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );

    const commentsSnapshot = await getDocs(commentsQuery);

    const comments = [];
    commentsSnapshot.forEach((doc) => {
      comments.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return res.json({
      success: true,
      data: comments,
      count: comments.length,
    });
  } catch (error) {
    console.error("Fetch comments error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch comments",
      message: error.message,
    });
  }
};
