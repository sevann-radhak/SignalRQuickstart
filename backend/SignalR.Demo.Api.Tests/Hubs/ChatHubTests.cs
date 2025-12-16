using Microsoft.AspNetCore.SignalR;
using SignalR.Demo.Api.Hubs;

namespace SignalR.Demo.Api.Tests.Hubs;

public class ChatHubTests
{
    [Fact]
    public void ChatHub_ShouldInheritFromHub()
    {
        ChatHub hub = new();
        _ = Assert.IsAssignableFrom<Hub>(hub);
    }
}



