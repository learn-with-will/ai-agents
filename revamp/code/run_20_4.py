import time
import standin
from standin import error, text, tool, thinking
OVER = error(529, "overloaded_error", "Overloaded")
standin.install([
    OVER, OVER, [text("Two lattes coming up!")],            # 1: busy twice, then fine
    OVER, OVER, OVER, OVER, OVER,                           # 2: busy five times
    {"content": [], "stop_reason": "refusal"},              # 3: a refusal
])
from cafe.resilient import BUSY, reply
for label in ("busy twice", "busy five times", "refusal"):
    start, before = time.monotonic(), len(standin.LOG)
    msg = reply([{"role": "user", "content": "Two lattes, please."}])
    took = time.monotonic() - start
    if msg is None:
        outcome = BUSY
    elif msg.stop_reason == "refusal":
        outcome = "refusal: hand over to staff"
    else:
        outcome = "".join(b.text for b in msg.content if b.type == "text")
    print(f"{label}: {len(standin.LOG) - before} attempts, {took:.1f} s -> {outcome}")

from anthropic.types import ToolUseBlock
import os, tempfile; os.chdir(tempfile.mkdtemp())
from cafe.idempotent import orders_placed, run_tool_once
call = ToolUseBlock(type="tool_use", id="toolu_lunch_01", name="place_order",
                    input={"item": "latte", "quantity": 2})
print(run_tool_once(call))
print(run_tool_once(call))  # the same call again
print("orders in the shop:", orders_placed())
