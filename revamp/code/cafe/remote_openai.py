# cafe/remote_openai.py
import os
from openai import OpenAI

reply = OpenAI().responses.create(
    model="gpt-6.2-sol", input="How many croissants are left?",
    tools=[{
        "type": "mcp", "server_label": "cafe_inventory",
        "server_url": "https://inventory.cornercafe.example/mcp",
        "authorization": os.environ["INVENTORY_TOKEN"],
        "allowed_tools": ["check_stock"], "require_approval": "never",
    }],
)
print(reply.output_text)
