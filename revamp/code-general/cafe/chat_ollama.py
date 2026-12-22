# cafe/chat_ollama.py
from typing import Any
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
history: list[Any] = []

while question := input("You: "):
    history.append({"role": "user", "content": question})
    reply = client.responses.create(
        model="qwen3:8b", store=False, input=history,
        instructions="You answer questions for Corner Café's customers.",
    )
    history += reply.output
    print("Café:", reply.output_text)
