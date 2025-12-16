import type { Notification } from '../../types/signalR.types';

interface NotificationItemProps {
  notification: Notification;
}

export const NotificationItem = ({ notification }: NotificationItemProps) => {
  return (
    <div className="notification-item">
      <div className="notification-header">
        <strong>{notification.title}</strong>
        {notification.timestamp && (
          <span className="notification-time">
            {notification.timestamp.toLocaleTimeString()}
          </span>
        )}
      </div>
      <div className="notification-content">{notification.message}</div>
    </div>
  );
};

