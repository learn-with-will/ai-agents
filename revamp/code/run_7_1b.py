import json
import standin
from standin import thinking, text
standin.install([[thinking(), text(json.dumps({"customer_name": None, "lines": [{"item": "latte", "quantity": 0}], "pickup_time": None}))]])
from cafe.read_order import read_order
try:
    print(read_order("A latte"))
except Exception as e:
    print(type(e).__module__, type(e).__name__); print(str(e)[:400])
