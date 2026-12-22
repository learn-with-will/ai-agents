# cafe/read_order.py
from pydantic import ValidationError
from cafe.config import get_model
from cafe.order_model import Order

INSTRUCTIONS = ("Turn the customer's message into an order for Corner Café's till. "
                "Use null for anything the message doesn't say.")


def read_order(message: str) -> Order | None:
    reply = get_model().reply(INSTRUCTIONS, [message], [], schema=Order.model_json_schema())
    if reply.stop != "answer":  # cut off or refused
        return None
    try:
        return Order.model_validate_json(reply.text)
    except ValidationError as problem:
        print(f"  [invalid] {problem.error_count()} problem(s) in: {reply.text}")
        return None
