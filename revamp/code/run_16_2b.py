"""Runs try_scoped.py exactly as the lesson shows it, against the stand-in."""
import runpy
import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("place_order", item="croissant", quantity=400)],
    [thinking(), text("For more than 20 items, please call the café and the staff will help.")],
])
runpy.run_path("try_scoped.py")
