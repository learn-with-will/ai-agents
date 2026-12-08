from collections import Counter
import standin
from standin import thinking, tool, text

ALL = ["latte", "flat white", "tea", "scone", "croissant"]
vague = "Check what we have for 40 people."
def helper_all():
    return [[thinking(), tool("get_menu")],
            [thinking()] + [tool("check_stock", item=i) for i in ALL],
            [text("Plenty of drinks; scones sold out; 12 croissants.")]]
script = [[thinking(), tool("delegate", task=vague), tool("delegate", task=vague)]]
script += helper_all() + helper_all()
script += [[thinking(), text("Drinks are fine; food is short.")]]
# fixed run: bounded briefs
drinks = "Drinks only: latte, flat white, tea. Return item and portions. Leave out food."
food = "Food only: scone, croissant. Return item and portions. Leave out drinks."
script += [[thinking(), tool("delegate", task=drinks), tool("delegate", task=food)]]
script += [[thinking()] + [tool("check_stock", item=i) for i in ALL[:3]], [text("latte 40\nflat white 40\ntea 60")]]
script += [[thinking()] + [tool("check_stock", item=i) for i in ALL[3:]], [text("scone 0\ncroissant 12")]]
script += [[thinking(), text("Drinks: 140 portions. Food: 12 croissants, no scones.")]]
standin.install(script)

from cafe.tool_loop import run_loop
from cafe.limits import Limits
from cafe.subagents import DELEGATE, run_lead_tool
LEAD = "You plan catering orders for Corner Café. Delegate lookups; then answer in two sentences."

for label in ("vague briefs", "bounded briefs"):
    start = len(standin.LOG)
    run_loop(LEAD, [DELEGATE], run_lead_tool, [{"role": "user", "content": "Coffee and a pastry for 40 today?"}], Limits(max_steps=6))
    finals = [b for b in standin.LOG[start:] if b["model"] == "claude-haiku-5-5"]
    total: Counter = Counter()
    helpers = []
    for b in finals:
        if len(b["messages"]) == 1:
            helpers.append(b)
        else:
            helpers[-1] = b
    for b in helpers:
        for m in b["messages"]:
            if m["role"] == "assistant" and isinstance(m["content"], list):
                for c in m["content"]:
                    if c["type"] == "tool_use":
                        total[(c["name"], c["input"].get("item", ""))] += 1
    dup = sum(n - 1 for n in total.values() if n > 1)
    print(f"{label}: {len(standin.LOG) - start} requests, {sum(total.values())} lookups, {dup} repeated")
