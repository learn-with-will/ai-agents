# try_results.py
from cafe import shop
from cafe.model import ToolCall
from cafe.run_tools_v2 import run_one

for name, args in [("search_menu", {"query": "crois"}),
                   ("search_menu", {"query": "croissants"}),
                   ("place_order", {"item": "flat whte", "quantity": 2}),
                   ("place_order", {"item": "latte", "quantity": "two"}),
                   ("place_order", {"item": "croissant", "quantity": 40}),
                   ("place_order", {"item": "latte", "quantity": 2})]:
    print(run_one(ToolCall("call_1", name, args)).output)

shop.STOCK.clear()  # as if the stock system had gone down
print(run_one(ToolCall("call_2", "place_order", {"item": "tea", "quantity": 1})).output)
