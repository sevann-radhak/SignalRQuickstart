import { useState, useEffect, useCallback } from 'react';
import type { HubConnection } from '@microsoft/signalr';
import { createNotificationHubConnection } from '../services/signalRService';
import { useSignalRConnection } from './useSignalRConnection';
import type { Notification } from '../types/signalR.types';

interface UseNotificationHubReturn {
  notifications: Notification[];
  connectionState: ReturnType<typeof useSignalRConnection>;
  joinGroup: (groupName: string) => Promise<void>;
  clearNotifications: () => void;
}

export const useNotificationHub = (): UseNotificationHubReturn => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [connection, setConnection] = useState<HubConnection | null>(null);

  useEffect(() => {
    const newConnection = createNotificationHubConnection();
    setConnection(newConnection);
    return () => {
      if (newConnection) {
        void newConnection.stop();
      }
    };
  }, []);

  const connectionState = useSignalRConnection({
    connection,
  });

  useEffect(() => {
    if (!connection) {
      return;
    }

    const handleReceiveNotification = (title: string, message: string): void => {
      setNotifications((prev) => [...prev, { title, message, timestamp: new Date() }]);
    };

    connection.on('ReceiveNotification', handleReceiveNotification);

    return () => {
      connection.off('ReceiveNotification', handleReceiveNotification);
    };
  }, [connection]);

  const joinGroup = useCallback(async (groupName: string): Promise<void> => {
    if (!connection || connection.state !== 'Connected') {
      throw new Error('Connection is not established');
    }

    await connection.invoke('JoinNotificationGroup', groupName);
  }, [connection]);

  const clearNotifications = useCallback((): void => {
    setNotifications([]);
  }, []);

  return {
    notifications,
    connectionState,
    joinGroup,
    clearNotifications,
  };
};

