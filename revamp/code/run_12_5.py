import standin
from standin import thinking, tool, text
from anthropic.types import ToolParam
same = [thinking(), tool("check_stock", item="oat latte")]
standin.install([same, same, same, same, same,                      # before: 5 identical calls
                 same, same, same,                                   # after, with the guard
                 [thinking(), text("Sorry, we don't have an oat latte on the menu. Would a latte do?")]])
from cafe.limits import Limits
from cafe.repeat_guard import guard_repeats
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS
def unhelpful(name: str, args: dict) -> str:
    return "Error"
print("== before")
print(run_loop("You take orders for Corner Café.", TOOLS, unhelpful,
               [{"role": "user", "content": "An oat latte, please."}], Limits(max_steps=5)))
print("== after")
print(run_loop("You take orders for Corner Café.", TOOLS, guard_repeats(unhelpful),
               [{"role": "user", "content": "An oat latte, please."}], Limits(max_steps=5)))
