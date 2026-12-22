# try_monitoring.py
from cafe.limits import Limits
from cafe.monitoring import summary
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

for n, message in enumerate(["Two lattes, please.", "What's on the menu?", "One tea.",
                             "Is the croissant nut-free?", "Three flat whites and a croissant."]):
    take_turn([message], task_id=f"order-{n:04}", limits=Limits(max_steps=3, max_seconds=60))
print(summary(SPANS.get_finished_spans()))
