import standin
from standin import thinking, tool, text
L = lambda *xs: [{"item": i, "quantity": q} for i, q in xs]
standin.install([
    [thinking(), tool("catering_menu")],
    [thinking(), tool("check_quote", lines=L(("vegan wrap", 4), ("chicken sandwich", 16), ("lemonade", 20)), guests=20, vegan_guests=4, total=150.0)],
    [thinking(), tool("check_quote", lines=L(("vegan wrap", 4), ("chicken sandwich", 16), ("lemonade", 20)), guests=20, vegan_guests=4, total=172.0)],
    [thinking(), text("Lunch for 20 on Friday: 4 vegan wraps, 16 chicken sandwiches and 20 lemonades, €172.00 in total.")],
])
from cafe.limits import Limits
from cafe.self_check import CHECK_SYSTEM, CHECK_TOOLS, run_check_tool
from cafe.tool_loop import run_loop
msgs = [{"role": "user", "content": "Lunch for 20 on Friday, 4 vegan: a main and a lemonade each. How much?"}]
print(run_loop(CHECK_SYSTEM, CHECK_TOOLS, run_check_tool, msgs, Limits(max_steps=8)))  # type: ignore[arg-type]
