# cafe/cache_gemini.py
from google import genai
from cafe.long_prompt import LONG_PROMPT, QUESTIONS

client = genai.Client()
for question in QUESTIONS:
    reply = client.interactions.create(
        model="gemini-helium", system_instruction=LONG_PROMPT, input=question)
    if reply.usage:
        print(reply.usage.total_input_tokens, "read, cached:", reply.usage.total_cached_tokens)
