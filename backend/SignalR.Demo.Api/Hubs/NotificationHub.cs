using Microsoft.AspNetCore.SignalR;

namespace SignalR.Demo.Api.Hubs;

public class NotificationHub : Hub
{
    public async Task SendNotification(string title, string message)
    {
        await Clients.All.SendAsync("ReceiveNotification", title, message);
    }

    public async Task SendNotificationToUser(string userId, string title, string message)
    {
        await Clients.User(userId).SendAsync("ReceiveNotification", title, message);
    }

    public async Task JoinNotificationGroup(string groupName)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
    }

    public async Task SendNotificationToGroup(string groupName, string title, string message)
    {
        await Clients.Group(groupName).SendAsync("ReceiveNotification", title, message);
    }

    public override async Task OnConnectedAsync()
    {
        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        await base.OnDisconnectedAsync(exception);
    }
}

