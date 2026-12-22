# cafe/tools.py
import json
from typing import Any
from cafe import shop
from cafe.model import Tool

ITEM = {"type": "string", "description": "A menu item, for example 'latte'."}


def tool(name: str, description: str, **inputs: Any) -> Tool:
    return {"name": name, "description": description, "parameters": {
        "type": "object", "properties": inputs, "required": list(inputs),
        "additionalProperties": False}}


TOOLS = [
    tool("get_menu", "List every item on today's menu with its price in euros."),
    tool("check_stock", "How many portions of one menu item are left today.", item=ITEM),
    tool("place_order", "Order a quantity of one menu item. Check stock first.", item=ITEM,
         quantity={"type": "integer", "description": "How many, 1 or more."}),
]


def run_tool(name: str, args: dict[str, Any]) -> str:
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
