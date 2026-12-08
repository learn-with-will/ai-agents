import json
from cafe.tools import TOOLS, run_tool

print([t["name"] for t in TOOLS], "strict:", {t.get("strict") for t in TOOLS})
print(run_tool("check_stock", {"item": "Croissant"}))
print(run_tool("check_stock", {"item": "mocha"}))
print(run_tool("place_order", {"item": "croissant", "quantity": 20}))
print(run_tool("place_order", {"item": "croissant", "quantity": 2}))
print(json.dumps(TOOLS[2]["input_schema"])[:80])
