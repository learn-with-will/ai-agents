"""Course check only: plays Claude's part with the stand-in (scripted, after the fix)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
import standin
from standin import thinking, tool, text
from cafe import tracing
tracing.setup()
standin.install([
    [thinking(), tool("place_order", item="tea", quantity=2)],
    [thinking(), text("Two teas are ordered, €4.40.")],
    [thinking(), tool("change_order", order_id=1, quantity=3)],
    [thinking(), text("Done: three teas, €6.60.")],
])
