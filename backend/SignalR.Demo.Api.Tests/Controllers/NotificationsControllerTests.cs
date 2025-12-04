using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.Extensions.Logging;
using Moq;
using SignalR.Demo.Api.Controllers;
using SignalR.Demo.Api.Hubs;
using SignalR.Demo.Api.Models;

namespace SignalR.Demo.Api.Tests.Controllers;

public class NotificationsControllerTests
{
    private readonly Mock<IHubContext<NotificationHub>> _mockHubContext;
    private readonly Mock<ILogger<NotificationsController>> _mockLogger;
    private readonly NotificationsController _controller;

    public NotificationsControllerTests()
    {
        _mockHubContext = new Mock<IHubContext<NotificationHub>>();
        _mockLogger = new Mock<ILogger<NotificationsController>>();
        _controller = new NotificationsController(_mockHubContext.Object, _mockLogger.Object);
    }

    [Fact]
    public void NotificationsController_ShouldInheritFromControllerBase()
    {
        _ = Assert.IsAssignableFrom<ControllerBase>(_controller);
    }

    [Fact]
    public async Task SendBroadcastNotification_ShouldReturnOk()
    {
        Mock<IHubClients> mockClients = new();
        Mock<IClientProxy> mockAll = new();

        _ = _mockHubContext.Setup(x => x.Clients).Returns(mockClients.Object);
        _ = mockClients.Setup(x => x.All).Returns(mockAll.Object);

        BroadcastNotificationRequest request = new("Test Title", "Test Message");

        IActionResult result = await _controller.SendBroadcastNotification(request);

        _ = Assert.IsType<OkObjectResult>(result);
        OkObjectResult? okResult = result as OkObjectResult;
        Assert.NotNull(okResult);
        mockClients.Verify(x => x.All, Times.Once);
    }

    [Fact]
    public async Task SendUserNotification_ShouldReturnOk()
    {
        Mock<IHubClients> mockClients = new();
        Mock<IClientProxy> mockUser = new();

        _ = _mockHubContext.Setup(x => x.Clients).Returns(mockClients.Object);
        _ = mockClients.Setup(x => x.User(It.IsAny<string>())).Returns(mockUser.Object);

        NotificationRequest request = new("Test Title", "Test Message");
        string userId = "user123";

        IActionResult result = await _controller.SendUserNotification(userId, request);

        _ = Assert.IsType<OkObjectResult>(result);
        OkObjectResult? okResult = result as OkObjectResult;
        Assert.NotNull(okResult);
        mockClients.Verify(x => x.User(userId), Times.Once);
    }

    [Fact]
    public async Task SendGroupNotification_ShouldReturnOk()
    {
        Mock<IHubClients> mockClients = new();
        Mock<IClientProxy> mockGroup = new();

        _ = _mockHubContext.Setup(x => x.Clients).Returns(mockClients.Object);
        _ = mockClients.Setup(x => x.Group(It.IsAny<string>())).Returns(mockGroup.Object);

        NotificationRequest request = new("Test Title", "Test Message");
        string groupName = "admins";

        IActionResult result = await _controller.SendGroupNotification(groupName, request);

        _ = Assert.IsType<OkObjectResult>(result);
        OkObjectResult? okResult = result as OkObjectResult;
        Assert.NotNull(okResult);
        mockClients.Verify(x => x.Group(groupName), Times.Once);
    }
}