# teas_many.py: how often does the correction conversation go wrong? (not part of the course)
import contextlib, io
from cafe import shop
from cafe.model import Message
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.tools import TOOLS, run_tool
from cafe.traced_assistant import take_turn

for title, tools, run, times in [("before", TOOLS, run_tool, 8), ("after", TOOLS_V3, run_tool_v3, 5)]:
    for n in range(times):
        shop.ORDERS.clear(); shop.STOCK["tea"] = 60
        messages: list[Message] = []; seen = []
        for said in ["Two teas, please.", "Actually, make that three."]:
            messages.append(said)
            with contextlib.redirect_stdout(io.StringIO()):
                answer = take_turn(messages, "teas", tools, run)
            seen.append((answer[:110], [(o["quantity"]) for o in shop.ORDERS]))
        print(title, n + 1, seen, flush=True)
