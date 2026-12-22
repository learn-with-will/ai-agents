# cafe/scoped_tools.py
from typing import Any
from cafe.tools import TOOLS, run_tool

MAX_PER_ORDER = 20  # the café's own rule: larger orders go through the staff
CHAT_TOOLS = TOOLS  # get_menu, check_stock, place_order; no refunds, no discounts
CHAT_TOOL_NAMES = {t["name"] for t in CHAT_TOOLS}


def run_chat_tool(name: str, args: dict[str, Any]) -> str:
    if name not in CHAT_TOOL_NAMES:
        return f"The tool '{name}' isn't available here."
    if name == "place_order" and args.get("quantity", 0) > MAX_PER_ORDER:
        return (f"Orders over {MAX_PER_ORDER} items go through the staff. "
                "Ask the customer to call the café.")
    return run_tool(name, args)
