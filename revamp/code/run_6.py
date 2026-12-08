from cafe.results import ToolError, run_tool
from cafe.run_tools_v2 import run_one
from anthropic.types import ToolUseBlock
from cafe import shop
for q in ["latte", "crois", "flat whte", "mocha", ""]:
    print(f"search_menu({q!r}) ->"); print(run_tool("search_menu", {"query": q}))
for args in [{"item": "flat whte", "quantity": 2}, {"item": "latte", "quantity": "two"},
             {"item": "latte", "quantity": 0}, {"item": "croissant", "quantity": 40},
             {"item": "latte", "quantity": 2}]:
    print(run_one(ToolUseBlock(type="tool_use", id="toolu_x", name="place_order", input=args)))
shop.MENU["broken"] = 1.0  # no stock entry -> KeyError inside the tool
print(run_one(ToolUseBlock(type="tool_use", id="toolu_y", name="place_order", input={"item": "broken", "quantity": 1})))
