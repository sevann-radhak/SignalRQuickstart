using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalR.Demo.Api.Hubs;
using SignalR.Demo.Api.Models;

namespace SignalR.Demo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NotificationsController : ControllerBase
{
    private readonly IHubContext<NotificationHub> _hubContext;
    private readonly ILogger<NotificationsController> _logger;

    public NotificationsController(
        IHubContext<NotificationHub> hubContext,
        ILogger<NotificationsController> logger)
    {
        _hubContext = hubContext;
        _logger = logger;
    }

    [HttpPost("broadcast")]
    public async Task<IActionResult> SendBroadcastNotification([FromBody] BroadcastNotificationRequest request)
    {
        await _hubContext.Clients.All.SendAsync("ReceiveNotification", request.Title, request.Message);
        
        _logger.LogInformation("Broadcast notification sent: {Title}", request.Title);
        
        return Ok(new { message = "Notification sent to all clients" });
    }

    [HttpPost("user/{userId}")]
    public async Task<IActionResult> SendUserNotification(string userId, [FromBody] NotificationRequest request)
    {
        await _hubContext.Clients.User(userId).SendAsync("ReceiveNotification", request.Title, request.Message);
        
        _logger.LogInformation("Notification sent to user {UserId}: {Title}", userId, request.Title);
        
        return Ok(new { message = $"Notification sent to user {userId}" });
    }

    [HttpPost("group/{groupName}")]
    public async Task<IActionResult> SendGroupNotification(string groupName, [FromBody] NotificationRequest request)
    {
        await _hubContext.Clients.Group(groupName).SendAsync("ReceiveNotification", request.Title, request.Message);
        
        _logger.LogInformation("Notification sent to group {GroupName}: {Title}", groupName, request.Title);
        
        return Ok(new { message = $"Notification sent to group {groupName}" });
    }
}
