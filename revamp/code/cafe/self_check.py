# cafe/self_check.py
from anthropic.types import ToolParam
from cafe.catering import catering_menu
from cafe.planner import PLANNER_TOOLS
from cafe.quote_check import check_quote
from cafe.quote_tool import CHECK_QUOTE

CHECK_TOOLS: list[ToolParam] = [PLANNER_TOOLS[1], CHECK_QUOTE]
CHECK_SYSTEM = """\
You price catering orders for Corner Café. Before you show a quote to the customer,
call check_quote with it. If check_quote reports problems, fix them and check again.
Show the customer only a quote that check_quote has passed. If it still fails after
two fixes, say a member of staff will confirm the price."""


def run_check_tool(name: str, args: dict) -> str:
    if name == "catering_menu":
        return catering_menu()
    if name == "check_quote":
        return check_quote(args["lines"], args["guests"], args["vegan_guests"], args["total"])
    return f"Unknown tool {name}."
