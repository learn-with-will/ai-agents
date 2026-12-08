import standin
from standin import thinking, tool, text
standin.install([
    # lead: delegates two tasks in one reply
    [thinking(), tool("delegate", task="Find the drinks on the menu and how many portions of each are left. Return item, price, portions. Leave out food."),
                 tool("delegate", task="Find the food on the menu and how many portions of each are left. Return item, price, portions. Leave out drinks.")],
    # helper 1
    [thinking(), tool("get_menu")],
    [thinking(), tool("check_stock", item="latte"), tool("check_stock", item="flat white"), tool("check_stock", item="tea")],
    [text("latte €3.50: 40 left\nflat white €3.40: 40 left\ntea €2.20: 60 left")],
    # helper 2
    [thinking(), tool("get_menu")],
    [thinking(), tool("check_stock", item="scone"), tool("check_stock", item="croissant")],
    [text("scone €2.80: 0 left\ncroissant €2.60: 12 left")],
    # lead: final
    [thinking(), text("For 40 people today: drinks are no problem (140 portions left). Food is short: no scones and only 12 croissants.")],
])
from cafe.tool_loop import run_loop
from cafe.limits import Limits
from cafe.subagents import DELEGATE, run_lead_tool
LEAD = "You plan catering orders for Corner Café. Delegate lookups; then answer in two sentences."
print(run_loop(LEAD, [DELEGATE], run_lead_tool, [{"role": "user", "content": "Can we do coffee and a pastry for 40 people today?"}], Limits(max_steps=6)))
for i, b in enumerate(standin.LOG, 1):
    first = b["messages"][0]["content"]
    print(f"{i:>2} {b['model']:<16} messages={len(b['messages'])} tools={[t['name'] for t in b['tools']]}")
