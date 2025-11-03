import { db } from '../lib/firebase';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  where,
  getDocs,
  limit,
} from 'firebase/firestore';

/**
 * Subscribe to real-time notifications
 * @param {Function} callback - Callback function to receive notifications
 * @param {number} limitCount - Maximum number of notifications to fetch (default: 50)
 * @returns {Function} Unsubscribe function
 */
export const subscribeToNotifications = (callback, limitCount = 50) => {
  try {
    const q = query(
      collection(db, 'notifications'),
      orderBy('created_at', 'desc'),
      limit(limitCount)
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const notifications = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            created_at: data.created_at?.toDate?.() || new Date(data.created_at),
          };
        });
        callback(notifications);
      },
      (error) => {
        console.error('Error subscribing to notifications:', error);
        callback([]);
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error('Error setting up notification subscription:', error);
    return () => {};
  }
};

/**
 * Get unread notification count
 * @returns {Promise<number>} Count of unread notifications
 */
export const getUnreadCount = async () => {
  try {
    const q = query(
      collection(db, 'notifications'),
      where('read', '==', false)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting unread count:', error);
    return 0;
  }
};

/**
 * Mark a notification as read
 * @param {string} notificationId - Notification ID
 * @returns {Promise<void>}
 */
export const markAsRead = async (notificationId) => {
  try {
    const notificationRef = doc(db, 'notifications', notificationId);
    await updateDoc(notificationRef, {
      read: true,
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    throw new Error(`Failed to mark notification as read: ${error.message}`);
  }
};

/**
 * Mark all notifications as read
 * @returns {Promise<void>}
 */
export const markAllAsRead = async () => {
  try {
    const q = query(
      collection(db, 'notifications'),
      where('read', '==', false).limit(1000)
    );

    const querySnapshot = await getDocs(q);
    const batch = [];

    querySnapshot.forEach((docSnapshot) => {
      batch.push(
        updateDoc(doc(db, 'notifications', docSnapshot.id), {
          read: true,
        })
      );
    });

    await Promise.all(batch);
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    throw new Error(`Failed to mark all notifications as read: ${error.message}`);
  }
};

/**
 * Delete a notification
 * @param {string} notificationId - Notification ID
 * @returns {Promise<void>}
 */
export const deleteNotification = async (notificationId) => {
  try {
    const notificationRef = doc(db, 'notifications', notificationId);
    await deleteDoc(notificationRef);
  } catch (error) {
    console.error('Error deleting notification:', error);
    throw new Error(`Failed to delete notification: ${error.message}`);
  }
};

/**
 * Delete all read notifications
 * @returns {Promise<void>}
 */
export const deleteAllRead = async () => {
  try {
    const q = query(
      collection(db, 'notifications'),
      where('read', '==', true)
    );

    const querySnapshot = await getDocs(q);
    const batch = [];

    querySnapshot.forEach((docSnapshot) => {
      batch.push(deleteDoc(doc(db, 'notifications', docSnapshot.id)));
    });

    await Promise.all(batch);
  } catch (error) {
    console.error('Error deleting read notifications:', error);
    throw new Error(`Failed to delete read notifications: ${error.message}`);
  }
};

