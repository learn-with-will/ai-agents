# try_research.py
from cafe.limits import Limits
from cafe.research import RESEARCH_SYSTEM, RESEARCH_TOOLS, run_research_tool
from cafe.tool_loop import run_loop

question = ("Find three oat-milk suppliers for a small café: price, minimum order and delivery.")
print(run_loop(RESEARCH_SYSTEM, RESEARCH_TOOLS, run_research_tool, [question],
               Limits(max_steps=15, max_seconds=240)))
