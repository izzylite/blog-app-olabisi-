import { db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  Timestamp,
  where,
} from 'firebase/firestore';
import { uploadFile, deleteFile } from './firebaseStorage';

/**
 * Firebase Media Library Service
 * 
 * Manages media files in Firebase Storage and metadata in Firestore
 */

/**
 * Upload a media file to Firebase Storage and save metadata to Firestore
 * @param {File} file - File to upload
 * @param {string} bucket - Storage bucket (e.g., 'media', 'blog-images')
 * @returns {Promise<Object>} - Uploaded media metadata
 */
export const uploadMedia = async (file, bucket = 'media') => {
  try {
    // Validate file
    if (!file) {
      throw new Error('No file provided');
    }

    // Upload to Firebase Storage
    const uploadResult = await uploadFile(bucket, file);

    // Determine file type
    const fileType = getFileType(file.type);

    // Get image dimensions if it's an image
    let dimensions = null;
    if (fileType === 'image') {
      dimensions = await getImageDimensions(file);
    }

    // Create metadata document in Firestore
    const mediaData = {
      filename: file.name,
      original_name: file.name,
      url: uploadResult.url,
      storage_path: uploadResult.path,
      type: fileType,
      mime_type: file.type,
      size: file.size,
      dimensions: dimensions,
      bucket: bucket,
      uploaded_at: Timestamp.now(),
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, 'media_library'), mediaData);

    return {
      id: docRef.id,
      ...mediaData,
    };
  } catch (error) {
    console.error('Error uploading media:', error);
    throw new Error(`Failed to upload media: ${error.message}`);
  }
};

/**
 * Get all media files from Firestore
 * @param {string} typeFilter - Optional filter by type ('image', 'audio', 'video', 'document')
 * @returns {Promise<Array>} - Array of media objects
 */
export const getAllMedia = async (typeFilter = null) => {
  try {
    let q;
    
    if (typeFilter) {
      q = query(
        collection(db, 'media_library'),
        where('type', '==', typeFilter),
        orderBy('uploaded_at', 'desc')
      );
    } else {
      q = query(
        collection(db, 'media_library'),
        orderBy('uploaded_at', 'desc')
      );
    }

    const querySnapshot = await getDocs(q);
    const media = [];

    querySnapshot.forEach((doc) => {
      media.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return media;
  } catch (error) {
    console.error('Error fetching media:', error);
    throw new Error(`Failed to fetch media: ${error.message}`);
  }
};

/**
 * Delete a media file from both Storage and Firestore
 * @param {string} mediaId - Firestore document ID
 * @param {string} storagePath - Firebase Storage path
 * @returns {Promise<void>}
 */
export const deleteMedia = async (mediaId, storagePath) => {
  try {
    // Delete from Firebase Storage
    if (storagePath) {
      await deleteFile(storagePath);
    }

    // Delete from Firestore
    await deleteDoc(doc(db, 'media_library', mediaId));
  } catch (error) {
    console.error('Error deleting media:', error);
    throw new Error(`Failed to delete media: ${error.message}`);
  }
};

/**
 * Get media by bucket
 * @param {string} bucket - Storage bucket name
 * @returns {Promise<Array>} - Array of media objects
 */
export const getMediaByBucket = async (bucket) => {
  try {
    const q = query(
      collection(db, 'media_library'),
      where('bucket', '==', bucket),
      orderBy('uploaded_at', 'desc')
    );

    const querySnapshot = await getDocs(q);
    const media = [];

    querySnapshot.forEach((doc) => {
      media.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return media;
  } catch (error) {
    console.error('Error fetching media by bucket:', error);
    throw new Error(`Failed to fetch media: ${error.message}`);
  }
};

/**
 * Get storage statistics
 * @returns {Promise<Object>} - Storage stats
 */
export const getStorageStats = async () => {
  try {
    const media = await getAllMedia();

    const totalSize = media.reduce((sum, item) => sum + (item.size || 0), 0);
    const totalFiles = media.length;
    const imageCount = media.filter((item) => item.type === 'image').length;
    const audioCount = media.filter((item) => item.type === 'audio').length;
    const videoCount = media.filter((item) => item.type === 'video').length;
    const documentCount = media.filter((item) => item.type === 'document').length;

    return {
      totalSize,
      totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
      totalFiles,
      imageCount,
      audioCount,
      videoCount,
      documentCount,
    };
  } catch (error) {
    console.error('Error getting storage stats:', error);
    throw new Error(`Failed to get storage stats: ${error.message}`);
  }
};

/**
 * Helper: Determine file type from MIME type
 * @param {string} mimeType - File MIME type
 * @returns {string} - File type category
 */
const getFileType = (mimeType) => {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType.startsWith('audio/')) return 'audio';
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('application/pdf')) return 'document';
  if (mimeType.includes('document') || mimeType.includes('text')) return 'document';
  return 'other';
};

/**
 * Helper: Get image dimensions
 * @param {File} file - Image file
 * @returns {Promise<Object>} - {width, height}
 */
const getImageDimensions = (file) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({
        width: img.width,
        height: img.height,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
};

/**
 * Upload multiple files
 * @param {FileList|Array} files - Files to upload
 * @param {string} bucket - Storage bucket
 * @param {Function} onProgress - Progress callback (current, total)
 * @param {Function} onFileUploaded - Callback when each file is uploaded (uploadedFile)
 * @returns {Promise<Array>} - Array of uploaded media objects
 */
export const uploadMultipleMedia = async (
  files,
  bucket = 'media',
  onProgress = null,
  onFileUploaded = null
) => {
  try {
    const fileArray = Array.from(files);
    const results = [];
    let completed = 0;

    for (const file of fileArray) {
      try {
        const result = await uploadMedia(file, bucket);
        results.push({ success: true, data: result });

        // Call the callback immediately after successful upload
        if (onFileUploaded) {
          onFileUploaded(result);
        }
      } catch (error) {
        results.push({ success: false, error: error.message, filename: file.name });
      }

      completed++;
      if (onProgress) {
        onProgress(completed, fileArray.length);
      }
    }

    return results;
  } catch (error) {
    console.error('Error uploading multiple media:', error);
    throw new Error(`Failed to upload files: ${error.message}`);
  }
};

export default {
  uploadMedia,
  getAllMedia,
  deleteMedia,
  getMediaByBucket,
  getStorageStats,
  uploadMultipleMedia,
};

