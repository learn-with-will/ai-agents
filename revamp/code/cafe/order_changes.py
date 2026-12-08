# cafe/order_changes.py
import json
from anthropic.types import ToolParam
from cafe import shop
from cafe.tools import TOOLS, run_tool

PLACE = ("Place a NEW order for one menu item. Every call adds an order; it never changes "
         "an earlier one. To correct an order already placed in this chat, use change_order.")
CHANGE_ORDER: ToolParam = {
    "name": "change_order", "strict": True,
    "description": ("Change the quantity of an order already placed in this chat, for example "
                    "when the customer says 'make that three'. Use the order's id."),
    "input_schema": {"type": "object", "additionalProperties": False,
                     "required": ["order_id", "quantity"],
                     "properties": {"order_id": {"type": "integer"},
                                    "quantity": {"type": "integer"}}},
}


def _clearer(tool: ToolParam) -> ToolParam:
    if tool["name"] != "place_order":
        return tool
    fixed = tool.copy()
    fixed["description"] = PLACE
    return fixed


TOOLS_V3: list[ToolParam] = [_clearer(t) for t in TOOLS] + [CHANGE_ORDER]


def run_tool_v3(name: str, args: dict) -> str:
    if name != "change_order":
        return run_tool(name, args)
    order = next((o for o in shop.ORDERS if o["id"] == args["order_id"]), None)
    if order is None:
        return f"No order {args['order_id']} in this chat."
    extra = args["quantity"] - order["quantity"]
    if args["quantity"] < 1 or extra > shop.STOCK[order["item"]]:
        return f"Can't change it to {args['quantity']}; {shop.STOCK[order['item']]} more left."
    shop.STOCK[order["item"]] -= extra
    order["quantity"] = args["quantity"]
    order["total"] = round(shop.MENU[order["item"]] * args["quantity"], 2)
    return json.dumps(order)
