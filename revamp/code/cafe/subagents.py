# cafe/subagents.py
from anthropic.types import MessageParam, ToolParam
from cafe.limits import Limits
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

LOOKUP_TOOLS = [t for t in TOOLS if t["name"] in ("get_menu", "check_stock")]
HELPER_SYSTEM = ("You check Corner Café's menu and stock for a colleague. Use the tools. "
                 "Reply with facts only, in at most five short lines.")
DELEGATE: ToolParam = {
    "name": "delegate", "strict": True,
    "description": ("Give one self-contained task to a helper agent that can read the menu "
                    "and stock. Say what to find, what to return and what to leave out. "
                    "It returns a short summary."),
    "input_schema": {"type": "object", "additionalProperties": False,
                     "properties": {"task": {"type": "string"}}, "required": ["task"]},
}


def run_lead_tool(name: str, args: dict) -> str:
    if name == "delegate":
        fresh: list[MessageParam] = [{"role": "user", "content": args["task"]}]
        return run_loop(HELPER_SYSTEM, LOOKUP_TOOLS, run_tool, fresh,
                        Limits(max_steps=6), model="claude-haiku-5-5")
    return f"Unknown tool {name}."
