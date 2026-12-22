# try_corrections.py
from cafe import shop
from cafe.model import Message
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.tools import TOOLS, run_tool
from cafe.trace_tree import print_tree
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

for title, tools, run in [("before", TOOLS, run_tool), ("after", TOOLS_V3, run_tool_v3)]:
    shop.ORDERS.clear()
    SPANS.clear()
    messages: list[Message] = []
    print(f"=== {title}")
    for said in ["Two teas, please.", "Actually, make that three."]:
        messages.append(said)
        print(f"You: {said}\nCafé: {take_turn(messages, 'teas', tools, run)}")
    print_tree(SPANS.get_finished_spans())
    print("teas ordered:", sum(o["quantity"] for o in shop.ORDERS if o["item"] == "tea"))
