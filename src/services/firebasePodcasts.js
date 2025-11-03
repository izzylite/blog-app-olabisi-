import { collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

/**
 * Firebase Podcasts Service
 * 
 * Service for managing podcast episodes in Firebase Firestore
 */

/**
 * Add a new podcast episode
 * @param {Object} podcastData - Podcast episode data
 * @returns {Promise<string>} Podcast ID
 */
export const addPodcast = async (podcastData) => {
  try {
    const podcast = {
      ...podcastData,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, 'podcasts'), podcast);
    return docRef.id;
  } catch (error) {
    console.error('Error adding podcast:', error);
    throw new Error(`Failed to add podcast: ${error.message}`);
  }
};

/**
 * Get all podcasts
 * @returns {Promise<Array>} Array of podcasts
 */
export const getAllPodcasts = async () => {
  try {
    const q = query(collection(db, 'podcasts'), orderBy('created_at', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const podcasts = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        created_at: data.created_at?.toDate?.() || data.created_at,
        updated_at: data.updated_at?.toDate?.() || data.updated_at,
      };
    });

    return podcasts;
  } catch (error) {
    console.error('Error fetching podcasts:', error);
    throw new Error(`Failed to fetch podcasts: ${error.message}`);
  }
};

/**
 * Get a single podcast by ID
 * @param {string} podcastId - Podcast ID
 * @returns {Promise<Object>} Podcast data
 */
export const getPodcastById = async (podcastId) => {
  try {
    const docRef = doc(db, 'podcasts', podcastId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      throw new Error('Podcast not found');
    }

    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      created_at: data.created_at?.toDate?.() || data.created_at,
      updated_at: data.updated_at?.toDate?.() || data.updated_at,
    };
  } catch (error) {
    console.error('Error fetching podcast:', error);
    throw new Error(`Failed to fetch podcast: ${error.message}`);
  }
};

/**
 * Update a podcast
 * @param {string} podcastId - Podcast ID
 * @param {Object} podcastData - Updated podcast data
 * @returns {Promise<void>}
 */
export const updatePodcast = async (podcastId, podcastData) => {
  try {
    const docRef = doc(db, 'podcasts', podcastId);
    
    const updateData = {
      ...podcastData,
      updated_at: Timestamp.now(),
    };

    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error('Error updating podcast:', error);
    throw new Error(`Failed to update podcast: ${error.message}`);
  }
};

/**
 * Delete a podcast
 * @param {string} podcastId - Podcast ID
 * @returns {Promise<void>}
 */
export const deletePodcast = async (podcastId) => {
  try {
    const docRef = doc(db, 'podcasts', podcastId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting podcast:', error);
    throw new Error(`Failed to delete podcast: ${error.message}`);
  }
};

/**
 * Get published podcasts (for public frontend)
 * @returns {Promise<Array>} Array of published podcasts
 */
export const getPublishedPodcasts = async () => {
  try {
    const podcasts = await getAllPodcasts();
    return podcasts.filter(podcast => podcast.status === 'published');
  } catch (error) {
    console.error('Error fetching published podcasts:', error);
    throw new Error(`Failed to fetch published podcasts: ${error.message}`);
  }
};

