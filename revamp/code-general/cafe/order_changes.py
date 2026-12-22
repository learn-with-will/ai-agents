# cafe/order_changes.py
import json
from typing import Any
from cafe import shop
from cafe.tools import TOOLS, run_tool, tool

PLACE = {**TOOLS[2], "description": (
    "Place a NEW order for one menu item. Every call adds an order and never changes an "
    "earlier one. To correct an order already placed in this chat, use change_order.")}
CHANGE_ORDER = tool(
    "change_order",
    "Set a new quantity for an order already placed in this chat, for example when the "
    "customer says 'make that three'. Never place a second order for a correction.",
    order_id={"type": "integer", "description": "The id that place_order returned."},
    quantity={"type": "integer", "description": "The new total quantity, 1 or more."})
TOOLS_V3 = [TOOLS[0], TOOLS[1], PLACE, CHANGE_ORDER]


def run_tool_v3(name: str, args: dict[str, Any]) -> str:
    if name != "change_order":
        return run_tool(name, args)
    order = next((o for o in shop.ORDERS if o["id"] == args["order_id"]), None)
    if order is None:
        return f"There is no order {args['order_id']} in this chat."
    extra = args["quantity"] - order["quantity"]
    if args["quantity"] < 1 or extra > shop.STOCK[order["item"]]:
        return f"Can't change it to {args['quantity']}. {shop.STOCK[order['item']]} more left."
    shop.STOCK[order["item"]] -= extra
    order["quantity"] = args["quantity"]
    order["total"] = round(shop.MENU[order["item"]] * args["quantity"], 2)
    return json.dumps(order)
