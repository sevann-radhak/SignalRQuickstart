import { useState } from 'react';
import { useNotificationHub } from '../../hooks/useNotificationHub';
import { NotificationItem } from './NotificationItem';
import {
  sendBroadcastNotification,
  sendUserNotification,
  sendGroupNotification,
} from '../../services/apiService';

export const NotificationComponent = () => {
  const { notifications, connectionState, joinGroup, clearNotifications } = useNotificationHub();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [userId, setUserId] = useState('user123');
  const [groupName, setGroupName] = useState('admins');

  const handleBroadcast = async (): Promise<void> => {
    if (!title.trim() || !message.trim()) {
      return;
    }

    try {
      await sendBroadcastNotification({ title, message });
      setTitle('');
      setMessage('');
      alert('Broadcast notification sent!');
    } catch (error) {
      console.error('Failed to send broadcast notification:', error);
      alert(`Failed to send notification: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleSendToUser = async (): Promise<void> => {
    if (!title.trim() || !message.trim() || !userId.trim()) {
      return;
    }

    try {
      await sendUserNotification(userId, { title, message });
      setTitle('');
      setMessage('');
      alert(`Notification sent to user: ${userId}`);
    } catch (error) {
      console.error('Failed to send user notification:', error);
      alert(`Failed to send notification: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleSendToGroup = async (): Promise<void> => {
    if (!title.trim() || !message.trim() || !groupName.trim()) {
      return;
    }

    try {
      await sendGroupNotification(groupName, { title, message });
      setTitle('');
      setMessage('');
      alert(`Notification sent to group: ${groupName}`);
    } catch (error) {
      console.error('Failed to send group notification:', error);
      alert(`Failed to send notification: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleJoinGroup = async (): Promise<void> => {
    if (!groupName.trim()) {
      return;
    }

    try {
      await joinGroup(groupName);
      alert(`Joined notification group: ${groupName}`);
    } catch (error) {
      console.error('Failed to join group:', error);
      alert(`Failed to join group: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const getConnectionStatus = (): string => {
    if (connectionState.isConnecting) {
      return 'Connecting...';
    }
    if (connectionState.isReconnecting) {
      return 'Reconnecting...';
    }
    if (connectionState.isConnected) {
      return 'Connected';
    }
    if (connectionState.error) {
      return `Error: ${connectionState.error}`;
    }
    return 'Disconnected';
  };

  return (
    <div className="notification-container">
      <div className="notification-header">
        <h2>Notification Hub</h2>
        <div className={`connection-status ${connectionState.isConnected ? 'connected' : 'disconnected'}`}>
          {getConnectionStatus()}
        </div>
      </div>

      <div className="notification-list">
        {notifications.length === 0 ? (
          <div className="no-notifications">No notifications yet.</div>
        ) : (
          <>
            <div className="notification-list-header">
              <span>Notifications ({notifications.length})</span>
              <button onClick={clearNotifications}>Clear All</button>
            </div>
            {notifications.map((notification, index) => (
              <NotificationItem key={index} notification={notification} />
            ))}
          </>
        )}
      </div>

      <div className="notification-controls">
        <div className="input-group">
          <label htmlFor="notificationTitle">Title:</label>
          <input
            id="notificationTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Notification title"
          />
        </div>

        <div className="input-group">
          <label htmlFor="notificationMessage">Message:</label>
          <input
            id="notificationMessage"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Notification message"
          />
        </div>

        <div className="button-group">
          <button onClick={handleBroadcast}>Send Broadcast</button>
        </div>

        <div className="input-group">
          <label htmlFor="userId">User ID:</label>
          <input
            id="userId"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="user123"
          />
        </div>

        <div className="button-group">
          <button onClick={handleSendToUser}>Send to User</button>
        </div>

        <div className="input-group">
          <label htmlFor="groupName">Group Name:</label>
          <input
            id="groupName"
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="admins"
          />
        </div>

        <div className="button-group">
          <button onClick={handleJoinGroup} disabled={!connectionState.isConnected}>
            Join Group
          </button>
          <button onClick={handleSendToGroup}>Send to Group</button>
        </div>
      </div>
    </div>
  );
};

