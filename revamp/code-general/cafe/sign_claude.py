# cafe/sign_claude.py
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY
reply = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    system="You write short, friendly signs for a café counter.",
    messages=[{"role": "user", "content": "Today's special is a pumpkin scone. Write the sign."}],
)
print("".join(block.text for block in reply.content if block.type == "text"))
print("stop_reason:", reply.stop_reason)
print("tokens:", reply.usage.input_tokens, reply.usage.output_tokens)
