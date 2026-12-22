# cafe/sign_gemini.py
from google import genai

client = genai.Client()  # reads GEMINI_API_KEY
reply = client.interactions.create(
    model="gemini-helium",
    system_instruction="You write short, friendly signs for a café counter.",
    input="Today's special is a pumpkin scone. Write the sign.",
)
print(reply.output_text)
print("status:", reply.status)
if reply.usage:
    print("tokens:", reply.usage.total_input_tokens, reply.usage.total_output_tokens)
