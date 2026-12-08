import standin
from standin import thinking, tool, text
from cafe import tracing
tracing.setup()
standin.install([
    # task 1: a normal order
    [thinking(), tool("check_stock", item="tea")], [thinking(), tool("place_order", item="tea", quantity=1)],
    [thinking(), text("One tea, €2.20.")],
    # task 2: a bad quantity type, then an answer
    [thinking(), tool("place_order", item="latte", quantity="two")], [thinking(), text("How many lattes?")],
    # task 3: keeps checking stock until the step limit
    [thinking(), tool("check_stock", item="scone")], [thinking(), tool("check_stock", item="scone")],
    [thinking(), tool("check_stock", item="scone")],
])
from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.monitoring import summary
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS
for n, said in enumerate(["A tea, please.", "Two lattes.", "Any scones?"], 1):
    messages: list[MessageParam] = [{"role": "user", "content": said}]
    take_turn(messages, Limits(max_steps=3), task_id=f"order-{n}")
print(summary(SPANS.get_finished_spans()))
