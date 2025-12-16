using Microsoft.AspNetCore.SignalR;
using SignalR.Demo.Api.Hubs;

namespace SignalR.Demo.Api.Tests.Hubs;

public class NotificationHubTests
{
    [Fact]
    public void NotificationHub_ShouldInheritFromHub()
    {
        NotificationHub hub = new();
        _ = Assert.IsAssignableFrom<Hub>(hub);
    }
}



