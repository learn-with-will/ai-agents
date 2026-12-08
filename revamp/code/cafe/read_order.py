# cafe/read_order.py
import anthropic
from pydantic import ValidationError
from cafe.order_model import Order

client = anthropic.Anthropic()
INSTRUCTIONS = ("Turn the customer's message into an order for Corner Café's till. "
                "Use null for anything the message doesn't say.")


def read_order(message: str) -> Order | None:
    try:
        response = client.messages.parse(
            model="claude-opus-5-5", max_tokens=16000, system=INSTRUCTIONS,
            messages=[{"role": "user", "content": message}],
            output_format=Order,
        )
    except ValidationError:  # cut off, declined, or a broken rule such as quantity >= 1
        return None
    return response.parsed_output
