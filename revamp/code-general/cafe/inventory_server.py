# cafe/inventory_server.py
import json
import sys
from typing import Annotated
from pydantic import Field
from mcp.server import MCPServer
from mcp.types import ToolAnnotations
from cafe import shop

mcp = MCPServer("cafe-inventory")
Item = Annotated[str, Field(description="A menu item, for example 'latte'.")]


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
def check_stock(item: Item) -> str:
    """How many portions of one menu item are left today."""
    item = item.lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu. Items: {', '.join(shop.MENU)}."
    return f"{shop.STOCK[item]} {item} left."


@mcp.tool(annotations=ToolAnnotations(read_only_hint=False, destructive_hint=False))
def record_delivery(
    item: Item,
    quantity: Annotated[int, Field(description="How many portions arrived, 1 or more.")],
) -> str:
    """Add delivered portions of one menu item to today's stock. Staff use only."""
    item = item.lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu. Items: {', '.join(shop.MENU)}."
    if quantity < 1:
        return "The quantity must be 1 or more."
    shop.STOCK[item] += quantity
    print(f"delivery: {quantity} {item}", file=sys.stderr)  # logs go to stderr
    return f"{shop.STOCK[item]} {item} in stock now."


@mcp.resource("cafe://menu", mime_type="application/json")
def menu() -> str:
    """Today's menu: every item and its price in euros."""
    return json.dumps(shop.MENU)


@mcp.prompt()
def low_stock_report() -> str:
    """Ask for a list of the items that are running low."""
    return ("Check the stock of every item on the café's menu and list the ones "
            "with fewer than 10 portions left, lowest first.")


if __name__ == "__main__":
    mcp.run()  # stdio: the client starts this file and talks over stdin/stdout
