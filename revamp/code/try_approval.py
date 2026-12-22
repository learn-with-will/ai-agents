# try_approval.py
from cafe.approval import ORDER_FROM_SUPPLIER, SUPPLIER_ORDERS, order_from_supplier, with_approval
from cafe.limits import Limits
from cafe.tool_loop import run_loop

answers = iter(["y", "n"])


def staff(question: str) -> str:
    answer = next(answers, "n")
    print(question + answer)
    return answer


run = with_approval(lambda name, args: order_from_supplier(**args), ask=staff)
task = "For Friday we are short of 4 vegan wraps and 100 lemonades. Please order them."
print(run_loop("You order catering supplies for Corner Café.", [ORDER_FROM_SUPPLIER], run, [task],
               Limits(max_steps=5, max_seconds=120)))
print("the supplier got:", SUPPLIER_ORDERS)
