# cafe/search_openai.py
from openai import OpenAI

reply = OpenAI().responses.create(
    model="gpt-6.2-sol",
    input="Which oat milks do baristas recommend for latte art?",
    tools=[{"type": "web_search"}],
)
print([item.type for item in reply.output])
print(reply.output_text)
