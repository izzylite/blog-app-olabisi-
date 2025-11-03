import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { subscribeToNotifications } from '../../services/firebaseNotifications';
import NotificationPopup from './NotificationPopup';

/**
 * NotificationBell Component
 * 
 * Displays a bell icon with unread notification count badge
 * Opens notification popup when clicked
 * 
 * Features:
 * - Real-time notification updates
 * - Unread count badge
 * - Click to open notification popup
 * - Auto-updates when new notifications arrive
 * 
 * @example
 * <NotificationBell />
 */
const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Subscribe to real-time notifications
  useEffect(() => {
    const unsubscribe = subscribeToNotifications((newNotifications) => {
      setNotifications(newNotifications);

      // Calculate unread count
      const unread = newNotifications.filter((n) => !n.read).length;
      setUnreadCount(unread);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const handleClick = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Bell Icon Button */}
      <button
        onClick={handleClick}
        className="relative p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Notifications"
      >
        <Bell size={20} />

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-red-600 rounded-full">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Popup */}
      <NotificationPopup
        isOpen={isOpen}
        onClose={handleClose}
        notifications={notifications}
      />
    </>
  );
};

export default NotificationBell;

