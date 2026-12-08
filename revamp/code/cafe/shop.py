# cafe/shop.py
"""The café's shop: menu, today's stock and the orders taken so far."""

MENU = {
    "latte": 3.50,
    "flat white": 3.40,
    "tea": 2.20,
    "scone": 2.80,
    "croissant": 2.60,
}
STOCK = {"latte": 40, "flat white": 40, "tea": 60, "scone": 0, "croissant": 12}
ORDERS: list[dict] = []


def place(item: str, quantity: int) -> dict:
    STOCK[item] -= quantity
    order = {"id": len(ORDERS) + 1, "item": item, "quantity": quantity,
             "total": round(MENU[item] * quantity, 2)}
    ORDERS.append(order)
    return order
