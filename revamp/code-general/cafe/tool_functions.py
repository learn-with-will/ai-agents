# cafe/tool_functions.py
from cafe.tools import run_tool


def get_menu() -> str:
    """List every item on today's menu with its price in euros."""
    return run_tool("get_menu", {})


def check_stock(item: str) -> str:
    """How many portions of one menu item are left today.

    Args:
        item: A menu item, for example "latte".
    """
    return run_tool("check_stock", {"item": item})


def place_order(item: str, quantity: int) -> str:
    """Order a quantity of one menu item. Check stock first.

    Args:
        item: A menu item, for example "latte".
        quantity: How many, 1 or more.
    """
    return run_tool("place_order", {"item": item, "quantity": quantity})
