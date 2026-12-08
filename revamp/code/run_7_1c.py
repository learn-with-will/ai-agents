import standin
from standin import thinking, text
standin.install([{"content": [thinking(), text('{"customer_name": "Sam", "lines": [{"item": "latte", "quan')], "stop_reason": "max_tokens"},
                 {"content": [thinking(), text("I can't help with that.")], "stop_reason": "refusal"}])
from cafe.read_order import read_order
for _ in range(2):
    try:
        print("result:", read_order("A latte for Sam"))
    except Exception as e:
        print("raised:", type(e).__name__, str(e)[:200])
