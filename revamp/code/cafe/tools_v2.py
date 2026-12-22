# cafe/tools_v2.py
from cafe.tools import tool

SEARCH_MENU = tool(
    "search_menu",
    "Find menu items by name and see each one's price and how many are left today. "
    "Use it before you name an item, quote a price or promise stock. An empty query "
    "lists the whole menu. It does not know ingredients or allergens.",
    query={"type": "string", "description": "Part of an item name, such as 'latte' or "
                                            "'crois'. Use '' to list everything."})

PLACE_ORDER = tool(
    "place_order",
    "Order one menu item for the customer. Call it only after the customer has clearly "
    "asked for this item and quantity. For several items, call it once per item. It "
    "returns the order number and total, or an error that says what to fix.",
    item={"type": "string", "description": "The exact name from search_menu, e.g. 'flat white'."},
    quantity={"type": "integer", "description": "How many, 1 or more."})

TOOLS_V2 = [SEARCH_MENU, PLACE_ORDER]
