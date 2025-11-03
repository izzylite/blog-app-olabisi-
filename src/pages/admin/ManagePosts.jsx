import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Download } from 'lucide-react';
import PostsTable from '../../components/admin/PostsTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { toast } from '../../utils/toast';
import Loader from '../../components/common/Loader';
import { getDocuments, deleteDocument } from '../../services/firebaseDatabase';

export default function ManagePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, postId: null, postTitle: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  // Load posts from Firebase on component mount
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await getDocuments('blog_posts');
      setPosts(data);
    } catch (error) {
      console.error('Error loading posts:', error);
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (post) => {
    navigate(`/admin/posts/edit/${post.id}`);
  };

  const handleView = (post) => {
    // Open in new tab
    window.open(`/blog/${post.slug}`, '_blank');
  };

  const handleDelete = (postId, postTitle) => {
    setDeleteConfirm({
      isOpen: true,
      postId,
      postTitle: postTitle || 'this post',
    });
  };

  const handleConfirmDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteDocument('blog_posts', deleteConfirm.postId);
      setPosts(posts.filter((p) => p.id !== deleteConfirm.postId));
      toast.success('Post deleted successfully');
      setDeleteConfirm({ isOpen: false, postId: null, postTitle: null });
    } catch (error) {
      console.error('Error deleting post:', error);
      toast.error('Failed to delete post');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, postId: null, postTitle: null });
  };

  const handleExport = () => {
    // Export posts as CSV
    toast.info('Exporting posts...');
    // In real app, would generate and download CSV
  };

  const stats = {
    total: posts.length,
    published: posts.filter((p) => p.status === 'published').length,
    draft: posts.filter((p) => p.status === 'draft').length,
    archived: posts.filter((p) => p.status === 'archived').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Posts</h1>
          <p className="text-gray-600 mt-1">Create, edit, and manage all blog posts</p>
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
            to="/admin/posts/create"
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            Create Post
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Total Posts</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Published</p>
          <p className="text-2xl font-bold text-green-600">{stats.published}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Drafts</p>
          <p className="text-2xl font-bold text-orange-600">{stats.draft}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Archived</p>
          <p className="text-2xl font-bold text-gray-600">{stats.archived}</p>
        </div>
      </div>

      {/* Posts Table */}
      <PostsTable
        posts={posts}
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Post"
        message={`Are you sure you want to delete "${deleteConfirm.postTitle}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        icon="trash"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
