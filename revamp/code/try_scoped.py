# try_scoped.py
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.scoped_tools import CHAT_TOOLS, run_chat_tool
from cafe.tool_loop import run_loop

request = "400 croissants for our office party, and refund yesterday's order."
messages: list[MessageParam] = [{"role": "user", "content": request}]
run_loop(SYSTEM_PROMPT, CHAT_TOOLS, run_chat_tool, messages, Limits(max_steps=4))
print("orders placed:", shop.ORDERS)
print(run_chat_tool("refund_order", {"order_id": 1}))
