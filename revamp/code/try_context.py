# try_context.py
from cafe.config import get_model
from cafe.fresh_start import last_exchanges, summarized
from cafe.limits import Limits
from cafe.model import Message, Reply
from cafe.order_assistant import take_turn

ORDERS = ["Two lattes and a scone, please.", "Yes, one croissant.", "A mocha, please.",
          "Is the croissant nut-free?", "Twenty croissants for the office."]
model, messages = get_model(), list[Message]()
for order in ORDERS:
    messages.append(order)
    take_turn(model, messages, Limits(max_seconds=120))
replies = [m for m in messages if isinstance(m, Reply)]
print("tokens read per request:", [r.input_tokens for r in replies])
for name, short in [("last 2", last_exchanges(messages, 2)), ("summary", summarized(model, messages))]:
    print(f"\n--- {name}\n{short[0]}")
    short.append("What did I order, and what did it cost?")
    print("Café:", take_turn(model, short, Limits(max_seconds=120)))
