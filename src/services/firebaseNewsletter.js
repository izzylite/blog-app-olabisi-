import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

/**
 * Firebase Newsletter Service
 * 
 * Handles all newsletter subscription operations with Firestore
 */

/**
 * Subscribe a user to the newsletter
 * @param {Object} subscriberData - Subscriber data
 * @param {string} subscriberData.email - Email address
 * @param {string} [subscriberData.name] - Optional name
 * @param {string} [subscriberData.source] - Source of subscription (e.g., 'homepage', 'footer', 'blog_post')
 * @returns {Promise<string>} Subscriber ID
 */
export const subscribeToNewsletter = async (subscriberData) => {
  try {
    // Check if email already exists
    const existingSubscriber = await getSubscriberByEmail(subscriberData.email);
    
    if (existingSubscriber) {
      // If already subscribed and active, return existing
      if (existingSubscriber.status === 'active') {
        throw new Error('This email is already subscribed to our newsletter.');
      }
      
      // If unsubscribed, we could reactivate them here
      // For now, just throw an error
      throw new Error('This email was previously subscribed. Please contact us to reactivate.');
    }

    const subscriber = {
      email: subscriberData.email.toLowerCase().trim(),
      name: subscriberData.name || null,
      status: 'active',
      source: subscriberData.source || 'unknown',
      subscribed_at: Timestamp.now(),
      unsubscribed_at: null,
    };

    const docRef = await addDoc(collection(db, 'newsletter_subscribers'), subscriber);
    return docRef.id;
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    throw error;
  }
};

/**
 * Get subscriber by email
 * @param {string} email - Email address
 * @returns {Promise<Object|null>} Subscriber object or null
 */
export const getSubscriberByEmail = async (email) => {
  try {
    const q = query(
      collection(db, 'newsletter_subscribers'),
      where('email', '==', email.toLowerCase().trim())
    );
    
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return null;
    }
    
    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
      subscribed_at: doc.data().subscribed_at?.toDate?.() || doc.data().subscribed_at,
      unsubscribed_at: doc.data().unsubscribed_at?.toDate?.() || doc.data().unsubscribed_at,
    };
  } catch (error) {
    console.error('Error getting subscriber by email:', error);
    throw new Error(`Failed to get subscriber: ${error.message}`);
  }
};

/**
 * Get all newsletter subscribers (for admin)
 * @returns {Promise<Array>} Array of subscribers
 */
export const getAllSubscribers = async () => {
  try {
    const q = query(
      collection(db, 'newsletter_subscribers'),
      orderBy('subscribed_at', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    
    const subscribers = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        subscribed_at: data.subscribed_at?.toDate?.() || data.subscribed_at,
        unsubscribed_at: data.unsubscribed_at?.toDate?.() || data.unsubscribed_at,
      };
    });

    return subscribers;
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    throw new Error(`Failed to fetch subscribers: ${error.message}`);
  }
};

/**
 * Get active subscribers count
 * @returns {Promise<number>} Number of active subscribers
 */
export const getActiveSubscribersCount = async () => {
  try {
    const subscribers = await getAllSubscribers();
    return subscribers.filter((s) => s.status === 'active').length;
  } catch (error) {
    console.error('Error getting active subscribers count:', error);
    return 0;
  }
};

/**
 * Delete a subscriber
 * @param {string} subscriberId - Subscriber ID
 * @returns {Promise<void>}
 */
export const deleteSubscriber = async (subscriberId) => {
  try {
    await deleteDoc(doc(db, 'newsletter_subscribers', subscriberId));
  } catch (error) {
    console.error('Error deleting subscriber:', error);
    throw new Error(`Failed to delete subscriber: ${error.message}`);
  }
};

/**
 * Export subscribers to CSV format
 * @param {Array} subscribers - Array of subscriber objects
 * @returns {string} CSV content
 */
export const exportSubscribersToCSV = (subscribers) => {
  try {
    const headers = ['Email', 'Name', 'Status', 'Source', 'Subscribed Date', 'Unsubscribed Date'];
    
    const rows = subscribers.map((subscriber) => [
      subscriber.email,
      subscriber.name || '',
      subscriber.status,
      subscriber.source || '',
      subscriber.subscribed_at 
        ? new Date(subscriber.subscribed_at).toISOString().split('T')[0]
        : '',
      subscriber.unsubscribed_at
        ? new Date(subscriber.unsubscribed_at).toISOString().split('T')[0]
        : '',
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    return csvContent;
  } catch (error) {
    console.error('Error exporting subscribers to CSV:', error);
    throw new Error(`Failed to export subscribers: ${error.message}`);
  }
};

/**
 * Download subscribers as CSV file
 * @param {Array} subscribers - Array of subscriber objects
 * @param {string} [filename] - Optional filename
 */
export const downloadSubscribersCSV = (subscribers, filename) => {
  try {
    const csvContent = exportSubscribersToCSV(subscribers);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = filename || `newsletter-subscribers-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading CSV:', error);
    throw new Error(`Failed to download CSV: ${error.message}`);
  }
};

