# cafe/hello_openai.py
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY
reply = client.responses.create(model="gpt-6.2-sol", input="Say hello to Corner Café.")
print(reply.output_text)
