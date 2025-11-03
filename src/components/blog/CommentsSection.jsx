import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { MessageCircle } from 'lucide-react';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import Loader from '../common/Loader';
import { getCommentsByPostId } from '../../services/firebaseComments';

/**
 * CommentsSection Component
 * 
 * Complete comments section with form and list
 * 
 * @param {Object} props - Component props
 * @param {string} props.postId - Blog post ID
 */
const CommentsSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch comments
  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await getCommentsByPostId(postId);
      setComments(data);
      setError(null);
    } catch (err) {
      console.error('Error loading comments:', err);
      setError('Failed to load comments');
      setComments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) {
      fetchComments();
    }
  }, [postId]);

  // Handle new comment added
  const handleCommentAdded = () => {
    // Refresh comments to show the new one
    fetchComments();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
        <MessageCircle className="w-6 h-6 text-primary" />
        <h3 className="text-2xl font-bold text-text-primary">
          Comments ({comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-text-primary mb-4">
          Leave a Comment
        </h4>
        <CommentForm postId={postId} onCommentAdded={handleCommentAdded} />
      </div>

      {/* Comments List */}
      <div>
        <h4 className="text-lg font-semibold text-text-primary mb-4">
          {comments.length > 0 ? `${comments.length} Comment${comments.length !== 1 ? 's' : ''}` : 'Comments'}
        </h4>

        {loading && (
          <div className="flex justify-center py-8">
            <Loader size="md" />
          </div>
        )}

        {error && (
          <div className="text-center py-8 text-red-600">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && <CommentList comments={comments} />}
      </div>
    </div>
  );
};

CommentsSection.propTypes = {
  postId: PropTypes.string.isRequired,
};

export default CommentsSection;

