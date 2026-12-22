# cafe/count_gemini.py
from google import genai
from cafe.prompts import SYSTEM_PROMPT

result = genai.Client().models.count_tokens(model="gemini-helium", contents=SYSTEM_PROMPT)
print(result.total_tokens)
