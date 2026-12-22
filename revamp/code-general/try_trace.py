# try_trace.py
from cafe.trace_tree import print_tree
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

print("Café:", take_turn(["Two lattes and a scone, please."], task_id="order-0001"))
print_tree(SPANS.get_finished_spans())
