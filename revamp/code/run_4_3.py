import standin
from standin import thinking, tool

standin.install([[thinking(), tool("check_stock", item="tea")]])
import cafe.choice  # noqa: E402,F401
print("sent:", standin.LOG[0]["tool_choice"], "|", standin.LOG[1]["tool_choice"])
