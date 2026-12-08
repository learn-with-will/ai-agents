# try_results.py
from anthropic.types import ToolUseBlock
from cafe.results import run_tool
from cafe.run_tools_v2 import run_one

print(run_tool("search_menu", {"query": "crois"}))
print(run_tool("search_menu", {"query": "flat whte"}))
for args in [{"item": "flat whte", "quantity": 2}, {"item": "latte", "quantity": "two"},
             {"item": "croissant", "quantity": 40}, {"item": "latte", "quantity": 2}]:
    call = ToolUseBlock(type="tool_use", id="toolu_x", name="place_order", input=args)
    print(run_one(call).get("content"))
