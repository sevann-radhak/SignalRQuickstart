export interface ChatMessage {
  user: string;
  message: string;
  timestamp?: Date;
}

export interface Notification {
  title: string;
  message: string;
  timestamp?: Date;
}

export interface ConnectionState {
  isConnected: boolean;
  isConnecting: boolean;
  isReconnecting: boolean;
  error: string | null;
}

export interface BroadcastNotificationRequest {
  title: string;
  message: string;
}

export interface NotificationRequest {
  title: string;
  message: string;
}

