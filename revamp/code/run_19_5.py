"""Lesson 19.5. The SDK parses a real SSE body; the events' content is SCRIPTED (stand-in)."""
from collections import Counter
import standin_extra
from standin import tool, text
standin_extra.install([
    {"content": [text("Let me check the stock for you."), tool("check_stock", item="croissant")],
     "usage": {"input_tokens": 0, "output_tokens": 0}},
    {"content": [text("Good news: we have 12 croissants left today. How many would you like?")]},
    {"content": [text("Two flat whites coming up.")]},
])
from anthropic.types import MessageParam
from cafe.order_assistant import client
from cafe.streaming_reply import stream_reply
from cafe.tools import run_tool

messages: list[MessageParam] = [{"role": "user", "content": "Any croissants left?"}]
final = stream_reply(messages)
print("stop_reason:", final.stop_reason, "| blocks:", [b.type for b in final.content])
messages.append({"role": "assistant", "content": final.content})
calls = [b for b in final.content if b.type == "tool_use"]
messages.append({"role": "user", "content": [
    {"type": "tool_result", "tool_use_id": c.id, "content": run_tool(c.name, c.input)} for c in calls]})
final = stream_reply(messages)
print("stop_reason:", final.stop_reason)
# the raw events of one more stream
with client.messages.stream(model="claude-opus-5-5", max_tokens=1000,
                            messages=[{"role": "user", "content": "Two flat whites."}]) as s:
    kinds = Counter(event.type for event in s)
print(dict(kinds))
