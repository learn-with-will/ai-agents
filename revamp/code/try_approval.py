# try_approval.py
from anthropic.types import MessageParam
from cafe.approval import ORDER_FROM_SUPPLIER, SUPPLIER_ORDERS, order_from_supplier
from cafe.approval_gate import with_approval
from cafe.limits import Limits
from cafe.tool_loop import run_loop

answers = iter(["y", "n"])
def staff(question: str) -> str:
    print(question + (answer := next(answers)))
    return answer

def run(name: str, args: dict) -> str:
    return order_from_supplier(args["item"], args["quantity"])

task: list[MessageParam] = [{"role": "user", "content": "Order what Friday is short of."}]
run_loop("You order catering supplies for Corner Café.", [ORDER_FROM_SUPPLIER],
         with_approval(run, ask=staff), task, Limits(max_steps=5))
print("supplier received:", SUPPLIER_ORDERS)
