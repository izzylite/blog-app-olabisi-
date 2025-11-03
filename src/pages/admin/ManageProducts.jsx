import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Download } from 'lucide-react';
import { getAllProducts, deleteProduct } from '../../services/firebaseProducts';
import { toast } from 'react-toastify';
import Loader from '../../components/common/Loader';
import ProductsTable from '../../components/admin/ProductsTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

/**
 * ManageProducts Component
 * 
 * Admin page for managing shop products
 */
const ManageProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, productId: null, name: '' });

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      console.error('Error loading products:', err);
      setError('Failed to load products');
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle delete
  const handleDelete = async (productId) => {
    const product = products.find(p => p.id === productId);
    setDeleteDialog({
      isOpen: true,
      productId,
      name: product?.name || 'this product',
    });
  };

  const confirmDelete = async () => {
    try {
      await deleteProduct(deleteDialog.productId);
      toast.success('Product deleted successfully');
      setDeleteDialog({ isOpen: false, productId: null, name: '' });
      fetchProducts(); // Refresh list
    } catch (err) {
      console.error('Error deleting product:', err);
      toast.error('Failed to delete product');
    }
  };

  const cancelDelete = () => {
    setDeleteDialog({ isOpen: false, productId: null, name: '' });
  };

  // Handle edit
  const handleEdit = (productId) => {
    navigate(`/admin/products/edit/${productId}`);
  };

  // Handle export
  const handleExport = () => {
    const dataStr = JSON.stringify(products, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `products-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Products exported successfully');
  };

  // Calculate stats
  const stats = {
    total: products.length,
    published: products.filter(p => p.status === 'published').length,
    drafts: products.filter(p => p.status === 'draft').length,
    inStock: products.filter(p => p.stock_status === 'in_stock').length,
    lowStock: products.filter(p => p.stock_status === 'low_stock').length,
    outOfStock: products.filter(p => p.stock_status === 'out_of_stock').length,
  };

  // Calculate category counts
  const categoryStats = {
    books: products.filter(p => p.category === 'books').length,
    apparel: products.filter(p => p.category === 'apparel').length,
    accessories: products.filter(p => p.category === 'accessories').length,
    digital: products.filter(p => p.category === 'digital').length,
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
          <h1 className="text-2xl font-bold text-gray-900">Manage Products</h1>
          <p className="text-gray-600 mt-1">Add and manage your shop products</p>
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
            to="/admin/products/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Total Products</div>
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Published</div>
          <div className="text-2xl font-bold text-green-600">{stats.published}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">In Stock</div>
          <div className="text-2xl font-bold text-green-600">{stats.inStock}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Low Stock</div>
          <div className="text-2xl font-bold text-orange-600">{stats.lowStock}</div>
        </div>
      </div>

      {/* Category Stats */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Products by Category</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-gray-600 mb-1">Books</div>
            <div className="text-lg font-semibold text-gray-900">{categoryStats.books}</div>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1">Apparel</div>
            <div className="text-lg font-semibold text-gray-900">{categoryStats.apparel}</div>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1">Accessories</div>
            <div className="text-lg font-semibold text-gray-900">{categoryStats.accessories}</div>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1">Digital</div>
            <div className="text-lg font-semibold text-gray-900">{categoryStats.digital}</div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
          <button
            onClick={fetchProducts}
            className="mt-2 text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Products Table */}
      <ProductsTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteDialog.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        variant="danger"
      />
    </div>
  );
};

export default ManageProducts;

