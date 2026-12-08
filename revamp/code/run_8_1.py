"""Lesson 8.1/8.2: how the order assistant's requests grow (characters of JSON, not tokens)."""
import io, json, sys, contextlib
import runpy
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    g = runpy.run_path("run_5_5.py")
LOG = g["standin"].LOG
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS
print("system prompt chars:", len(SYSTEM_PROMPT_WITH_EXAMPLES))
print("tool definitions chars:", len(json.dumps(TOOLS)))
for i, body in enumerate(LOG, 1):
    msgs = body["messages"]
    tr = sum(len(json.dumps(c)) for m in msgs if isinstance(m["content"], list) for c in m["content"] if c.get("type") == "tool_result")
    print(f"request {i:2}: {len(msgs):2} messages, {len(json.dumps(msgs)):5} chars of messages, {tr:4} of them tool results")
