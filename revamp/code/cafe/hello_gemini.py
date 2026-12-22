# cafe/hello_gemini.py
from google import genai

client = genai.Client()  # reads GEMINI_API_KEY
reply = client.interactions.create(model="gemini-helium", input="Say hello to Corner Café.")
print(reply.output_text)
