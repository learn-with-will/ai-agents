# cafe/tools.py
import json
from anthropic.types import ToolParam
from cafe import shop

TOOLS: list[ToolParam] = [
    {"name": "get_menu", "description": "List every item on today's menu with its price in euros.",
     "input_schema": {"type": "object", "properties": {}}},
    {"name": "check_stock", "description": "How many portions of one menu item are left today.",
     "input_schema": {"type": "object", "properties": {"item": {"type": "string"}},
                      "required": ["item"]}},
    {"name": "place_order", "description": "Order a quantity of one menu item. Check stock first.",
     "input_schema": {"type": "object",
                      "properties": {"item": {"type": "string"}, "quantity": {"type": "integer"}},
                      "required": ["item", "quantity"]}},
]


def run_tool(name: str, args: dict) -> str:
    if name == "get_menu":
        return json.dumps(shop.MENU)
    item = args.get("item", "").lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu."
    if name == "check_stock":
        return f"{shop.STOCK[item]} {item} left."
    if name == "place_order":
        if args["quantity"] > shop.STOCK[item]:
            return f"Only {shop.STOCK[item]} {item} left."
        return json.dumps(shop.place(item, args["quantity"]))
    return f"Unknown tool {name}."
