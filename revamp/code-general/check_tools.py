# check_tools.py
import re
from cafe.model import Tool
from cafe.tools import TOOLS
from cafe.tools_v2 import TOOLS_V2


def check(tools: list[Tool]) -> None:
    for t in tools:
        sentences = len(re.findall(r"[.!?](\s|$)", t["description"]))
        if sentences < 3:
            print(f"{t['name']}: only {sentences} sentence(s)")
        for name, schema in t["parameters"]["properties"].items():
            if "description" not in schema:
                print(f"{t['name']}.{name}: no description")
    print(f"checked {len(tools)} tools")


check(TOOLS)
check(TOOLS_V2)
