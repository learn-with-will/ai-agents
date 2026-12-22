# cafe/cache_openai.py
from openai import OpenAI
from cafe.long_prompt import LONG_PROMPT, QUESTIONS

client = OpenAI()
for question in QUESTIONS:
    reply = client.responses.create(
        model="gpt-6.2-sol", instructions=LONG_PROMPT, input=question)
    if reply.usage:
        print(reply.usage.input_tokens, "read, cached:",
              reply.usage.input_tokens_details.cached_tokens)
