import PropTypes from 'prop-types';
import { User, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

/**
 * CommentList Component
 *
 * Displays a list of comments for a blog post
 * All comments are automatically published (no approval workflow)
 *
 * @param {Object} props - Component props
 * @param {Array} props.comments - Array of comment objects
 */
const CommentList = ({ comments = [] }) => {
  if (!comments || comments.length === 0) {
    return (
      <div className="text-center py-8 text-text-secondary">
        <p>No comments yet. Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <div
          key={comment.id}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          {/* Comment Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-primary" />
              </div>

              {/* Author Info */}
              <div>
                <h4 className="font-semibold text-text-primary">
                  {comment.author_name}
                </h4>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Calendar className="w-3.5 h-3.5" />
                  <time dateTime={comment.created_at?.toString?.() || comment.created_at}>
                    {formatDistanceToNow(
                      comment.created_at instanceof Date
                        ? comment.created_at
                        : new Date(comment.created_at),
                      { addSuffix: true }
                    )}
                  </time>
                </div>
              </div>
            </div>
          </div>

          {/* Comment Content */}
          <div className="text-text-secondary leading-relaxed pl-13">
            {comment.content}
          </div>
        </div>
      ))}
    </div>
  );
};

CommentList.propTypes = {
  comments: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      author_name: PropTypes.string.isRequired,
      content: PropTypes.string.isRequired,
      created_at: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.instanceOf(Date),
        PropTypes.object,
      ]),
    })
  ),
};

export default CommentList;

