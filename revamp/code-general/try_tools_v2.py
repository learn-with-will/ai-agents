# try_tools_v2.py
from cafe.assistant import SYSTEM
from cafe.limits import Limits
from cafe.results import run_tool
from cafe.tool_loop import run_loop
from cafe.tools_v2 import TOOLS_V2

print(run_loop(SYSTEM, TOOLS_V2, run_tool, ["Fifty croissants."], Limits(max_seconds=120)))
