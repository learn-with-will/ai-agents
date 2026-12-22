# try_planner.py
from cafe.limits import Limits
from cafe.planner import PLAN_FILE, PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool
from cafe.tool_loop import run_loop

request = "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each."
print(run_loop(PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool, [request],
               Limits(max_steps=20, max_seconds=240)))
print(f"\n{PLAN_FILE}:\n{PLAN_FILE.read_text(encoding='utf-8')}")
