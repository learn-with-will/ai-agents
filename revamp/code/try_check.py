# try_check.py
from cafe.limits import Limits
from cafe.quote_check import check_quote
from cafe.quote_tool import CHECK_SYSTEM, CHECK_TOOLS, run_check_tool
from cafe.tool_loop import run_loop

lines = [{"item": "vegan wrap", "quantity": 9}, {"item": "chicken sandwich", "quantity": 11}]
print(check_quote(lines, guests=20, vegan_guests=4, total=120.0))
print("---")
request = "Lunch for 20 on Friday, 4 of them vegan: a main and a lemonade each. The price, please."
print(run_loop(CHECK_SYSTEM, CHECK_TOOLS, run_check_tool, [request],
               Limits(max_steps=10, max_seconds=240)))
