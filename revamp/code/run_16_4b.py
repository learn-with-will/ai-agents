"""Runs try_approval.py exactly as the lesson shows it, against the stand-in."""
import runpy
import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("order_from_supplier", item="vegan wrap", quantity=4)],
    [thinking(), tool("order_from_supplier", item="lemonade", quantity=100)],
    [thinking(), text("I ordered 4 vegan wraps for Friday; the lemonade order wasn't approved.")],
])
runpy.run_path("try_approval.py")
