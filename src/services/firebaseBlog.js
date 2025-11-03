import { db } from '@/lib/firebase';
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
  doc,
  getDoc,
} from 'firebase/firestore';

/**
 * Fetch all published blog posts from Firebase
 * @returns {Promise<Array>} Array of published posts
 */
export const getPublishedPosts = async () => {
  try {
    // First, get all posts and filter client-side to avoid composite index requirement
    const q = query(collection(db, 'blog_posts'));

    const querySnapshot = await getDocs(q);
    const posts = querySnapshot.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Convert Firebase Timestamp to Date if needed
          published_at: data.published_at?.toDate?.() || data.published_at,
        };
      })
      .filter((post) => post.status === 'published')
      .sort((a, b) => {
        const dateA = a.published_at instanceof Date ? a.published_at : new Date(a.published_at);
        const dateB = b.published_at instanceof Date ? b.published_at : new Date(b.published_at);
        return dateB - dateA;
      });

    return posts;
  } catch (error) {
    console.error('Error fetching published posts:', error);
    throw new Error(`Failed to fetch posts: ${error.message}`);
  }
};

/**
 * Fetch a single blog post by slug
 * @param {string} slug - Post slug
 * @returns {Promise<Object|null>} Post object or null if not found
 */
export const getPostBySlug = async (slug) => {
  try {
    const q = query(
      collection(db, 'blog_posts'),
      where('slug', '==', slug),
      where('status', '==', 'published')
    );

    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
      published_at: data.published_at?.toDate?.() || data.published_at,
    };
  } catch (error) {
    console.error('Error fetching post by slug:', error);
    throw new Error(`Failed to fetch post: ${error.message}`);
  }
};

/**
 * Fetch a single blog post by ID
 * @param {string} postId - Post ID
 * @returns {Promise<Object|null>} Post object or null if not found
 */
export const getPostById = async (postId) => {
  try {
    const docRef = doc(db, 'blog_posts', postId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    const data = docSnap.data();

    return {
      id: docSnap.id,
      ...data,
      published_at: data.published_at?.toDate?.() || data.published_at,
    };
  } catch (error) {
    console.error('Error fetching post by ID:', error);
    throw new Error(`Failed to fetch post: ${error.message}`);
  }
};

/**
 * Fetch posts by category
 * @param {string} category - Category name
 * @returns {Promise<Array>} Array of posts in category
 */
export const getPostsByCategory = async (category) => {
  try {
    // Get all posts and filter client-side
    const q = query(collection(db, 'blog_posts'));

    const querySnapshot = await getDocs(q);
    const posts = querySnapshot.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          published_at: data.published_at?.toDate?.() || data.published_at,
        };
      })
      .filter((post) => post.status === 'published' && post.categories?.includes(category))
      .sort((a, b) => {
        const dateA = a.published_at instanceof Date ? a.published_at : new Date(a.published_at);
        const dateB = b.published_at instanceof Date ? b.published_at : new Date(b.published_at);
        return dateB - dateA;
      });

    return posts;
  } catch (error) {
    console.error('Error fetching posts by category:', error);
    throw new Error(`Failed to fetch posts: ${error.message}`);
  }
};

/**
 * Fetch featured posts (limited number for homepage)
 * @param {number} limit - Number of posts to fetch (default: 3)
 * @returns {Promise<Array>} Array of featured posts
 */
export const getFeaturedPosts = async (limit = 3) => {
  try {
    // Get all posts and filter client-side
    const q = query(collection(db, 'blog_posts'));

    const querySnapshot = await getDocs(q);
    const posts = querySnapshot.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          published_at: data.published_at?.toDate?.() || data.published_at,
        };
      })
      .filter((post) => post.status === 'published')
      .sort((a, b) => {
        const dateA = a.published_at instanceof Date ? a.published_at : new Date(a.published_at);
        const dateB = b.published_at instanceof Date ? b.published_at : new Date(b.published_at);
        return dateB - dateA;
      })
      .slice(0, limit);

    return posts;
  } catch (error) {
    console.error('Error fetching featured posts:', error);
    throw new Error(`Failed to fetch featured posts: ${error.message}`);
  }
};

/**
 * Search posts by title or excerpt
 * @param {string} searchTerm - Search term
 * @returns {Promise<Array>} Array of matching posts
 */
export const searchPosts = async (searchTerm) => {
  try {
    // Get all posts and filter client-side
    const q = query(collection(db, 'blog_posts'));

    const querySnapshot = await getDocs(q);
    const searchLower = searchTerm.toLowerCase();

    const posts = querySnapshot.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          published_at: data.published_at?.toDate?.() || data.published_at,
        };
      })
      .filter(
        (post) =>
          post.status === 'published' &&
          (post.title.toLowerCase().includes(searchLower) ||
            post.excerpt.toLowerCase().includes(searchLower))
      )
      .sort((a, b) => {
        const dateA = a.published_at instanceof Date ? a.published_at : new Date(a.published_at);
        const dateB = b.published_at instanceof Date ? b.published_at : new Date(b.published_at);
        return dateB - dateA;
      });

    return posts;
  } catch (error) {
    console.error('Error searching posts:', error);
    throw new Error(`Failed to search posts: ${error.message}`);
  }
};

export default {
  getPublishedPosts,
  getPostBySlug,
  getPostById,
  getPostsByCategory,
  getFeaturedPosts,
  searchPosts,
};

