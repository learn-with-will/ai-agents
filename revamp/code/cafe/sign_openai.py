# cafe/sign_openai.py
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY
reply = client.responses.create(
    model="gpt-6.2-sol",
    instructions="You write short, friendly signs for a café counter.",
    input="Today's special is a pumpkin scone. Write the sign.",
)
print(reply.output_text)
print("status:", reply.status)
if reply.usage:
    print("tokens:", reply.usage.input_tokens, reply.usage.output_tokens)
