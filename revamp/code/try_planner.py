# try_planner.py
from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS
from cafe.planner_run import run_planner_tool
from cafe.tool_loop import run_loop

request = "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each."
messages: list[MessageParam] = [{"role": "user", "content": request}]
print(run_loop(PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool, messages, Limits(max_steps=12)))
