import standin
from standin import thinking, tool
from anthropic.types import ToolUseBlock
from cafe.run_tools import run_tools

# Two independent lookups, then an order with a bad quantity.
calls = [ToolUseBlock(type="tool_use", id="toolu_a", name="check_stock", input={"item": "latte"}),
         ToolUseBlock(type="tool_use", id="toolu_b", name="check_stock", input={"item": "croissant"}),
         ToolUseBlock(type="tool_use", id="toolu_c", name="get_menu", input={})]
for r in run_tools(calls):
    print(r)
bad = [ToolUseBlock(type="tool_use", id="toolu_d", name="place_order", input={"item": "latte", "quantity": "two"})]
for r in run_tools(bad):
    print(r)
