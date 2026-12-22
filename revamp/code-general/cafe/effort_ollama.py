# cafe/effort_ollama.py
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
reply = client.responses.create(
    model="qwen3:8b", input="Is a flat white a coffee or a tea? One word.",
    reasoning={"effort": "none"},
)
print(reply.output_text)
