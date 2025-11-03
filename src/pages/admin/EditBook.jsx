import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { getBookById, updateBook } from '../../services/firebaseBooks';
import { toast } from 'react-toastify';
import ImageField from '../../components/admin/ImageField';
import Loader from '../../components/common/Loader';

/**
 * EditBook Component
 * 
 * Admin page for editing an existing book
 */
const EditBook = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cover_image: '',
    purchase_link: '',
    status: 'draft',
    featured: false,
  });
  const [errors, setErrors] = useState({});

  // Fetch book data
  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const book = await getBookById(id);
        setFormData({
          title: book.title || '',
          description: book.description || '',
          cover_image: book.cover_image || '',
          purchase_link: book.purchase_link || '',
          status: book.status || 'draft',
          featured: book.featured || false,
        });
      } catch (error) {
        console.error('Error fetching book:', error);
        toast.error('Failed to load book');
        navigate('/admin/books');
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id, navigate]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (formData.purchase_link && !isValidUrl(formData.purchase_link)) {
      newErrors.purchase_link = 'Please enter a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate URL
  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    try {
      setSaving(true);

      // Create book data
      const bookData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        cover_image: formData.cover_image || null,
        purchase_link: formData.purchase_link.trim(),
        status: formData.status,
        featured: formData.featured,
      };

      // Update book in Firebase
      await updateBook(id, bookData);

      toast.success('Book updated successfully!');
      navigate('/admin/books');
    } catch (error) {
      console.error('Error updating book:', error);
      toast.error('Failed to update book. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/admin/books')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Back to books"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Book</h1>
          <p className="text-gray-600 mt-1">Update book information</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter book title"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.description ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter book description"
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
        </div>

        {/* Cover Image */}
        <ImageField
          label="Cover Image"
          value={formData.cover_image}
          onChange={(url) => setFormData({ ...formData, cover_image: url })}
          helperText="Select or upload a cover image for your book (recommended: 400x600px)"
        />
        {errors.cover_image && (
          <p className="mt-1 text-sm text-red-600">{errors.cover_image}</p>
        )}

        {/* Purchase Link */}
        <div>
          <label htmlFor="purchase_link" className="block text-sm font-medium text-gray-700 mb-2">
            Purchase Link
          </label>
          <input
            type="url"
            id="purchase_link"
            name="purchase_link"
            value={formData.purchase_link}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.purchase_link ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="https://amazon.com/your-book"
          />
          {errors.purchase_link && (
            <p className="mt-1 text-sm text-red-600">{errors.purchase_link}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            Add a link where readers can purchase your book
          </p>
        </div>

        {/* Status */}
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <p className="mt-1 text-sm text-gray-500">
            Only published books will be visible on your website
          </p>
        </div>

        {/* Featured */}
        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            />
            <div>
              <span className="text-sm font-medium text-gray-700">Featured Book</span>
              <p className="text-sm text-gray-500">Display this book in the featured section on your website</p>
            </div>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={() => navigate('/admin/books')}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            disabled={saving}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <Loader size="sm" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBook;

