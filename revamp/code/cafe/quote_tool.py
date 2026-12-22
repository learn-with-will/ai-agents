# cafe/quote_tool.py
from typing import Any
from cafe.catering import catering_menu
from cafe.planner import PLANNER_TOOLS
from cafe.quote_check import check_quote
from cafe.tools import tool

LINE = {"type": "object", "additionalProperties": False, "required": ["item", "quantity"],
        "properties": {"item": {"type": "string"}, "quantity": {"type": "integer"}}}
CHECK_QUOTE = tool(
    "check_quote",
    "Check a catering quote before showing it to the customer: items, stock, enough mains "
    "and vegan mains, and the total. Returns OK or the problems.",
    lines={"type": "array", "items": LINE, "description": "The items of the quote."},
    guests={"type": "integer", "description": "All guests."},
    vegan_guests={"type": "integer", "description": "How many of them are vegan."},
    total={"type": "number", "description": "Total in euros."})
CHECK_TOOLS = [PLANNER_TOOLS[1], CHECK_QUOTE]
CHECK_SYSTEM = """\
You price catering orders for Corner Café. Before you show a quote to the customer,
call check_quote with it. If check_quote reports problems, fix them and check again.
Show the customer only a quote that check_quote has passed. If it still fails after
two fixes, say a member of staff will confirm the price."""


def run_check_tool(name: str, args: dict[str, Any]) -> str:
    return catering_menu() if name == "catering_menu" else check_quote(**args)
