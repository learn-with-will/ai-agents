# cafe/remote_gemini.py
import os
from google import genai

reply = genai.Client().interactions.create(
    model="gemini-helium", input="How many croissants are left?",
    tools=[{
        "type": "mcp_server", "name": "cafe_inventory",
        "url": "https://inventory.cornercafe.example/mcp",
        "headers": {"Authorization": f"Bearer {os.environ['INVENTORY_TOKEN']}"},
        "allowed_tools": [{"tools": ["check_stock"]}],
    }],
)
print(reply.output_text)
