"""16.4: supplier orders behind an approval gate; staff answers are simulated."""
import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("order_from_supplier", item="vegan wrap", quantity=4)],
    [thinking(), tool("order_from_supplier", item="lemonade", quantity=100)],
    [thinking(), text("I ordered 4 vegan wraps for Friday. The lemonade order wasn't approved, so a member of staff will follow up.")],
])
from cafe.approval import ORDER_FROM_SUPPLIER, SUPPLIER_ORDERS, order_from_supplier
from cafe.approval_gate import with_approval
from cafe.limits import Limits
from cafe.tool_loop import run_loop
answers = iter(["y", "n"])
def staff(question: str) -> str:
    answer = next(answers)
    print(question + answer)
    return answer
def run(name: str, args: dict) -> str:
    return order_from_supplier(args["item"], args["quantity"])
print(run_loop("You order catering supplies for Corner Café.", [ORDER_FROM_SUPPLIER], with_approval(run, ask=staff),
               [{"role": "user", "content": "Order what Friday's catering is short of."}], Limits(max_steps=5)))
print("supplier received:", SUPPLIER_ORDERS)
