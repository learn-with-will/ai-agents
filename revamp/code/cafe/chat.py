# cafe/chat.py
import anthropic
from anthropic.types import MessageParam

client = anthropic.Anthropic()
history: list[MessageParam] = []

while True:
    question = input("You: ")
    if not question:
        break
    history.append({"role": "user", "content": question})
    reply = client.messages.create(
        model="claude-opus-5-5",
        max_tokens=16000,
        system="You answer questions for Corner Café's customers.",
        messages=history,
    )
    history.append({"role": "assistant", "content": reply.content})
    answer = "".join(b.text for b in reply.content if b.type == "text")
    print(f"Café: {answer}  [{len(history)} messages so far]")
