# cafe/search_claude.py
from typing import Any
import anthropic

client = anthropic.Anthropic()
messages: list[Any] = [
    {"role": "user", "content": "Which oat milks do baristas recommend for latte art?"}]
text = ""
for _ in range(5):
    reply = client.messages.create(
        model="claude-opus-5-6", max_tokens=16000, messages=messages,
        tools=[{"type": "web_search_20260318", "name": "web_search", "max_uses": 3}],
    )
    print([block.type for block in reply.content])
    text += "".join(b.text for b in reply.content if b.type == "text")
    messages.append({"role": "assistant", "content": reply.content})
    if reply.stop_reason != "pause_turn":  # paused: send it back to continue
        break
print(text)
