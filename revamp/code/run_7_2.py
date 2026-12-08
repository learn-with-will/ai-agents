import json
import standin
from standin import thinking, text
def o(lines, name=None): return [thinking(), text(json.dumps({"customer_name": name, "lines": [{"item": i, "quantity": q} for i, q in lines], "pickup_time": None}))]
standin.install([o([("flat white", 2), ("croisant", 1)], "Sam"), o([("flat white", 2), ("croissant", 1)], "Sam"),
                 o([("croissant", 400)]), o([("croissant", 40)])])
from cafe.checked_order import read_checked_order
print(read_checked_order("Two flat whites and a croisant for Sam"))
print(read_checked_order("40 croissants for the office please"))
print("requests:", len(standin.LOG))
print("retry message:", standin.LOG[1]["messages"][-1]["content"])
print("retry message 2:", standin.LOG[3]["messages"][-1]["content"])
