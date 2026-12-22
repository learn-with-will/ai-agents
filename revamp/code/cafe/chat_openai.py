# cafe/chat_openai.py
from typing import Any
from openai import OpenAI

client = OpenAI()
history: list[Any] = []

while question := input("You: "):
    history.append({"role": "user", "content": question})
    reply = client.responses.create(
        model="gpt-6.2-sol", store=False, input=history,
        instructions="You answer questions for Corner Café's customers.",
    )
    history += reply.output
    print("Café:", reply.output_text)
