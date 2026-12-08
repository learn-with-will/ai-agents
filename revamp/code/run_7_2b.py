import json, standin
from standin import thinking, text
def o(lines, name=None): return [thinking(), text(json.dumps({"customer_name": name, "lines": [{"item": i, "quantity": q} for i, q in lines], "pickup_time": None}))]
standin.install([o([("flat white", 2), ("croisant", 1)], "Sam"), o([("flat white", 2), ("croissant", 1)], "Sam"),
                 o([("croissant", 400)]), o([("croissant", 40)])])
import runpy; runpy.run_path("try_checked_order.py")
print("requests:", len(standin.LOG))
