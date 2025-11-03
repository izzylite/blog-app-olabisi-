import { useState } from 'react';
import { Trash2, Search, MessageSquare, Mail } from 'lucide-react';
import { format } from 'date-fns';
import Pagination from '../common/Pagination';
import PropTypes from 'prop-types';
import ConfirmDialog from './ConfirmDialog';

/**
 * CommentsTable Component
 *
 * Displays all comments with email search and delete functionality
 * No approval workflow - comments are automatically published
 */
export default function CommentsTable({ comments, onDelete }) {
  const [emailSearch, setEmailSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, commentId: null });
  const [isDeleting, setIsDeleting] = useState(false);

  // Filter comments by email only
  const filteredComments = comments.filter((comment) => {
    if (!emailSearch.trim()) return true;
    return comment.author_email.toLowerCase().includes(emailSearch.toLowerCase());
  });

  const totalPages = Math.ceil(filteredComments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedComments = filteredComments.slice(startIndex, startIndex + itemsPerPage);

  const handleConfirmDelete = async () => {
    try {
      setIsDeleting(true);
      await onDelete(deleteConfirm.commentId);
      setDeleteConfirm({ isOpen: false, commentId: null });
    } catch (error) {
      console.error('Error deleting comment:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, commentId: null });
  };

  return (
    <div className="space-y-4">
      {/* Email Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="email"
            value={emailSearch}
            onChange={(e) => {
              setEmailSearch(e.target.value);
              setCurrentPage(1); // Reset to first page on search
            }}
            placeholder="Search by email address..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        {emailSearch && (
          <button
            onClick={() => {
              setEmailSearch('');
              setCurrentPage(1);
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Comments List */}
      <div className="space-y-3">
        {paginatedComments.map((comment) => (
          <div key={comment.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                  {comment.author_name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 mb-1">{comment.author_name}</h4>
                  <p className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                    <Mail size={14} />
                    {comment.author_email}
                  </p>
                  {comment.post_title && (
                    <p className="text-sm text-gray-500">
                      On: <span className="font-medium">{comment.post_title}</span>
                    </p>
                  )}
                </div>
              </div>
              <span className="text-xs text-gray-500 flex-shrink-0">
                {comment.created_at
                  ? format(new Date(comment.created_at), 'MMM d, yyyy h:mm a')
                  : 'N/A'}
              </span>
            </div>

            <p className="text-gray-700 mb-4 pl-13">{comment.content}</p>

            <div className="flex gap-2 pl-13">
              <button
                onClick={() => setDeleteConfirm({ isOpen: true, commentId: comment.id })}
                className="px-3 py-1.5 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm flex items-center gap-2"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Empty State */}
      {filteredComments.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">
            {emailSearch ? 'No comments found for this email address' : 'No comments yet'}
          </p>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Comment"
        message="Are you sure you want to delete this comment? This action cannot be undone."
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

CommentsTable.propTypes = {
  comments: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      author_name: PropTypes.string.isRequired,
      author_email: PropTypes.string.isRequired,
      content: PropTypes.string.isRequired,
      post_title: PropTypes.string,
      created_at: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.instanceOf(Date),
        PropTypes.object,
      ]),
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired,
};
