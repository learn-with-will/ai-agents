# cafe/chat_gemini.py
from typing import Any
from google import genai

client = genai.Client()
history: list[Any] = []

while question := input("You: "):
    history.append({"type": "user_input", "content": [{"type": "text", "text": question}]})
    reply = client.interactions.create(
        model="gemini-helium", store=False, input=history,
        system_instruction="You answer questions for Corner Café's customers.",
    )
    history += [step.model_dump() for step in reply.steps or []]
    print("Café:", reply.output_text)
