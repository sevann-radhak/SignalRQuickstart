import { useState } from 'react';
import { useChatHub } from '../../hooks/useChatHub';
import { ChatMessage } from './ChatMessage';

export const ChatComponent = () => {
  const { messages, connectionState, sendMessage, joinGroup, leaveGroup, sendMessageToGroup } =
    useChatHub();
  const [userName, setUserName] = useState('User');
  const [messageInput, setMessageInput] = useState('');
  const [groupName, setGroupName] = useState('');

  const handleSendMessage = async (): Promise<void> => {
    if (!messageInput.trim()) {
      return;
    }

    try {
      await sendMessage(userName, messageInput);
      setMessageInput('');
    } catch (error) {
      console.error('Failed to send message:', error);
      alert(`Failed to send message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleJoinGroup = async (): Promise<void> => {
    if (!groupName.trim()) {
      return;
    }

    try {
      await joinGroup(groupName);
      alert(`Joined group: ${groupName}`);
    } catch (error) {
      console.error('Failed to join group:', error);
      alert(`Failed to join group: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleLeaveGroup = async (): Promise<void> => {
    if (!groupName.trim()) {
      return;
    }

    try {
      await leaveGroup(groupName);
      alert(`Left group: ${groupName}`);
    } catch (error) {
      console.error('Failed to leave group:', error);
      alert(`Failed to leave group: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleSendToGroup = async (): Promise<void> => {
    if (!groupName.trim() || !messageInput.trim()) {
      return;
    }

    try {
      await sendMessageToGroup(groupName, userName, messageInput);
      setMessageInput('');
    } catch (error) {
      console.error('Failed to send message to group:', error);
      alert(`Failed to send message to group: ${error instanceof Error ? error.message : 'Unknown error'}`);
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
    <div className="chat-container">
      <div className="chat-header">
        <h2>Chat Hub</h2>
        <div className={`connection-status ${connectionState.isConnected ? 'connected' : 'disconnected'}`}>
          {getConnectionStatus()}
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="no-messages">No messages yet. Start chatting!</div>
        ) : (
          messages.map((msg, index) => <ChatMessage key={index} message={msg} />)
        )}
      </div>

      <div className="chat-controls">
        <div className="input-group">
          <label htmlFor="userName">Your Name:</label>
          <input
            id="userName"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="input-group">
          <label htmlFor="messageInput">Message:</label>
          <input
            id="messageInput"
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                void handleSendMessage();
              }
            }}
            placeholder="Type a message..."
            disabled={!connectionState.isConnected}
          />
        </div>

        <div className="button-group">
          <button onClick={handleSendMessage} disabled={!connectionState.isConnected}>
            Send Message (Broadcast)
          </button>
        </div>

        <div className="input-group">
          <label htmlFor="groupName">Group Name:</label>
          <input
            id="groupName"
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Enter group name"
          />
        </div>

        <div className="button-group">
          <button onClick={handleJoinGroup} disabled={!connectionState.isConnected}>
            Join Group
          </button>
          <button onClick={handleLeaveGroup} disabled={!connectionState.isConnected}>
            Leave Group
          </button>
          <button onClick={handleSendToGroup} disabled={!connectionState.isConnected}>
            Send to Group
          </button>
        </div>
      </div>
    </div>
  );
};

