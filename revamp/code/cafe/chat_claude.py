# cafe/chat_claude.py
from typing import Any
import anthropic

client = anthropic.Anthropic()
history: list[Any] = []

while question := input("You: "):
    history.append({"role": "user", "content": question})
    reply = client.messages.create(
        model="claude-opus-5-6", max_tokens=16000, messages=history,
        system="You answer questions for Corner Café's customers.",
    )
    history.append({"role": "assistant", "content": reply.content})
    print("Café:", "".join(b.text for b in reply.content if b.type == "text"))
