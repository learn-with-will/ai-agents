# cafe/count_openai.py
from openai import OpenAI
from cafe.prompts import SYSTEM_PROMPT

result = OpenAI().responses.input_tokens.count(
    model="gpt-6.2-sol", instructions=SYSTEM_PROMPT, input="Two lattes, please.")
print(result.input_tokens)
