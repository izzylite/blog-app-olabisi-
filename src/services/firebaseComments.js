import {
  collection,
  addDoc,
  query,
  getDocs,
  deleteDoc,
  doc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

/**
 * Firebase Comments Service
 * Handles all comment-related operations with Firestore
 *
 * Note: Comments are automatically published when added (no approval workflow)
 */

/**
 * Add a new comment to a blog post
 * Comments are automatically published and visible on the blog
 *
 * @param {Object} commentData - Comment data
 * @param {string} commentData.post_id - Post ID
 * @param {string} commentData.author_name - Commenter's name
 * @param {string} commentData.author_email - Commenter's email
 * @param {string} commentData.content - Comment text
 * @returns {Promise<string>} Comment ID
 */
export const addComment = async (commentData) => {
  try {
    const comment = {
      post_id: commentData.post_id,
      author_name: commentData.author_name,
      author_email: commentData.author_email,
      content: commentData.content,
      created_at: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, 'comments'), comment);
    return docRef.id;
  } catch (error) {
    console.error('Error adding comment:', error);
    throw new Error(`Failed to add comment: ${error.message}`);
  }
};

/**
 * Get all comments for a specific post
 * @param {string} postId - Post ID
 * @returns {Promise<Array>} Array of comments sorted by newest first
 */
export const getCommentsByPostId = async (postId) => {
  try {
    const q = query(collection(db, 'comments'));

    const querySnapshot = await getDocs(q);
    const comments = querySnapshot.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          created_at: data.created_at?.toDate?.() || data.created_at,
        };
      })
      .filter((comment) => comment.post_id === postId)
      .sort((a, b) => {
        const dateA = a.created_at instanceof Date ? a.created_at : new Date(a.created_at);
        const dateB = b.created_at instanceof Date ? b.created_at : new Date(b.created_at);
        return dateB - dateA; // Newest first
      });

    return comments;
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw new Error(`Failed to fetch comments: ${error.message}`);
  }
};

/**
 * Get all comments (for admin dashboard)
 * @returns {Promise<Array>} Array of all comments sorted by newest first
 */
export const getAllComments = async () => {
  try {
    const q = query(collection(db, 'comments'));
    const querySnapshot = await getDocs(q);

    const comments = querySnapshot.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          created_at: data.created_at?.toDate?.() || data.created_at,
        };
      })
      .sort((a, b) => {
        const dateA = a.created_at instanceof Date ? a.created_at : new Date(a.created_at);
        const dateB = b.created_at instanceof Date ? b.created_at : new Date(b.created_at);
        return dateB - dateA; // Newest first
      });

    return comments;
  } catch (error) {
    console.error('Error fetching all comments:', error);
    throw new Error(`Failed to fetch comments: ${error.message}`);
  }
};

/**
 * Delete a comment
 * @param {string} commentId - Comment ID to delete
 * @returns {Promise<void>}
 */
export const deleteComment = async (commentId) => {
  try {
    await deleteDoc(doc(db, 'comments', commentId));
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw new Error(`Failed to delete comment: ${error.message}`);
  }
};

/**
 * Get comment count for a specific post
 * @param {string} postId - Post ID
 * @returns {Promise<number>} Number of comments
 */
export const getCommentCount = async (postId) => {
  try {
    const comments = await getCommentsByPostId(postId);
    return comments.length;
  } catch (error) {
    console.error('Error getting comment count:', error);
    return 0;
  }
};

