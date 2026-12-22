# cafe/subagents.py
from typing import Any
from cafe.config import get_model
from cafe.limits import Limits
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool, tool

LOOKUP_TOOLS = [t for t in TOOLS if t["name"] in ("get_menu", "check_stock")]
HELPER_SYSTEM = ("You check Corner Café's menu and stock for a colleague. Call get_menu first: words "
                 "such as 'coffee' or 'pastry' are not item names. Then check the stock of every "
                 "item that fits. Reply with facts only, in at most five short lines.")
DELEGATE = tool(
    "delegate",
    "Give one self-contained task to a helper agent that can read the menu and stock. Say "
    "what to find, what to return and what to leave out. It returns a short summary.",
    task={"type": "string", "description": "The whole task. The helper sees nothing else."})


def run_lead_tool(name: str, args: dict[str, Any]) -> str:
    print("  [helper starts]", args["task"])
    return run_loop(HELPER_SYSTEM, LOOKUP_TOOLS, run_tool, [args["task"]],
                    Limits(max_steps=6, max_seconds=120), get_model(small=True))
