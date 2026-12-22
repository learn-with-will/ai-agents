# cafe/remote_claude.py
import os
import anthropic

reply = anthropic.Anthropic().beta.messages.create(
    model="claude-opus-5-6", max_tokens=16000, betas=["mcp-client-2025-11-20"],
    messages=[{"role": "user", "content": "How many croissants are left?"}],
    mcp_servers=[{
        "type": "url", "name": "cafe-inventory",
        "url": "https://inventory.cornercafe.example/mcp",
        "authorization_token": os.environ["INVENTORY_TOKEN"],
    }],
    tools=[{
        "type": "mcp_toolset", "mcp_server_name": "cafe-inventory",
        "default_config": {"enabled": False}, "configs": {"check_stock": {"enabled": True}},
    }],
)
print("".join(b.text for b in reply.content if b.type == "text"))
