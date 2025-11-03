import { useState, useEffect } from 'react';
import { MessageSquare, Trash2 } from 'lucide-react';
import CommentsTable from '../../components/admin/CommentsTable';
import { getAllComments, deleteComment } from '../../services/firebaseComments';
import { getDocuments } from '../../services/firebaseDatabase';
import { toast } from '../../utils/toast';
import Loader from '../../components/common/Loader';

/**
 * ManageComments Page
 *
 * Admin page for managing all blog comments
 * - View all comments across all posts
 * - Search comments by email
 * - Delete comments
 *
 * Note: No approval workflow - comments are automatically published
 */
export default function ManageComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load comments and enrich with post titles
  const loadComments = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all comments
      const allComments = await getAllComments();

      // Fetch all posts to get titles
      const posts = await getDocuments('blog_posts');
      const postTitles = {};
      posts.forEach((post) => {
        postTitles[post.id] = post.title;
      });

      // Enrich comments with post titles
      const enrichedComments = allComments.map((comment) => ({
        ...comment,
        post_title: postTitles[comment.post_id] || 'Unknown Post',
      }));

      setComments(enrichedComments);
    } catch (err) {
      console.error('Error loading comments:', err);
      setError('Failed to load comments. Please try again.');
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, []);

  // Handle delete comment
  const handleDelete = async (commentId) => {
    try {
      await deleteComment(commentId);
      setComments(comments.filter((c) => c.id !== commentId));
      toast.success('Comment deleted successfully');
    } catch (err) {
      console.error('Error deleting comment:', err);
      toast.error('Failed to delete comment');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader size="lg" text="Loading comments..." />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Comments</h1>
          <p className="text-gray-600 mt-1">View and manage blog comments</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadComments}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Manage Comments</h1>
        <p className="text-gray-600 mt-1">
          View and manage blog comments • Comments are automatically published
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Comments</p>
              <p className="text-3xl font-bold text-gray-900">{comments.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Unique Commenters</p>
              <p className="text-3xl font-bold text-gray-900">
                {new Set(comments.map((c) => c.author_email)).size}
              </p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Comments Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <CommentsTable comments={comments} onDelete={handleDelete} />
      </div>
    </div>
  );
}
