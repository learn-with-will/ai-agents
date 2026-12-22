# cafe/stream_gemini.py
from google import genai

stream = genai.Client().interactions.create(
    model="gemini-helium", input="Describe a flat white in three sentences.", stream=True)
for event in stream:
    if event.event_type == "step.delta" and event.delta.type == "text":
        print(event.delta.text, end="", flush=True)
