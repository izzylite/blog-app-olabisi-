import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Check, Trash2, MessageSquare, Mail, CheckCheck, Inbox } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllRead,
} from '../../services/firebaseNotifications';
import { toast } from 'react-toastify';

/**
 * NotificationPopup Component
 * 
 * Displays a popup dialog with list of notifications
 * 
 * Features:
 * - List of notifications with icons
 * - Mark as read/unread
 * - Delete individual notifications
 * - Mark all as read
 * - Delete all read notifications
 * - Click notification to navigate to related page
 * - Real-time updates
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether popup is open
 * @param {Function} props.onClose - Close handler
 * @param {Array} props.notifications - Array of notification objects
 * 
 * @example
 * <NotificationPopup
 *   isOpen={isOpen}
 *   onClose={handleClose}
 *   notifications={notifications}
 * />
 */
const NotificationPopup = ({ isOpen, onClose, notifications }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Get icon based on notification type
  const getIcon = (type) => {
    switch (type) {
      case 'comment':
        return <MessageSquare size={20} className="text-blue-600" />;
      case 'subscriber':
        return <Mail size={20} className="text-green-600" />;
      case 'contact_message':
        return <Inbox size={20} className="text-purple-600" />;
      default:
        return <MessageSquare size={20} className="text-gray-600" />;
    }
  };

  // Handle notification click
  const handleNotificationClick = async (notification) => {
    try {
      // Mark as read if unread
      if (!notification.read) {
        await markAsRead(notification.id);
      }

      // Navigate to link
      if (notification.link) {
        navigate(notification.link);
        onClose();
      }
    } catch (error) {
      console.error('Error handling notification click:', error);
      toast.error('Failed to open notification');
    }
  };

  // Handle mark as read
  const handleMarkAsRead = async (e, notificationId) => {
    e.stopPropagation();
    try {
      await markAsRead(notificationId);
      toast.success('Marked as read');
    } catch (error) {
      console.error('Error marking as read:', error);
      toast.error('Failed to mark as read');
    }
  };

  // Handle delete
  const handleDelete = async (e, notificationId) => {
    e.stopPropagation();
    try {
      await deleteNotification(notificationId);
      toast.success('Notification deleted');
    } catch (error) {
      console.error('Error deleting notification:', error);
      toast.error('Failed to delete notification');
    }
  };

  // Handle mark all as read
  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) {
      toast.info('No unread notifications');
      return;
    }

    try {
      setLoading(true);
      await markAllAsRead();
      toast.success('All notifications marked as read');
    } catch (error) {
      console.error('Error marking all as read:', error);
      toast.error('Failed to mark all as read');
    } finally {
      setLoading(false);
    }
  };

  // Handle delete all read
  const handleDeleteAllRead = async () => {
    const readCount = notifications.filter((n) => n.read).length;
    
    if (readCount === 0) {
      toast.info('No read notifications to delete');
      return;
    }

    if (!window.confirm(`Delete ${readCount} read notification${readCount > 1 ? 's' : ''}?`)) {
      return;
    }

    try {
      setLoading(true);
      await deleteAllRead();
      toast.success('Read notifications deleted');
    } catch (error) {
      console.error('Error deleting read notifications:', error);
      toast.error('Failed to delete read notifications');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      {/* Popup */}
      <div className="fixed top-16 right-4 w-96 max-h-[600px] bg-white rounded-lg shadow-2xl border border-gray-200 z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-600">{unreadCount} unread</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Actions */}
        {notifications.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-200 bg-gray-50">
            <button
              onClick={handleMarkAllAsRead}
              disabled={loading || unreadCount === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-700 hover:text-primary hover:bg-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCheck size={16} />
              Mark all read
            </button>
            <button
              onClick={handleDeleteAllRead}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-700 hover:text-red-600 hover:bg-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 size={16} />
              Clear read
            </button>
          </div>
        )}

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <MessageSquare size={48} className="text-gray-300 mb-3" />
              <p className="text-sm">No notifications yet</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                    !notification.read ? 'bg-blue-50/50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {getIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-sm font-medium text-gray-900">
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-1.5" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500">
                        {notification.created_at &&
                          formatDistanceToNow(notification.created_at, { addSuffix: true })}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {!notification.read && (
                        <button
                          onClick={(e) => handleMarkAsRead(e, notification.id)}
                          className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                          title="Mark as read"
                        >
                          <Check size={16} />
                        </button>
                      )}
                      <button
                        onClick={(e) => handleDelete(e, notification.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationPopup;

