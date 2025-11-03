import { storage } from '@/lib/firebase';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  listAll,
} from 'firebase/storage';

/**
 * Upload a file to Firebase Storage
 * @param {string} bucket - Storage bucket path (e.g., 'blog-images', 'podcasts')
 * @param {File} file - File to upload
 * @param {string} fileName - Optional custom file name
 * @returns {Promise<{url: string, path: string}>}
 */
export const uploadFile = async (bucket, file, fileName = null) => {
  try {
    const name = fileName || `${Date.now()}-${file.name}`;
    const storageRef = ref(storage, `${bucket}/${name}`);

    // Upload file
    const snapshot = await uploadBytes(storageRef, file);

    // Get download URL
    const url = await getDownloadURL(snapshot.ref);

    return {
      url,
      path: snapshot.ref.fullPath,
      name: snapshot.ref.name,
    };
  } catch (error) {
    console.error('Error uploading file:', error);
    throw new Error(`Failed to upload file: ${error.message}`);
  }
};

/**
 * Delete a file from Firebase Storage
 * @param {string} filePath - Full path to the file
 * @returns {Promise<void>}
 */
export const deleteFile = async (filePath) => {
  try {
    const fileRef = ref(storage, filePath);
    await deleteObject(fileRef);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw new Error(`Failed to delete file: ${error.message}`);
  }
};

/**
 * Get download URL for a file
 * @param {string} filePath - Full path to the file
 * @returns {Promise<string>}
 */
export const getFileUrl = async (filePath) => {
  try {
    const fileRef = ref(storage, filePath);
    const url = await getDownloadURL(fileRef);
    return url;
  } catch (error) {
    console.error('Error getting file URL:', error);
    throw new Error(`Failed to get file URL: ${error.message}`);
  }
};

/**
 * List all files in a bucket
 * @param {string} bucket - Storage bucket path
 * @returns {Promise<Array>}
 */
export const listFiles = async (bucket) => {
  try {
    const bucketRef = ref(storage, bucket);
    const result = await listAll(bucketRef);

    const files = await Promise.all(
      result.items.map(async (item) => {
        const url = await getDownloadURL(item);
        return {
          name: item.name,
          path: item.fullPath,
          url,
        };
      })
    );

    return files;
  } catch (error) {
    console.error('Error listing files:', error);
    throw new Error(`Failed to list files: ${error.message}`);
  }
};

export default {
  uploadFile,
  deleteFile,
  getFileUrl,
  listFiles,
};

