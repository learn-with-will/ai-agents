"""Lesson 18.2: 'make that three' ordered five teas. Trace it, fix it, test the end state."""
import copy
import standin
from standin import thinking, tool, text
from cafe import shop, tracing
tracing.setup()
START = copy.deepcopy((shop.STOCK, shop.ORDERS))
standin.install([
    # before the fix: two turns
    [thinking(), tool("place_order", item="tea", quantity=2)],
    [thinking(), text("Two teas are ordered, €4.40.")],
    [thinking(), tool("place_order", item="tea", quantity=3)],
    [thinking(), text("Sure, three teas it is: €6.60.")],
    # after the fix: same two turns
    [thinking(), tool("place_order", item="tea", quantity=2)],
    [thinking(), text("Two teas are ordered, €4.40.")],
    [thinking(), tool("change_order", order_id=1, quantity=3)],
    [thinking(), text("Done: your order is now three teas, €6.60.")],
])
from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.traced_assistant import take_turn
from cafe.trace_tree import print_tree
from cafe.tracing import SPANS


def teas_ordered() -> int:
    return sum(o["quantity"] for o in shop.ORDERS if o["item"] == "tea")


def conversation(**kwargs) -> None:
    messages: list[MessageParam] = []
    for n, said in enumerate(["Two teas, please.", "Actually, make that three."], 1):
        messages.append({"role": "user", "content": said})
        take_turn(messages, Limits(max_steps=6), task_id=f"chat-7/turn-{n}", **kwargs)


conversation()
print_tree(SPANS.get_finished_spans())
print("Orders:", shop.ORDERS, "| teas ordered:", teas_ordered())
SPANS.clear()
shop.STOCK.clear(); shop.STOCK.update(copy.deepcopy(START[0])); shop.ORDERS.clear()
conversation(tools=TOOLS_V3, run=run_tool_v3)
print_tree(SPANS.get_finished_spans())
print("Orders:", shop.ORDERS, "| teas ordered:", teas_ordered())
print("tools offered after the fix:", [t["name"] for t in standin.LOG[-1]["tools"]])
