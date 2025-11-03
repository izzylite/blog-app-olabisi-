import { useState, useEffect } from 'react';
import MediaLibrary from '../../components/admin/MediaLibrary';
import { toast } from '../../utils/toast';
import { HardDrive, Loader2 } from 'lucide-react';
import {
  getAllMedia,
  uploadMultipleMedia,
  deleteMedia,
  getStorageStats,
} from '../../services/firebaseMedia';

export default function MediaLibraryPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [stats, setStats] = useState({
    totalSize: 0,
    totalSizeMB: '0.00',
    totalFiles: 0,
    imageCount: 0,
    audioCount: 0,
    videoCount: 0,
  });

  // Fetch media on mount
  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const mediaData = await getAllMedia();
      setMedia(mediaData);

      // Get storage stats
      const storageStats = await getStorageStats();
      setStats(storageStats);
    } catch (error) {
      console.error('Error fetching media:', error);
      toast.error('Failed to load media files');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = () => {
    // Open file picker
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'image/*,audio/*,video/*,application/pdf';
    input.style.display = 'none';

    input.onchange = async (e) => {
      const files = Array.from(e.target.files);
      if (files.length === 0) {
        // Clean up
        document.body.removeChild(input);
        return;
      }

      try {
        setUploading(true);
        toast.info(`Uploading ${files.length} file(s)...`);

        // Upload files with progress tracking and real-time updates
        const results = await uploadMultipleMedia(
          files,
          'media',
          (current, total) => {
            console.log(`Uploaded ${current} of ${total} files`);
          },
          (uploadedFile) => {
            // Add the newly uploaded file to the media list immediately
            setMedia((prevMedia) => [uploadedFile, ...prevMedia]);

            // Update storage stats
            setStorageStats((prevStats) => ({
              ...prevStats,
              totalFiles: prevStats.totalFiles + 1,
              imageCount:
                uploadedFile.type === 'image'
                  ? prevStats.imageCount + 1
                  : prevStats.imageCount,
              audioCount:
                uploadedFile.type === 'audio'
                  ? prevStats.audioCount + 1
                  : prevStats.audioCount,
              videoCount:
                uploadedFile.type === 'video'
                  ? prevStats.videoCount + 1
                  : prevStats.videoCount,
              totalSize: prevStats.totalSize + uploadedFile.size,
            }));
          }
        );

        // Check results
        const successful = results.filter((r) => r.success);
        const failed = results.filter((r) => !r.success);

        if (successful.length > 0) {
          toast.success(`Successfully uploaded ${successful.length} file(s)`);
        }

        if (failed.length > 0) {
          toast.error(`Failed to upload ${failed.length} file(s)`);
          failed.forEach((f) => {
            console.error(`Failed to upload ${f.filename}:`, f.error);
          });
        }
      } catch (error) {
        console.error('Error uploading files:', error);
        toast.error('Failed to upload files');
      } finally {
        setUploading(false);
        // Clean up
        document.body.removeChild(input);
      }
    };

    // Append to body, click, then it will be removed after selection
    document.body.appendChild(input);
    input.click();
  };

  const handleDelete = async (mediaId, storagePath) => {
    try {
      await deleteMedia(mediaId, storagePath);
      toast.success('File deleted successfully');

      // Refresh media list
      await fetchMedia();
    } catch (error) {
      console.error('Error deleting file:', error);
      toast.error('Failed to delete file');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-gray-600">Loading media library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Media Library</h1>
        <p className="text-gray-600 mt-1">Upload and manage media files</p>
      </div>

      {/* Storage Stats */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4 mb-4">
          <HardDrive size={24} className="text-gray-400" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Total Storage Used</span>
              <span className="text-lg font-semibold text-primary">
                {Number(stats.totalSizeMB || 0).toFixed(2)} MB
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Firebase Storage has no hard limit
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalFiles}</p>
            <p className="text-sm text-gray-600">Total Files</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.imageCount}</p>
            <p className="text-sm text-gray-600">Images</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {stats.audioCount + stats.videoCount}
            </p>
            <p className="text-sm text-gray-600">Media Files</p>
          </div>
        </div>
      </div>

      <MediaLibrary
        media={media}
        onUpload={handleUpload}
        onDelete={handleDelete}
        uploading={uploading}
      />
    </div>
  );
}
