# try_resumable.py
from cafe import shop
from cafe.model import Reply
from cafe.resumable import run_session
from cafe.sessions import load, save

save("s-001", "running", [], ["Twelve lattes for a meeting, please. Yes, I'm sure."])
print("1.", run_session("s-001"))
status, approved, messages = load("s-001")
last = messages[-1]
assert isinstance(last, Reply), "the model didn't ask to order, run it again"
calls = [c.id for c in last.tool_calls]
save("s-001", "running", calls, messages)  # a person said yes
print("2.", run_session("s-001"))
save("s-001", "running", calls, messages)  # as if the last saves had been lost in a crash
print("3.", run_session("s-001"))
print("orders:", shop.ORDERS)
