# try_mcp_agent.py
import asyncio
from cafe.mcp_agent import ask

print(asyncio.run(ask("Which is running lower, scones or croissants?")))
