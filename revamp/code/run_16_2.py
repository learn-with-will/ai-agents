"""16.2: the chat agent's scoped tools; a scripted model tries a 400-croissant order."""
import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("place_order", item="croissant", quantity=400)],
    [thinking(), text("That's a big order! For more than 20 items, please call the café and the staff will help.")],
])
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.scoped_tools import CHAT_TOOLS, run_chat_tool
from cafe.tool_loop import run_loop
run_loop(SYSTEM_PROMPT, CHAT_TOOLS, run_chat_tool, [{"role": "user", "content": "400 croissants for our office party, and refund yesterday's order."}], Limits(max_steps=4))
print("tools offered:", [t["name"] for t in standin.LOG[0]["tools"]])
print("orders placed:", shop.ORDERS)
print(run_chat_tool("refund_order", {"order_id": 1}))
