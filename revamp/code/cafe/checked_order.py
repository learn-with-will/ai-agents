# cafe/checked_order.py
from pydantic import ValidationError
from cafe import shop
from cafe.config import get_model
from cafe.model import Message
from cafe.order_model import Order
from cafe.read_order import INSTRUCTIONS


def problems_in(order: Order) -> list[str]:
    if not order.lines:
        return ["The order has no items."]
    problems = []
    for line in order.lines:
        item = line.item.lower()
        if item not in shop.MENU:
            problems.append(f"'{line.item}' is not on the menu ({', '.join(shop.MENU)}).")
        elif line.quantity > shop.STOCK[item]:
            problems.append(f"{line.quantity} {item} is more than the {shop.STOCK[item]} left.")
    return problems


def read_checked_order(message: str) -> tuple[Order | None, list[str]]:
    model, messages = get_model(), list[Message]([message])
    problems: list[str] = []
    for _ in range(2):  # the first try and one retry
        reply = model.reply(INSTRUCTIONS, messages, [], schema=Order.model_json_schema())
        try:
            order = Order.model_validate_json(reply.text)
            problems = problems_in(order)
        except ValidationError:
            order, problems = None, ["The reply wasn't a complete, valid order."]
        if order and not problems:
            return order, []
        print("  [problems]", *problems)
        messages += [reply, "That order can't go to the till: " + " ".join(problems)
                     + " Reread my first message and correct the order."]
    return None, problems  # still wrong after one retry: a person takes over
