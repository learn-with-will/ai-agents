import json, standin
from standin import thinking, text
standin.install([[thinking(), text(json.dumps({"customer_name": "Ana", "lines": [{"item": "tea", "quantity": 2}], "pickup_time": None}))]])
from cafe import raw_schema
print(repr(raw_schema.order))
print(standin.LOG[0]["output_config"]["format"]["schema"]["$defs"]["OrderLine"]["properties"]["quantity"])
