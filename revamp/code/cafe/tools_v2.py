# cafe/tools_v2.py (part 1 of 2)
from anthropic.types import ToolParam

SEARCH_MENU: ToolParam = {
    "name": "search_menu",
    "strict": True,
    "description": (
        "Find menu items by name and see each one's price and how many are left "
        "today. Use it before you name an item, quote a price or promise stock. "
        "An empty query lists the whole menu. It does not know ingredients or "
        "allergens, and it never changes anything."),
    "input_schema": {
        "type": "object",
        "properties": {"query": {
            "type": "string",
            "description": "Part of an item name, such as 'latte' or 'crois'. "
                           "Use '' to list everything."}},
        "required": ["query"], "additionalProperties": False},
}

PLACE_ORDER: ToolParam = {
    "name": "place_order",
    "strict": True,
    "description": (
        "Order one menu item for the customer. Call it only after the customer "
        "has clearly asked for this item and quantity, and after search_menu "
        "shows enough stock. For several items, call it once per item. It "
        "returns the order number and total, or an error that says what to fix."),
    "input_schema": {
        "type": "object",
        "properties": {
            "item": {"type": "string",
                     "description": "The exact item name from search_menu, e.g. 'flat white'."},
            "quantity": {"type": "integer", "description": "How many, 1 or more."}},
        "required": ["item", "quantity"], "additionalProperties": False},
}

TOOLS_V2: list[ToolParam] = [SEARCH_MENU, PLACE_ORDER]
