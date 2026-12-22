# try_circles.py
from cafe.assistant import SYSTEM
from cafe.limits import Limits
from cafe.model import Reply, ToolCall
from cafe.repeat_guard import guard_repeats
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS


class Stubborn:
    """A stand-in that repeats its call until a result tells it to stop."""

    def reply(self, system, messages, tools, schema=None) -> Reply:
        last = messages[-1]
        if isinstance(last, list) and "won't change" in last[0].output:
            return Reply("Sorry, we don't have an oat latte.", [], "answer", 400, 20, [])
        call = ToolCall("call_1", "check_stock", {"item": "oat latte"})
        return Reply("", [call], "tools", 400, 20, [])


def broken(name: str, args: dict) -> str:
    return "Error"


for title, run_tool in [("as it was", broken), ("with the guard", guard_repeats(broken))]:
    print(f"--- {title}")
    print(run_loop(SYSTEM, TOOLS, run_tool, ["An oat latte, please."], Limits(max_steps=5),
                   Stubborn()))
