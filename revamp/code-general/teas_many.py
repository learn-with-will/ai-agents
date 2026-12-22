# teas_many.py: how often does the correction conversation go wrong? (not part of the course)
import contextlib, io, sys
from cafe import shop
from cafe.model import Message
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.tools import TOOLS, run_tool
from cafe.trace_tree import print_tree
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

for title, tools, run, times in [("before", TOOLS, run_tool, 10), ("after", TOOLS_V3, run_tool_v3, 10)]:
    for n in range(times):
        shop.ORDERS.clear(); shop.STOCK["tea"] = 60; SPANS.clear()
        messages: list[Message] = []; log = io.StringIO()
        with contextlib.redirect_stdout(log):
            for said in ["Two teas, please.", "Actually, make that three."]:
                messages.append(said)
                print(f"You: {said}\nCafé: {take_turn(messages, 'teas', tools, run)}")
            print_tree(SPANS.get_finished_spans())
        teas = [o["quantity"] for o in shop.ORDERS if o["item"] == "tea"]
        print(f"##### {title} {n + 1} orders {teas}\n{log.getvalue()}", flush=True)
