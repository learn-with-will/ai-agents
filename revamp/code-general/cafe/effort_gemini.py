# cafe/effort_gemini.py
from google import genai

reply = genai.Client().interactions.create(
    model="gemini-helium", input="Is a flat white a coffee or a tea? One word.",
    generation_config={"thinking_level": "low"},
)
print(reply.output_text)
