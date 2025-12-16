import { useEffect, useState, useRef } from 'react';
import type { HubConnection } from '@microsoft/signalr';
import type { ConnectionState } from '../types/signalR.types';

interface UseSignalRConnectionOptions {
  connection: HubConnection | null;
  onConnected?: () => void;
  onDisconnected?: () => void;
  onError?: (error: Error) => void;
}

export const useSignalRConnection = ({
  connection,
  onConnected,
  onDisconnected,
  onError,
}: UseSignalRConnectionOptions): ConnectionState => {
  const [state, setState] = useState<ConnectionState>({
    isConnected: false,
    isConnecting: false,
    isReconnecting: false,
    error: null,
  });

  const handlersRef = useRef({ onConnected, onDisconnected, onError });

  useEffect(() => {
    handlersRef.current = { onConnected, onDisconnected, onError };
  }, [onConnected, onDisconnected, onError]);

  useEffect(() => {
    if (!connection) {
      return;
    }

    const startConnection = async (): Promise<void> => {
      try {
        setState((prev) => ({ ...prev, isConnecting: true, error: null }));

        await connection.start();

        setState({
          isConnected: true,
          isConnecting: false,
          isReconnecting: false,
          error: null,
        });

        handlersRef.current.onConnected?.();
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Connection failed';
        setState({
          isConnected: false,
          isConnecting: false,
          isReconnecting: false,
          error: errorMessage,
        });
        handlersRef.current.onError?.(error instanceof Error ? error : new Error(errorMessage));
      }
    };

    const handleReconnecting = (): void => {
      setState((prev) => ({ ...prev, isReconnecting: true, isConnected: false }));
    };

    const handleReconnected = (): void => {
      setState({
        isConnected: true,
        isConnecting: false,
        isReconnecting: false,
        error: null,
      });
      handlersRef.current.onConnected?.();
    };

    const handleClose = (): void => {
      setState({
        isConnected: false,
        isConnecting: false,
        isReconnecting: false,
        error: null,
      });
      handlersRef.current.onDisconnected?.();
    };

    connection.onreconnecting(handleReconnecting);
    connection.onreconnected(handleReconnected);
    connection.onclose(handleClose);

    void startConnection();

    return () => {
      if (connection.state !== 'Disconnected') {
        void connection.stop();
      }
    };
  }, [connection]);

  return state;
};

