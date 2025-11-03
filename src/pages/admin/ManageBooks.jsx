import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Download } from 'lucide-react';
import { getAllBooks, deleteBook } from '../../services/firebaseBooks';
import { toast } from 'react-toastify';
import Loader from '../../components/common/Loader';
import BooksTable from '../../components/admin/BooksTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

/**
 * ManageBooks Component
 * 
 * Admin page for managing books
 */
const ManageBooks = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, bookId: null, title: '' });

  // Fetch books
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await getAllBooks();
      setBooks(data);
      setError(null);
    } catch (err) {
      console.error('Error loading books:', err);
      setError('Failed to load books');
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle delete
  const handleDelete = async (bookId) => {
    const book = books.find(b => b.id === bookId);
    setDeleteDialog({
      isOpen: true,
      bookId,
      title: book?.title || 'this book',
    });
  };

  const confirmDelete = async () => {
    try {
      await deleteBook(deleteDialog.bookId);
      toast.success('Book deleted successfully');
      setDeleteDialog({ isOpen: false, bookId: null, title: '' });
      fetchBooks(); // Refresh list
    } catch (err) {
      console.error('Error deleting book:', err);
      toast.error('Failed to delete book');
    }
  };

  const cancelDelete = () => {
    setDeleteDialog({ isOpen: false, bookId: null, title: '' });
  };

  // Handle edit
  const handleEdit = (bookId) => {
    navigate(`/admin/books/edit/${bookId}`);
  };

  // Handle export
  const handleExport = () => {
    const dataStr = JSON.stringify(books, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `books-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Books exported successfully');
  };

  // Calculate stats
  const stats = {
    total: books.length,
    published: books.filter(b => b.status === 'published').length,
    drafts: books.filter(b => b.status === 'draft').length,
    featured: books.filter(b => b.featured === true).length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Books</h1>
          <p className="text-gray-600 mt-1">Add and manage your published books</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <Link
            to="/admin/books/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Book</span>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Total Books</div>
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Published</div>
          <div className="text-2xl font-bold text-green-600">{stats.published}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Drafts</div>
          <div className="text-2xl font-bold text-gray-600">{stats.drafts}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Featured</div>
          <div className="text-2xl font-bold text-yellow-600">{stats.featured}</div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Books Table */}
      <BooksTable
        books={books}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Delete Book"
        message={`Are you sure you want to delete "${deleteDialog.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        variant="danger"
      />
    </div>
  );
};

export default ManageBooks;

