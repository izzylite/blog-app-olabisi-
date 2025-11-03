import { useState, useEffect } from 'react';
import { Mail, Users, UserX } from 'lucide-react';
import SubscribersTable from '../../components/admin/SubscribersTable';
import {
  getAllSubscribers,
  deleteSubscriber,
  downloadSubscribersCSV
} from '../../services/firebaseNewsletter';
import { toast } from '../../utils/toast';
import Loader from '../../components/common/Loader';

/**
 * ManageSubscribers Page
 *
 * Admin page for managing newsletter subscribers
 * - View all subscribers
 * - Search by email or name
 * - Filter by status (active/unsubscribed)
 * - Delete subscribers
 * - Export to CSV
 */
export default function ManageSubscribers() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load subscribers from Firebase
  const loadSubscribers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllSubscribers();
      setSubscribers(data);
    } catch (err) {
      console.error('Error loading subscribers:', err);
      setError('Failed to load subscribers. Please try again.');
      toast.error('Failed to load subscribers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubscribers();
  }, []);

  // Handle delete subscriber
  const handleDelete = async (subscriberId) => {
    try {
      await deleteSubscriber(subscriberId);
      setSubscribers(subscribers.filter((s) => s.id !== subscriberId));
      toast.success('Subscriber removed successfully');
    } catch (err) {
      console.error('Error deleting subscriber:', err);
      toast.error('Failed to delete subscriber');
    }
  };

  // Handle export to CSV
  const handleExport = () => {
    try {
      downloadSubscribersCSV(subscribers);
      toast.success('Subscribers exported successfully');
    } catch (err) {
      console.error('Error exporting subscribers:', err);
      toast.error('Failed to export subscribers');
    }
  };

  // Calculate stats
  const stats = {
    total: subscribers.length,
    active: subscribers.filter((s) => s.status === 'active').length,
    unsubscribed: subscribers.filter((s) => s.status === 'unsubscribed').length,
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader size="lg" text="Loading subscribers..." />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Newsletter Subscribers</h1>
          <p className="text-gray-600 mt-1">Manage your email list</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadSubscribers}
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
        <h1 className="text-3xl font-bold text-gray-900">Newsletter Subscribers</h1>
        <p className="text-gray-600 mt-1">Manage your email list and export data</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Subscribers</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active</p>
              <p className="text-3xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Unsubscribed</p>
              <p className="text-3xl font-bold text-gray-600">{stats.unsubscribed}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <UserX className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Subscribers Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <SubscribersTable
          subscribers={subscribers}
          onDelete={handleDelete}
          onExport={handleExport}
        />
      </div>
    </div>
  );
}
