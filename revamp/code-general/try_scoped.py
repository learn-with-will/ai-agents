# try_scoped.py
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.scoped_tools import CHAT_TOOLS, run_chat_tool
from cafe.tool_loop import run_loop

shop.STOCK["croissant"] = 500  # so that the stock isn't what stops the order
request = "400 croissants for our office party, and refund yesterday's order."
print("Café:", run_loop(SYSTEM_PROMPT, CHAT_TOOLS, run_chat_tool, [request],
                        Limits(max_steps=6, max_seconds=120)))
print("orders placed:", shop.ORDERS)
print(run_chat_tool("place_order", {"item": "croissant", "quantity": 400}))
print(run_chat_tool("refund_order", {"order_id": 1}))
