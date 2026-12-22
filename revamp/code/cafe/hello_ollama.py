# cafe/hello_ollama.py
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")  # key is ignored
reply = client.responses.create(model="qwen3:8b", input="Say hello to Corner Café.")
print(reply.output_text)
