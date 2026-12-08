import os, tempfile
import standin
from standin import thinking, tool, text
os.chdir(tempfile.mkdtemp())
S = lambda *steps: [{"task": t, "done": d} for t, d in steps]
standin.install([
    [thinking(), tool("update_plan", steps=S(("Read the catering menu", False), ("Check Friday stock of vegan mains", False),
        ("Check Friday stock of the other mains", False), ("Check Friday stock of lemonade", False), ("Draft the quote", False)))],
    [thinking(), tool("catering_menu")],
    [thinking(), tool("update_plan", steps=S(("Read the catering menu", True), ("Check Friday stock of vegan mains", False),
        ("Check Friday stock of the other mains", False), ("Check Friday stock of lemonade", False), ("Draft the quote", False)))],
    [thinking(), tool("friday_stock", item="vegan wrap")],
    [thinking(), tool("update_plan", steps=S(("Read the catering menu", True), ("Check Friday stock of vegan mains", True),
        ("Check Friday stock of the other mains", False), ("Check Friday stock of lemonade", False),
        ("Ask the customer how to cover the 4 vegan guests without a wrap", False)))],
    [thinking(), tool("friday_stock", item="chicken sandwich"), tool("friday_stock", item="cheese sandwich"), tool("friday_stock", item="lemonade")],
    [thinking(), tool("update_plan", steps=S(("Read the catering menu", True), ("Check Friday stock of vegan mains", True),
        ("Check Friday stock of the other mains", True), ("Check Friday stock of lemonade", True),
        ("Ask the customer how to cover the 4 vegan guests without a wrap", True)))],
    [thinking(), text("We can do lunch for 40 on Friday, but only 6 vegan wraps can be ready, and you need 10 vegan mains. "
        "Could 4 of your vegan guests have two fruit cups instead, or would another day suit you?")],
])
from cafe.limits import Limits
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS
from cafe.planner_run import run_planner_tool
from cafe.tool_loop import run_loop
messages = [{"role": "user", "content": "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each."}]
print(run_loop(PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool, messages, Limits(max_steps=12)))  # type: ignore[arg-type]
print("--- catering_plan.md ---"); print(open("catering_plan.md", encoding="utf-8").read())
