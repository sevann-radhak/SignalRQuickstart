# SignalR Quickstart Demo

A comprehensive demonstration of ASP.NET Core SignalR with React frontend, showcasing real-time bidirectional communication patterns.

## Overview

This project demonstrates SignalR implementation with:
- **Backend**: ASP.NET Core Web API with SignalR Hubs
- **Frontend**: React + TypeScript + Vite with SignalR client
- **Architecture**: Clean separation of concerns with layered architecture
- **Features**: Broadcast, groups, user-specific messaging, and REST API integration

## Project Structure

```
SignalRQuickstart/
├── backend/
│   ├── SignalR.Demo.Api/          # Main API project
│   │   ├── Hubs/                   # SignalR Hubs
│   │   ├── Controllers/            # REST API Controllers
│   │   ├── Models/                 # DTOs and data models
│   │   ├── Application/            # Business logic services
│   │   ├── Domain/                 # Domain entities
│   │   └── Infrastructure/         # Data access and external services
│   └── SignalR.Demo.Api.Tests/     # Unit tests (xUnit)
├── frontend/
│   └── react-vite-signalr/         # React + Vite + TypeScript
│       ├── src/
│       │   ├── components/         # React components
│       │   ├── hooks/             # Custom React hooks
│       │   ├── services/          # API and SignalR services
│       │   └── types/             # TypeScript type definitions
└── SignalR.Demo.sln               # Solution file
```

## Features Demonstrated

### SignalR Patterns
- **Broadcast**: Send messages to all connected clients
- **Groups**: Organize clients into groups for targeted messaging
- **User-specific**: Send messages to specific users
- **Connection lifecycle**: Handle connect/disconnect events
- **IHubContext**: Send messages from outside the Hub (Controllers/Services)

### Backend Features
- Two SignalR Hubs (ChatHub, NotificationHub)
- REST API endpoints that trigger SignalR notifications
- CORS configuration for frontend integration
- Swagger/OpenAPI documentation
- Unit tests with xUnit and Moq

### Frontend Features
- Real-time chat interface
- Real-time notifications
- Connection status indicators
- Group management UI
- Custom React hooks for SignalR
- TypeScript with strict type checking

## Prerequisites

### Backend
- .NET 9.0 SDK or later
- Visual Studio 2022, VS Code, or Rider (optional)

### Frontend
- Node.js 20.19+ or 22.12+
- npm or pnpm

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SignalRQuickstart
```

### 2. Start Backend

```bash
cd backend/SignalR.Demo.Api
dotnet restore
dotnet run
```

The backend will start on `http://localhost:5070`
- API: `http://localhost:5070/api`
- Swagger UI: `http://localhost:5070/swagger`
- ChatHub: `http://localhost:5070/hubs/chat`
- NotificationHub: `http://localhost:5070/hubs/notifications`

### 3. Start Frontend

Open a new terminal:

```bash
cd frontend/react-vite-signalr
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Open in Browser

Navigate to `http://localhost:5173` to see the application.

## Usage

### Chat Hub

1. **Send Broadcast Message**:
   - Enter your name and message
   - Click "Send Message (Broadcast)"
   - Message appears in all connected clients

2. **Join a Group**:
   - Enter a group name (e.g., "room1")
   - Click "Join Group"
   - Messages sent to the group will only reach members

3. **Send to Group**:
   - Join a group first
   - Enter message and click "Send to Group"
   - Only group members receive the message

### Notification Hub

1. **Send Broadcast Notification**:
   - Enter title and message
   - Click "Send Broadcast"
   - Notification appears in all connected clients

2. **Send to User**:
   - Enter user ID, title, and message
   - Click "Send to User"
   - Only that user receives the notification

3. **Send to Group**:
   - Join a notification group
   - Enter title, message, and group name
   - Click "Send to Group"
   - Only group members receive the notification

## Testing

### Run Backend Tests

```bash
cd backend/SignalR.Demo.Api.Tests
dotnet test
```

### Manual Testing

1. Open multiple browser tabs/windows
2. Test real-time message delivery
3. Test group functionality
4. Test connection resilience (stop/start backend)

See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed testing instructions.

## Architecture

### Backend Architecture

```
┌─────────────────────────────────────────┐
│         Controllers (REST API)          │
│  - NotificationsController              │
│  - Uses IHubContext to send messages   │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         SignalR Hubs                     │
│  - ChatHub                               │
│  - NotificationHub                       │
│  - Handle client connections             │
│  - Process hub method invocations        │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      SignalR Infrastructure              │
│  - Connection management                 │
│  - Message routing                       │
│  - Group management                      │
└──────────────────────────────────────────┘
```

### Frontend Architecture

```
┌─────────────────────────────────────────┐
│         Components (UI)                 │
│  - ChatComponent                         │
│  - NotificationComponent                 │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Custom Hooks                      │
│  - useChatHub                            │
│  - useNotificationHub                     │
│  - useSignalRConnection                  │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Services                         │
│  - signalRService (connection factory)   │
│  - apiService (REST API client)          │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      @microsoft/signalr                 │
│  - HubConnection                         │
│  - WebSocket/SSE/Long Polling            │
└──────────────────────────────────────────┘
```

## Key Concepts

### SignalR Hub

A Hub is a high-level pipeline that allows client and server to call methods on each other. In this project:

- **ChatHub**: Handles real-time chat communication
- **NotificationHub**: Handles real-time notifications

### IHubContext

`IHubContext<T>` allows sending messages to SignalR clients from outside the Hub class (e.g., from Controllers, Services, or Background Jobs).

### Connection States

- **Connecting**: Initial connection attempt
- **Connected**: Successfully connected
- **Reconnecting**: Automatic reconnection in progress
- **Disconnected**: Connection lost or stopped

## Technology Stack

### Backend
- **.NET 9.0**: Latest .NET framework
- **ASP.NET Core**: Web API framework
- **SignalR**: Real-time communication library
- **Swashbuckle.AspNetCore**: Swagger/OpenAPI documentation
- **xUnit**: Testing framework
- **Moq**: Mocking library

### Frontend
- **React 19**: UI library
- **TypeScript 5.9**: Type-safe JavaScript
- **Vite 7**: Build tool and dev server
- **@microsoft/signalr 10**: SignalR client library

## API Endpoints

### REST API (Swagger: `/swagger`)

- `POST /api/Notifications/broadcast` - Send notification to all clients
- `POST /api/Notifications/user/{userId}` - Send notification to specific user
- `POST /api/Notifications/group/{groupName}` - Send notification to group

### SignalR Hubs

- `/hubs/chat` - ChatHub endpoint
- `/hubs/notifications` - NotificationHub endpoint

## Development

### Backend Development

```bash
# Restore packages
dotnet restore

# Build
dotnet build

# Run
dotnet run --project backend/SignalR.Demo.Api

# Run tests
dotnet test
```

### Frontend Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Code Quality

- TypeScript strict mode enabled
- C# nullable reference types enabled
- Clean architecture principles
- Separation of concerns
- Custom hooks for reusability
- Proper error handling
- Unit tests included

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

SignalR automatically selects the best transport (WebSocket, Server-Sent Events, or Long Polling) based on browser capabilities.

## Troubleshooting

### Connection Issues

1. **Check backend is running**: Verify `http://localhost:5070` is accessible
2. **Check CORS**: Ensure frontend origin is allowed in backend CORS configuration
3. **Check browser console**: Look for WebSocket connection errors
4. **Verify URLs**: Check `signalRService.ts` has correct backend URL

### Common Issues

- **"Disconnected" status**: Backend not running or CORS misconfigured
- **Messages not appearing**: Check event handler registration
- **CORS errors**: Verify CORS policy in `Program.cs` includes frontend URL

## License

This is a demonstration project for educational purposes.

## Contributing

This is a demo project. Feel free to use it as a reference or starting point for your own SignalR implementations.

