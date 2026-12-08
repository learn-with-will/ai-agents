import standin
from standin import thinking, tool
standin.install([[thinking(), tool("check_stock", item="scone")]] * 5)
from cafe.limited_assistant import ask
from cafe.limits import Limits
print(ask("Is there anything with scones?", Limits(max_steps=3)))
print("requests sent:", len(standin.LOG))
