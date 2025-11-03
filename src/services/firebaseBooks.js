import { collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

/**
 * Firebase Books Service
 * 
 * Service for managing books in Firebase Firestore
 */

/**
 * Add a new book
 * @param {Object} bookData - Book data
 * @returns {Promise<string>} Book ID
 */
export const addBook = async (bookData) => {
  try {
    const book = {
      ...bookData,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, 'books'), book);
    return docRef.id;
  } catch (error) {
    console.error('Error adding book:', error);
    throw new Error(`Failed to add book: ${error.message}`);
  }
};

/**
 * Get all books
 * @returns {Promise<Array>} Array of books
 */
export const getAllBooks = async () => {
  try {
    const q = query(collection(db, 'books'), orderBy('created_at', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const books = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        created_at: data.created_at?.toDate?.() || data.created_at,
        updated_at: data.updated_at?.toDate?.() || data.updated_at,
      };
    });

    return books;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw new Error(`Failed to fetch books: ${error.message}`);
  }
};

/**
 * Get a single book by ID
 * @param {string} bookId - Book ID
 * @returns {Promise<Object>} Book data
 */
export const getBookById = async (bookId) => {
  try {
    const docRef = doc(db, 'books', bookId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      throw new Error('Book not found');
    }

    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      created_at: data.created_at?.toDate?.() || data.created_at,
      updated_at: data.updated_at?.toDate?.() || data.updated_at,
    };
  } catch (error) {
    console.error('Error fetching book:', error);
    throw new Error(`Failed to fetch book: ${error.message}`);
  }
};

/**
 * Update a book
 * @param {string} bookId - Book ID
 * @param {Object} bookData - Updated book data
 * @returns {Promise<void>}
 */
export const updateBook = async (bookId, bookData) => {
  try {
    const docRef = doc(db, 'books', bookId);
    
    const updateData = {
      ...bookData,
      updated_at: Timestamp.now(),
    };

    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error('Error updating book:', error);
    throw new Error(`Failed to update book: ${error.message}`);
  }
};

/**
 * Delete a book
 * @param {string} bookId - Book ID
 * @returns {Promise<void>}
 */
export const deleteBook = async (bookId) => {
  try {
    const docRef = doc(db, 'books', bookId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting book:', error);
    throw new Error(`Failed to delete book: ${error.message}`);
  }
};

/**
 * Get published books (for public frontend)
 * @returns {Promise<Array>} Array of published books
 */
export const getPublishedBooks = async () => {
  try {
    const books = await getAllBooks();
    return books.filter(book => book.status === 'published');
  } catch (error) {
    console.error('Error fetching published books:', error);
    throw new Error(`Failed to fetch published books: ${error.message}`);
  }
};

/**
 * Get featured books (for public frontend)
 * @returns {Promise<Array>} Array of featured books
 */
export const getFeaturedBooks = async () => {
  try {
    const books = await getAllBooks();
    return books.filter(book => book.status === 'published' && book.featured === true);
  } catch (error) {
    console.error('Error fetching featured books:', error);
    throw new Error(`Failed to fetch featured books: ${error.message}`);
  }
};

