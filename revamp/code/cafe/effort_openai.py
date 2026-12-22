# cafe/effort_openai.py
from openai import OpenAI

reply = OpenAI().responses.create(
    model="gpt-6.2-sol", input="Is a flat white a coffee or a tea? One word.",
    reasoning={"effort": "low"},
)
print(reply.output_text)
