import standin
from standin import thinking, tool, text
from cafe import tracing
tracing.setup()
standin.install([
    [thinking(), tool("check_stock", item="latte"), tool("check_stock", item="scone")],
    [thinking(), tool("place_order", item="latte", quantity=2)],
    [thinking(), text("Two lattes are ordered, €7.00. Sorry, the scones are sold out today.")],
])
from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.traced_assistant import take_turn
from cafe.trace_tree import print_tree
from cafe.tracing import SPANS

messages: list[MessageParam] = [{"role": "user", "content": "Two lattes and a scone, please."}]
print(take_turn(messages, Limits(max_steps=8), task_id="order-0001"))
print_tree(SPANS.get_finished_spans())
