import { useState } from 'react';
import PropTypes from 'prop-types';
import { Trash2, Search, Mail, Download } from 'lucide-react';
import { format } from 'date-fns';
import Badge from '../common/Badge';
import Pagination from '../common/Pagination';
import ConfirmDialog from './ConfirmDialog';

/**
 * SubscribersTable Component
 *
 * Displays newsletter subscribers with search, filter, and export functionality
 */
export default function SubscribersTable({ subscribers, onDelete, onExport }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, subscriberId: null, email: null });
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredSubscribers = subscribers.filter((sub) => {
    const matchesSearch =
      sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredSubscribers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSubscribers = filteredSubscribers.slice(startIndex, startIndex + itemsPerPage);

  const handleConfirmDelete = async () => {
    try {
      setIsDeleting(true);
      await onDelete(deleteConfirm.subscriberId);
      setDeleteConfirm({ isOpen: false, subscriberId: null, email: null });
    } catch (error) {
      console.error('Error deleting subscriber:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, subscriberId: null, email: null });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search subscribers..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="unsubscribed">Unsubscribed</option>
        </select>

        <button
          onClick={onExport}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Subscriber
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Source
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Subscribed Date
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedSubscribers.map((subscriber) => (
              <tr key={subscriber.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4">
                  <div>
                    <p className="font-medium text-gray-900">{subscriber.name || 'Anonymous'}</p>
                    <p className="text-sm text-gray-500">{subscriber.email}</p>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-900">
                  {subscriber.source}
                </td>
                <td className="px-4 py-4">
                  <Badge variant={subscriber.status === 'active' ? 'success' : 'default'}>
                    {subscriber.status}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-sm text-gray-500">
                  {subscriber.subscribed_at
                    ? format(new Date(subscriber.subscribed_at), 'MMM d, yyyy')
                    : 'N/A'}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end">
                    <button
                      onClick={() => setDeleteConfirm({ isOpen: true, subscriberId: subscriber.id, email: subscriber.email })}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="Delete subscriber"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {filteredSubscribers.length === 0 && (
        <div className="text-center py-12">
          <Mail size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">
            {searchTerm || statusFilter !== 'all'
              ? 'No subscribers match your search'
              : 'No subscribers yet'}
          </p>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Subscriber"
        message={`Are you sure you want to delete ${deleteConfirm.email}? This action cannot be undone.`}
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

SubscribersTable.propTypes = {
  subscribers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      name: PropTypes.string,
      status: PropTypes.oneOf(['active', 'unsubscribed']).isRequired,
      source: PropTypes.string,
      subscribed_at: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.instanceOf(Date),
        PropTypes.object,
      ]),
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired,
  onExport: PropTypes.func.isRequired,
};
