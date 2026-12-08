import json
import standin
from standin import thinking, text
standin.install([[thinking(), text(json.dumps({"customer_name": "Sam", "lines": [{"item": "flat white", "quantity": 2}, {"item": "croissant", "quantity": 1}], "pickup_time": "08:30"}))]])
from cafe.read_order import read_order
order = read_order("Hi, Sam here. Two flat whites and a croissant for 8:30, please!")
print(repr(order))
print(json.dumps(standin.LOG[0]["output_config"], indent=1)[:3000])
