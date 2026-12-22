# cafe/sign_ollama.py
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")  # key is ignored
reply = client.responses.create(
    model="qwen3:8b",
    instructions="You write short, friendly signs for a café counter.",
    input="Today's special is a pumpkin scone. Write the sign.",
)
print(reply.output_text)
print("status:", reply.status)
if reply.usage:
    print("tokens:", reply.usage.input_tokens, reply.usage.output_tokens)
