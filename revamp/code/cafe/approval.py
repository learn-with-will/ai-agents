# cafe/approval.py
import json
from collections.abc import Callable
from anthropic.types import ToolParam

RunTool = Callable[[str, dict], str]
Ask = Callable[[str], str]
SUPPLIER_ORDERS: list[dict] = []  # stands in for the supplier's inbox

ORDER_FROM_SUPPLIER: ToolParam = {
    "name": "order_from_supplier", "strict": True,
    "description": ("Order catering items from the café's supplier for delivery on Friday. "
                    "A member of staff must approve every supplier order."),
    "input_schema": {"type": "object", "additionalProperties": False,
                     "required": ["item", "quantity"],
                     "properties": {"item": {"type": "string"}, "quantity": {"type": "integer"}}},
}


def order_from_supplier(item: str, quantity: int) -> str:
    SUPPLIER_ORDERS.append({"item": item, "quantity": quantity})
    return json.dumps({"sent": True, "item": item, "quantity": quantity})
