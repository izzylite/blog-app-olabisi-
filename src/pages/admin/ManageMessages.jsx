import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import {
  getContactMessages,
  markMessageAsRead,
  markMessageAsReplied,
  deleteContactMessage,
} from '../../services/firebaseContactMessages';
import { toast } from 'react-toastify';
import {
  Mail,
  MailOpen,
  Trash2,
  Eye,
  CheckCircle,
  Filter,
  Calendar,
} from 'lucide-react';
import { formatDate } from '../../services/utils/formatDate';

/**
 * ManageMessages Component
 *
 * Admin page for viewing and managing contact form submissions.
 *
 * Features:
 * - View all contact messages
 * - Filter by status (unread, read, replied)
 * - Mark as read/replied
 * - Delete messages
 * - View message details
 * - Email sender directly
 */
const ManageMessages = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, unread, read, replied
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);

  // Fetch messages
  const fetchMessages = async () => {
    try {
      setLoading(true);
      const status = filter === 'all' ? null : filter;
      const data = await getContactMessages({ status });
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [filter]);

  // Handle mark as read
  const handleMarkAsRead = async (messageId) => {
    try {
      await markMessageAsRead(messageId);
      toast.success('Message marked as read');
      fetchMessages();
    } catch (error) {
      console.error('Error marking message as read:', error);
      toast.error('Failed to mark message as read');
    }
  };

  // Handle mark as replied
  const handleMarkAsReplied = async (messageId) => {
    try {
      await markMessageAsReplied(messageId);
      toast.success('Message marked as replied');
      fetchMessages();
    } catch (error) {
      console.error('Error marking message as replied:', error);
      toast.error('Failed to mark message as replied');
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!messageToDelete) return;

    try {
      await deleteContactMessage(messageToDelete);
      toast.success('Message deleted successfully');
      setShowDeleteDialog(false);
      setMessageToDelete(null);
      if (selectedMessage?.id === messageToDelete) {
        setSelectedMessage(null);
      }
      fetchMessages();
    } catch (error) {
      console.error('Error deleting message:', error);
      toast.error('Failed to delete message');
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'unread':
        return 'bg-blue-100 text-blue-800';
      case 'read':
        return 'bg-yellow-100 text-yellow-800';
      case 'replied':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'unread':
        return <Mail className="w-4 h-4" />;
      case 'read':
        return <MailOpen className="w-4 h-4" />;
      case 'replied':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

  // Count messages by status
  const counts = {
    all: messages.length,
    unread: messages.filter((m) => m.status === 'unread').length,
    read: messages.filter((m) => m.status === 'read').length,
    replied: messages.filter((m) => m.status === 'replied').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Contact Messages</h1>
          <p className="text-text-secondary mt-1">
            Manage contact form submissions
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <Card>
        <div className="flex gap-2 overflow-x-auto">
          {[
            { key: 'all', label: 'All Messages', count: counts.all },
            { key: 'unread', label: 'Unread', count: counts.unread },
            { key: 'read', label: 'Read', count: counts.read },
            { key: 'replied', label: 'Replied', count: counts.replied },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                filter === tab.key
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </Card>

      {/* Messages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Messages List */}
        <div className="space-y-4">
          {messages.length === 0 ? (
            <Card padding="xl">
              <div className="text-center py-12">
                <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-text-secondary text-lg">No messages found</p>
              </div>
            </Card>
          ) : (
            messages.map((message) => (
              <Card
                key={message.id}
                padding="lg"
                className={`cursor-pointer transition-all ${
                  selectedMessage?.id === message.id
                    ? 'ring-2 ring-primary'
                    : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Status Badge */}
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          message.status
                        )}`}
                      >
                        {getStatusIcon(message.status)}
                        {message.status}
                      </span>
                    </div>

                    {/* Name & Email */}
                    <h3 className="font-bold text-text-primary truncate">
                      {message.name}
                    </h3>
                    <p className="text-sm text-text-secondary truncate">
                      {message.email}
                    </p>

                    {/* Subject */}
                    <p className="font-medium text-text-primary mt-2 truncate">
                      {message.subject}
                    </p>

                    {/* Date */}
                    <div className="flex items-center gap-1 text-xs text-text-secondary mt-2">
                      <Calendar className="w-3 h-3" />
                      {formatDate(message.createdAt)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMessage(message);
                      }}
                      className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      title="View details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMessageToDelete(message.id);
                        setShowDeleteDialog(true);
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Message Details */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          {selectedMessage ? (
            <Card padding="lg">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-text-primary">
                      {selectedMessage.subject}
                    </h2>
                    <p className="text-sm text-text-secondary mt-1">
                      {formatDate(selectedMessage.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      selectedMessage.status
                    )}`}
                  >
                    {getStatusIcon(selectedMessage.status)}
                    {selectedMessage.status}
                  </span>
                </div>

                <hr className="border-gray-200" />

                {/* Sender Info */}
                <div>
                  <p className="text-sm font-medium text-text-secondary mb-1">From:</p>
                  <p className="font-medium text-text-primary">{selectedMessage.name}</p>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="text-primary hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>

                {/* Message */}
                <div>
                  <p className="text-sm font-medium text-text-secondary mb-2">Message:</p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-text-primary whitespace-pre-wrap">
                      {selectedMessage.message}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 pt-4">
                  <Button
                    variant="primary"
                    fullWidth
                    leftIcon={<Mail className="w-4 h-4" />}
                    onClick={() => {
                      window.location.href = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`;
                      handleMarkAsReplied(selectedMessage.id);
                    }}
                  >
                    Reply via Email
                  </Button>

                  {selectedMessage.status === 'unread' && (
                    <Button
                      variant="secondary"
                      fullWidth
                      leftIcon={<MailOpen className="w-4 h-4" />}
                      onClick={() => handleMarkAsRead(selectedMessage.id)}
                    >
                      Mark as Read
                    </Button>
                  )}

                  {selectedMessage.status === 'read' && (
                    <Button
                      variant="secondary"
                      fullWidth
                      leftIcon={<CheckCircle className="w-4 h-4" />}
                      onClick={() => handleMarkAsReplied(selectedMessage.id)}
                    >
                      Mark as Replied
                    </Button>
                  )}

                  <Button
                    variant="danger"
                    fullWidth
                    leftIcon={<Trash2 className="w-4 h-4" />}
                    onClick={() => {
                      setMessageToDelete(selectedMessage.id);
                      setShowDeleteDialog(true);
                    }}
                  >
                    Delete Message
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card padding="xl">
              <div className="text-center py-12">
                <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-text-secondary">
                  Select a message to view details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false);
          setMessageToDelete(null);
        }}
        onConfirm={handleDelete}
        title="Delete Message"
        message="Are you sure you want to delete this message? This action cannot be undone."
        confirmText="Delete"
        confirmVariant="danger"
      />
    </div>
  );
};

export default ManageMessages;

