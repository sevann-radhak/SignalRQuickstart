import { useState, useEffect, useCallback } from 'react';
import type { HubConnection } from '@microsoft/signalr';
import { createChatHubConnection } from '../services/signalRService';
import { useSignalRConnection } from './useSignalRConnection';
import type { ChatMessage } from '../types/signalR.types';

interface UseChatHubReturn {
  messages: ChatMessage[];
  connectionState: ReturnType<typeof useSignalRConnection>;
  sendMessage: (user: string, message: string) => Promise<void>;
  joinGroup: (groupName: string) => Promise<void>;
  leaveGroup: (groupName: string) => Promise<void>;
  sendMessageToGroup: (groupName: string, user: string, message: string) => Promise<void>;
  sendMessageToUser: (userId: string, user: string, message: string) => Promise<void>;
}

export const useChatHub = (): UseChatHubReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [connection, setConnection] = useState<HubConnection | null>(null);

  useEffect(() => {
    const newConnection = createChatHubConnection();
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

    const handleReceiveMessage = (user: string, message: string): void => {
      setMessages((prev) => [...prev, { user, message, timestamp: new Date() }]);
    };

    const handleUserConnected = (_connectionId: string): void => {
      // User connected event handled
    };

    const handleUserDisconnected = (_connectionId: string): void => {
      // User disconnected event handled
    };

    const handleUserJoined = (_connectionId: string, _groupName: string): void => {
      // User joined group event handled
    };

    const handleUserLeft = (_connectionId: string, _groupName: string): void => {
      // User left group event handled
    };

    connection.on('ReceiveMessage', handleReceiveMessage);
    connection.on('UserConnected', handleUserConnected);
    connection.on('UserDisconnected', handleUserDisconnected);
    connection.on('UserJoined', handleUserJoined);
    connection.on('UserLeft', handleUserLeft);

    return () => {
      connection.off('ReceiveMessage', handleReceiveMessage);
      connection.off('UserConnected', handleUserConnected);
      connection.off('UserDisconnected', handleUserDisconnected);
      connection.off('UserJoined', handleUserJoined);
      connection.off('UserLeft', handleUserLeft);
    };
  }, [connection]);

  const sendMessage = useCallback(async (user: string, message: string): Promise<void> => {
    if (!connection || connection.state !== 'Connected') {
      throw new Error('Connection is not established');
    }

    await connection.invoke('SendMessage', user, message);
  }, [connection]);

  const joinGroup = useCallback(async (groupName: string): Promise<void> => {
    if (!connection || connection.state !== 'Connected') {
      throw new Error('Connection is not established');
    }

    await connection.invoke('JoinGroup', groupName);
  }, [connection]);

  const leaveGroup = useCallback(async (groupName: string): Promise<void> => {
    if (!connection || connection.state !== 'Connected') {
      throw new Error('Connection is not established');
    }

    await connection.invoke('LeaveGroup', groupName);
  }, [connection]);

  const sendMessageToGroup = useCallback(
    async (groupName: string, user: string, message: string): Promise<void> => {
      if (!connection || connection.state !== 'Connected') {
        throw new Error('Connection is not established');
      }

      await connection.invoke('SendMessageToGroup', groupName, user, message);
    },
    [connection]
  );

  const sendMessageToUser = useCallback(
    async (userId: string, user: string, message: string): Promise<void> => {
      if (!connection || connection.state !== 'Connected') {
        throw new Error('Connection is not established');
      }

      await connection.invoke('SendMessageToUser', userId, user, message);
    },
    [connection]
  );

  return {
    messages,
    connectionState,
    sendMessage,
    joinGroup,
    leaveGroup,
    sendMessageToGroup,
    sendMessageToUser,
  };
};

