# cafe/checked_order.py (part 1 of 2)
from anthropic.types import MessageParam
from pydantic import ValidationError
from cafe import shop
from cafe.order_model import Order
from cafe.read_order import INSTRUCTIONS, client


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
    messages: list[MessageParam] = [{"role": "user", "content": message}]
    problems: list[str] = []
    for _ in range(2):  # the first try and one retry
        try:
            response = client.messages.parse(
                model="claude-opus-5-5", max_tokens=16000, system=INSTRUCTIONS,
                messages=messages, output_format=Order)
        except ValidationError:
            problems = ["The reply wasn't a complete, valid order."]
            continue
        order = response.parsed_output
        problems = problems_in(order) if order else ["No order came back."]
        if not problems:
            return order, []
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": "That order can't go to the till: "
                         + " ".join(problems) + " Reread my message and correct it."})
    return None, problems  # still wrong after one retry: a person takes over
