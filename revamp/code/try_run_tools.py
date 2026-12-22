# try_run_tools.py
from cafe.model import ToolCall
from cafe.run_tools import run_tools

calls = [
    ToolCall("call_a", "check_stock", {"item": "latte"}),
    ToolCall("call_b", "check_stock", {"item": "croissant"}),
    ToolCall("call_c", "place_order", {"item": "latte", "quantity": "two"}),
]
for result in run_tools(calls):
    print(result.call.id, result.failed, result.output)
