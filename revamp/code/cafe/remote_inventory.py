# cafe/remote_inventory.py
import os
import anthropic

client = anthropic.Anthropic()


def ask(request: str) -> str:
    response = client.beta.messages.create(
        model="claude-opus-5-5", max_tokens=16000,
        betas=["mcp-client-2025-11-20"],
        mcp_servers=[{
            "type": "url", "name": "cafe-inventory",
            "url": "https://inventory.cornercafe.example/mcp",
            "authorization_token": os.environ["INVENTORY_TOKEN"],
        }],
        tools=[{
            "type": "mcp_toolset", "mcp_server_name": "cafe-inventory",
            "default_config": {"enabled": False},
            "configs": {"check_stock": {"enabled": True}},
        }],
        messages=[{"role": "user", "content": request}],
    )
    return "".join(b.text for b in response.content if b.type == "text")
