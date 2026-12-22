# cafe/stream_ollama.py
import time
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
start, first = time.time(), 0.0
stream = client.responses.create(
    model="qwen3:8b", input="Describe a flat white in three sentences.", stream=True)
for event in stream:
    if event.type == "response.output_text.delta":
        first = first or time.time() - start
        print(event.delta, end="", flush=True)
print(f"\nfirst words after {first:.1f} s, finished after {time.time() - start:.1f} s")
