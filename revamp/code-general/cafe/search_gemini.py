# cafe/search_gemini.py
from google import genai

reply = genai.Client().interactions.create(
    model="gemini-helium",
    input="Which oat milks do baristas recommend for latte art?",
    tools=[{"type": "google_search"}],
)
print([step.type for step in reply.steps or []])
print(reply.output_text)
