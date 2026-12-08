import json, os, tempfile
import standin
from standin import thinking, tool, text
os.chdir(tempfile.mkdtemp())
standin.install([
    [thinking(), tool("check_stock", item="latte")],
    [thinking(), tool("place_order", item="latte", quantity=12)],
    [thinking(), text("Your 12 lattes are ordered for 11:00, €42.00 in total.")],
])
import cafe.resumable_run as rr
from cafe.idempotent import orders_placed
from cafe.sessions import SESSIONS, load

rr.start_session("s-001", "12 lattes for the office at 11, please.")
print("1.", rr.run_session("s-001"))
state = load("s-001")
pending = [c for c in state["messages"][-1]["content"] if c["type"] == "tool_use"][0]
print("   saved:", sorted(state), "| messages:", len(state["messages"]), "| waiting on:", pending["name"], pending["input"])

rr.approve("s-001", pending["id"])  # the next morning, the owner says yes
real_save = rr.save
def power_cut(s):  # the café's computer dies right after the order is placed
    if s["messages"][-1]["role"] == "user" and s["messages"][-1]["content"][0]["type"] == "tool_result":
        raise RuntimeError("power cut")
    real_save(s)
rr.save = power_cut
try:
    rr.run_session("s-001")
except RuntimeError as e:
    print("2. crashed:", e, "| orders so far:", orders_placed())
rr.save = real_save
print("3.", rr.run_session("s-001"), "| orders:", orders_placed())
final = load("s-001")
print("   status:", final["status"], "| messages:", len(final["messages"]), "| file:", sorted(p.name for p in SESSIONS.iterdir()))
