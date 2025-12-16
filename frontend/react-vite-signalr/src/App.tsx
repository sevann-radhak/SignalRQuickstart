import { ChatComponent } from './components/Chat/ChatComponent';
import { NotificationComponent } from './components/Notifications/NotificationComponent';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>SignalR Quickstart Demo</h1>
        <p>Real-time communication with ASP.NET Core SignalR</p>
      </header>

      <main className="app-main">
        <div className="app-section">
          <ChatComponent />
        </div>

        <div className="app-section">
          <NotificationComponent />
        </div>
      </main>
    </div>
  );
}

export default App;

