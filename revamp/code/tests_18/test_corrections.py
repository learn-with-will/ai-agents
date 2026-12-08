# tests/test_corrections.py
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.traced_assistant import take_turn


def test_make_that_three() -> None:
    messages: list[MessageParam] = []
    for said in ["Two teas, please.", "Actually, make that three."]:
        messages.append({"role": "user", "content": said})
        take_turn(messages, Limits(max_steps=6), task_id="test-make-that-three",
                  tools=TOOLS_V3, run=run_tool_v3)
    teas = sum(o["quantity"] for o in shop.ORDERS if o["item"] == "tea")
    assert teas == 3, f"{teas} teas ordered: {shop.ORDERS}"
