/**
 * Firebase Cloud Functions Service
 * 
 * Client-side service to call Firebase Cloud Functions
 */

import { getFunctions, httpsCallable } from 'firebase/functions';
import app from '../lib/firebase';

// Initialize Firebase Functions
const functions = getFunctions(app);

/**
 * Send test email to verify newsletter system
 * @returns {Promise<Object>} Result with success message
 */
export const sendTestEmail = async () => {
  try {
    const sendTest = httpsCallable(functions, 'sendTestEmail');
    const result = await sendTest();
    return result.data;
  } catch (error) {
    console.error('Error sending test email:', error);
    throw new Error(error.message || 'Failed to send test email');
  }
};

/**
 * Manually trigger newsletter email for a blog post
 * (In case automatic trigger fails)
 * @param {string} postId - Blog post ID
 * @returns {Promise<Object>} Result
 */
export const sendBlogPostNewsletter = async (postId) => {
  try {
    const sendNewsletter = httpsCallable(functions, 'sendBlogPostNewsletter');
    const result = await sendNewsletter({ postId });
    return result.data;
  } catch (error) {
    console.error('Error sending blog post newsletter:', error);
    throw new Error(error.message || 'Failed to send newsletter');
  }
};

/**
 * Manually trigger newsletter email for a podcast
 * @param {string} podcastId - Podcast ID
 * @returns {Promise<Object>} Result
 */
export const sendPodcastNewsletter = async (podcastId) => {
  try {
    const sendNewsletter = httpsCallable(functions, 'sendPodcastNewsletter');
    const result = await sendNewsletter({ podcastId });
    return result.data;
  } catch (error) {
    console.error('Error sending podcast newsletter:', error);
    throw new Error(error.message || 'Failed to send newsletter');
  }
};

