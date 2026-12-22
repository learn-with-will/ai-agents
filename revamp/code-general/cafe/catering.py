# cafe/catering.py
"""The café's catering menu: price per portion, whether it's vegan, portions for Friday."""
import json

CATERING = {
    "vegan wrap": {"price": 6.50, "vegan": True},
    "chicken sandwich": {"price": 6.00, "vegan": False},
    "cheese sandwich": {"price": 5.50, "vegan": False},
    "fruit cup": {"price": 3.00, "vegan": True},
    "lemonade": {"price": 2.50, "vegan": True},
}
MAINS = {"vegan wrap", "chicken sandwich", "cheese sandwich"}
FRIDAY_STOCK = {"vegan wrap": 6, "chicken sandwich": 30, "cheese sandwich": 20,
                "fruit cup": 50, "lemonade": 60}


def catering_menu() -> str:
    return json.dumps({name: {**info, "main": name in MAINS} for name, info in CATERING.items()})


def friday_stock(item: str) -> str:
    if item not in CATERING:
        return f"'{item}' is not on the catering menu. Items: {', '.join(CATERING)}."
    return f"{FRIDAY_STOCK[item]} portions of {item} can be ready on Friday."
