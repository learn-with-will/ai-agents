"""Lesson 5.1 on the model in CAFE_MODEL, with a fresh shop for each request."""
from cafe import shop
from cafe.assistant import ask

START = dict(shop.STOCK)
for request in ["Two lattes and a scone, please."] * 3 + [
        "What's on the menu?", "A mocha, please.", "Fifty croissants.", "One tea."]:
    shop.STOCK.update(START)
    shop.ORDERS.clear()
    print(f"\n> {request}\n{ask(request)}\n  orders: {shop.ORDERS}")
