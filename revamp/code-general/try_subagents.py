# try_subagents.py
from cafe.limits import Limits
from cafe.model import Message, Reply
from cafe.subagents import DELEGATE, run_lead_tool
from cafe.tool_loop import run_loop

LEAD = ("You plan catering orders for Corner Café. Delegate every lookup, one task for the "
        "drinks and one for the food. Then answer in two sentences.")
messages: list[Message] = ["Can we do coffee and a pastry for 40 people today?"]
print(run_loop(LEAD, [DELEGATE], run_lead_tool, messages, Limits(max_steps=6, max_seconds=240)))
print("tokens the lead read per request:",
      [m.input_tokens for m in messages if isinstance(m, Reply)])
