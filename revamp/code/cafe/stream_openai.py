# cafe/stream_openai.py
from openai import OpenAI

stream = OpenAI().responses.create(
    model="gpt-6.2-sol", input="Describe a flat white in three sentences.", stream=True)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
