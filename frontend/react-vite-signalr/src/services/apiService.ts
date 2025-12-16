import type { BroadcastNotificationRequest, NotificationRequest } from '../types/signalR.types';

const API_BASE_URL = 'http://localhost:5070/api';

export const sendBroadcastNotification = async (request: BroadcastNotificationRequest): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/Notifications/broadcast`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to send broadcast notification: ${response.statusText}`);
  }
};

export const sendUserNotification = async (userId: string, request: NotificationRequest): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/Notifications/user/${userId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to send user notification: ${response.statusText}`);
  }
};

export const sendGroupNotification = async (groupName: string, request: NotificationRequest): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/Notifications/group/${groupName}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to send group notification: ${response.statusText}`);
  }
};

