# cafe/approval.py
from collections.abc import Callable
from typing import Any
from cafe.tool_loop import RunTool
from cafe.tools import tool

SUPPLIER_ORDERS: list[dict[str, Any]] = []  # stands in for the supplier's inbox
ORDER_FROM_SUPPLIER = tool(
    "order_from_supplier",
    "Order catering items from the café's supplier for delivery on Friday. "
    "A member of staff must approve every supplier order.",
    item={"type": "string", "description": "A catering menu item."},
    quantity={"type": "integer", "description": "How many portions."})
RISKY = {"order_from_supplier"}  # a person must approve each of these calls


def order_from_supplier(item: str, quantity: int) -> str:
    SUPPLIER_ORDERS.append({"item": item, "quantity": quantity})
    return f"Sent to the supplier: {quantity} x {item}."


def with_approval(run_tool: RunTool, ask: Callable[[str], str] = input) -> RunTool:
    def guarded(name: str, args: dict[str, Any]) -> str:
        if name not in RISKY:
            return run_tool(name, args)
        answer = ask(f"Approve {name}({args})? [y/N] ")
        if answer.strip().lower() == "y":
            return run_tool(name, args)
        return (f"A member of staff said no to {name}({args}). Don't try again. "
                "Say that somebody will follow up.")

    return guarded
