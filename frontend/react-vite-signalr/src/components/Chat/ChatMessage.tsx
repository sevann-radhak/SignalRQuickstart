import type { ChatMessage as ChatMessageType } from '../../types/signalR.types';

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  return (
    <div className="chat-message">
      <div className="chat-message-header">
        <strong>{message.user}</strong>
        {message.timestamp && (
          <span className="chat-message-time">
            {message.timestamp.toLocaleTimeString()}
          </span>
        )}
      </div>
      <div className="chat-message-content">{message.message}</div>
    </div>
  );
};

