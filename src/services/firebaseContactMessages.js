import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const COLLECTION_NAME = 'contact_messages';

/**
 * Submit a contact form message
 * @param {Object} messageData - Message data
 * @param {string} messageData.name - Sender's name
 * @param {string} messageData.email - Sender's email
 * @param {string} messageData.subject - Message subject
 * @param {string} messageData.message - Message content
 * @returns {Promise<string>} - Created message ID
 */
export const submitContactMessage = async (messageData) => {
  try {
    const { name, email, subject, message } = messageData;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      throw new Error('All fields are required');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    // Create message document
    const messageDoc = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'unread', // unread, read, replied
      createdAt: serverTimestamp(),
      readAt: null,
      repliedAt: null,
      notes: '', // Admin notes
    };

    const docRef = await addDoc(collection(db, COLLECTION_NAME), messageDoc);
    console.log('Contact message submitted:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error submitting contact message:', error);
    throw error;
  }
};

/**
 * Get all contact messages
 * @param {Object} options - Query options
 * @param {string} options.status - Filter by status (unread, read, replied)
 * @param {number} options.limitCount - Limit number of results
 * @returns {Promise<Array>} - Array of messages
 */
export const getContactMessages = async (options = {}) => {
  try {
    const { status, limitCount = 100 } = options;

    let q = query(
      collection(db, COLLECTION_NAME),
      orderBy('createdAt', 'desc')
    );

    // Filter by status if provided
    if (status) {
      q = query(
        collection(db, COLLECTION_NAME),
        where('status', '==', status),
        orderBy('createdAt', 'desc')
      );
    }

    // Apply limit
    if (limitCount) {
      q = query(q, limit(limitCount));
    }

    const querySnapshot = await getDocs(q);
    const messages = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      messages.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || new Date(),
        readAt: data.readAt?.toDate?.() || null,
        repliedAt: data.repliedAt?.toDate?.() || null,
      });
    });

    return messages;
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    throw error;
  }
};

/**
 * Get a single contact message by ID
 * @param {string} messageId - Message ID
 * @returns {Promise<Object>} - Message data
 */
export const getContactMessage = async (messageId) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, messageId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      throw new Error('Message not found');
    }

    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      createdAt: data.createdAt?.toDate?.() || new Date(),
      readAt: data.readAt?.toDate?.() || null,
      repliedAt: data.repliedAt?.toDate?.() || null,
    };
  } catch (error) {
    console.error('Error fetching contact message:', error);
    throw error;
  }
};

/**
 * Mark a message as read
 * @param {string} messageId - Message ID
 * @returns {Promise<void>}
 */
export const markMessageAsRead = async (messageId) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, messageId);
    await updateDoc(docRef, {
      status: 'read',
      readAt: serverTimestamp(),
    });
    console.log('Message marked as read:', messageId);
  } catch (error) {
    console.error('Error marking message as read:', error);
    throw error;
  }
};

/**
 * Mark a message as replied
 * @param {string} messageId - Message ID
 * @param {string} notes - Optional admin notes
 * @returns {Promise<void>}
 */
export const markMessageAsReplied = async (messageId, notes = '') => {
  try {
    const docRef = doc(db, COLLECTION_NAME, messageId);
    await updateDoc(docRef, {
      status: 'replied',
      repliedAt: serverTimestamp(),
      notes: notes.trim(),
    });
    console.log('Message marked as replied:', messageId);
  } catch (error) {
    console.error('Error marking message as replied:', error);
    throw error;
  }
};

/**
 * Update message notes
 * @param {string} messageId - Message ID
 * @param {string} notes - Admin notes
 * @returns {Promise<void>}
 */
export const updateMessageNotes = async (messageId, notes) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, messageId);
    await updateDoc(docRef, {
      notes: notes.trim(),
    });
    console.log('Message notes updated:', messageId);
  } catch (error) {
    console.error('Error updating message notes:', error);
    throw error;
  }
};

/**
 * Delete a contact message
 * @param {string} messageId - Message ID
 * @returns {Promise<void>}
 */
export const deleteContactMessage = async (messageId) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, messageId);
    await deleteDoc(docRef);
    console.log('Contact message deleted:', messageId);
  } catch (error) {
    console.error('Error deleting contact message:', error);
    throw error;
  }
};

/**
 * Get unread message count
 * @returns {Promise<number>} - Number of unread messages
 */
export const getUnreadMessageCount = async () => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('status', '==', 'unread')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting unread message count:', error);
    throw error;
  }
};

