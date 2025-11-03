import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../common/Button';
import { addComment } from '../../services/firebaseComments';
import { toast } from 'react-toastify';

/**
 * CommentForm Component
 * 
 * Simple form for users to submit comments on blog posts
 * 
 * @param {Object} props - Component props
 * @param {string} props.postId - Blog post ID
 * @param {Function} props.onCommentAdded - Callback after comment is added
 */
const CommentForm = ({ postId, onCommentAdded }) => {
  const [formData, setFormData] = useState({
    author_name: '',
    author_email: '',
    content: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.author_name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    if (!formData.author_email.trim()) {
      toast.error('Please enter your email');
      return;
    }

    if (!formData.content.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.author_email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setIsSubmitting(true);

      await addComment({
        post_id: postId,
        author_name: formData.author_name.trim(),
        author_email: formData.author_email.trim(),
        content: formData.content.trim(),
      });

      toast.success('Comment posted successfully!');

      // Reset form
      setFormData({
        author_name: '',
        author_email: '',
        content: '',
      });

      // Callback
      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
      toast.error('Failed to submit comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name Input */}
        <div>
          <label
            htmlFor="author_name"
            className="block text-sm font-medium text-text-primary mb-2"
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="author_name"
            name="author_name"
            value={formData.author_name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            disabled={isSubmitting}
          />
        </div>

        {/* Email Input */}
        <div>
          <label
            htmlFor="author_email"
            className="block text-sm font-medium text-text-primary mb-2"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="author_email"
            name="author_email"
            value={formData.author_email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* Comment Textarea */}
      <div>
        <label
          htmlFor="content"
          className="block text-sm font-medium text-text-primary mb-2"
        >
          Comment <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Share your thoughts..."
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
          disabled={isSubmitting}
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          loading={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Comment'}
        </Button>
      </div>

      {/* Privacy Notice */}
      <p className="text-xs text-text-secondary">
        Your email will not be published.
      </p>
    </form>
  );
};

CommentForm.propTypes = {
  postId: PropTypes.string.isRequired,
  onCommentAdded: PropTypes.func,
};

export default CommentForm;

