"""Lesson 19.2. What the SDK SENDS is real; the usage numbers are SCRIPTED (stand-in)."""
import standin_extra
from standin import thinking, tool, text
standin_extra.install([
    {"content": [thinking(), tool("check_stock", item="tea")],
     "usage": {"input_tokens": 40, "cache_creation_input_tokens": 2_100, "output_tokens": 60}},
    {"content": [thinking(), text("Yes, we have tea: 60 left.")],
     "usage": {"input_tokens": 70, "cache_read_input_tokens": 2_100,
               "cache_creation_input_tokens": 150, "output_tokens": 30}},
])
from anthropic.types import MessageParam, Usage
from cafe.cached_request import ask_cached, cache_report
from cafe.costs import cost
from cafe.tools import run_tool

messages: list[MessageParam] = [{"role": "user", "content": "Do you have tea?"}]
for step in (1, 2):
    reply = ask_cached(messages)
    u = reply.usage
    total = u.input_tokens + (u.cache_read_input_tokens or 0) + (u.cache_creation_input_tokens or 0)
    plain = Usage(input_tokens=total, output_tokens=u.output_tokens)
    print(f"request {step}:", cache_report(u))
    print(f"  cost ${cost(u, 'claude-opus-5-5'):.5f}, "
          f"without caching ${cost(plain, 'claude-opus-5-5'):.5f}")
    messages.append({"role": "assistant", "content": reply.content})
    calls = [b for b in reply.content if b.type == "tool_use"]
    if calls:
        messages.append({"role": "user", "content": [
            {"type": "tool_result", "tool_use_id": c.id, "content": run_tool(c.name, c.input)}
            for c in calls]})
sent = standin_extra.LOG[0]
print("top-level cache_control:", sent.get("cache_control"))
print("system[0] cache_control:", sent["system"][0].get("cache_control"))
