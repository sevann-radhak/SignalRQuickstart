import * as signalR from '@microsoft/signalr';

const BACKEND_URL = 'http://localhost:5070';

export const createChatHubConnection = (): signalR.HubConnection => {
  return new signalR.HubConnectionBuilder()
    .withUrl(`${BACKEND_URL}/hubs/chat`)
    .withAutomaticReconnect()
    .build();
};

export const createNotificationHubConnection = (): signalR.HubConnection => {
  return new signalR.HubConnectionBuilder()
    .withUrl(`${BACKEND_URL}/hubs/notifications`)
    .withAutomaticReconnect()
    .build();
};

