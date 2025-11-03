import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Download } from 'lucide-react';
import { getAllPodcasts, deletePodcast } from '../../services/firebasePodcasts';
import { toast } from 'react-toastify';
import Loader from '../../components/common/Loader';
import PodcastsTable from '../../components/admin/PodcastsTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

/**
 * ManagePodcasts Component
 * 
 * Admin page for managing podcast episodes
 */
const ManagePodcasts = () => {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, podcastId: null, title: '' });

  // Fetch podcasts
  const fetchPodcasts = async () => {
    try {
      setLoading(true);
      const data = await getAllPodcasts();
      setPodcasts(data);
      setError(null);
    } catch (err) {
      console.error('Error loading podcasts:', err);
      setError('Failed to load podcasts');
      toast.error('Failed to load podcasts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPodcasts();
  }, []);

  // Handle delete
  const handleDelete = async (podcastId) => {
    const podcast = podcasts.find(p => p.id === podcastId);
    setDeleteDialog({
      isOpen: true,
      podcastId,
      title: podcast?.title || 'this podcast',
    });
  };

  const confirmDelete = async () => {
    try {
      await deletePodcast(deleteDialog.podcastId);
      toast.success('Podcast deleted successfully');
      fetchPodcasts();
    } catch (error) {
      console.error('Error deleting podcast:', error);
      toast.error('Failed to delete podcast');
    } finally {
      setDeleteDialog({ isOpen: false, podcastId: null, title: '' });
    }
  };

  const cancelDelete = () => {
    setDeleteDialog({ isOpen: false, podcastId: null, title: '' });
  };

  // Handle export
  const handleExport = () => {
    const dataStr = JSON.stringify(podcasts, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `podcasts-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Podcasts exported successfully');
  };

  // Calculate stats
  const stats = {
    total: podcasts.length,
    published: podcasts.filter(p => p.status === 'published').length,
    drafts: podcasts.filter(p => p.status === 'draft').length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={fetchPodcasts}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Podcasts</h1>
          <p className="text-gray-600 mt-1">Create, edit, and manage all podcast episodes</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <Download size={18} />
            Export
          </button>
          <Link
            to="/admin/podcasts/create"
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            Add Podcast
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Total Episodes</p>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Published</p>
          <p className="text-3xl font-bold text-green-600">{stats.published}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Drafts</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.drafts}</p>
        </div>
      </div>

      {/* Podcasts Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {podcasts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No podcasts yet</p>
            <Link
              to="/admin/podcasts/create"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              <Plus size={20} />
              Add Your First Podcast
            </Link>
          </div>
        ) : (
          <PodcastsTable podcasts={podcasts} onDelete={handleDelete} />
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Delete Podcast"
        message={`Are you sure you want to delete "${deleteDialog.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        variant="danger"
      />
    </div>
  );
};

export default ManagePodcasts;

