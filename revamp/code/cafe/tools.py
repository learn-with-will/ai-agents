# cafe/tools.py
import json
from anthropic.types import ToolParam
from cafe import shop

ITEM = {"type": "string", "description": "A menu item, for example 'latte'."}

TOOLS: list[ToolParam] = [
    {"name": "get_menu", "strict": True,
     "description": "List every item on today's menu with its price in euros.",
     "input_schema": {"type": "object", "properties": {},
                      "additionalProperties": False}},
    {"name": "check_stock", "strict": True,
     "description": "How many portions of one menu item are left today.",
     "input_schema": {"type": "object", "properties": {"item": ITEM},
                      "required": ["item"], "additionalProperties": False}},
    {"name": "place_order", "strict": True,
     "description": "Order a quantity of one menu item. Check stock first.",
     "input_schema": {"type": "object",
                      "properties": {"item": ITEM, "quantity": {
                          "type": "integer", "description": "How many, 1 or more."}},
                      "required": ["item", "quantity"],
                      "additionalProperties": False}},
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
        if args["quantity"] < 1:
            return "The quantity must be 1 or more."
        if args["quantity"] > shop.STOCK[item]:
            return f"Only {shop.STOCK[item]} {item} left."
        return json.dumps(shop.place(item, args["quantity"]))
    return f"Unknown tool {name}."
