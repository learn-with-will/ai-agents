# cafe/hello_claude.py
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY
reply = client.messages.create(
    model="claude-opus-5-6", max_tokens=16000,
    messages=[{"role": "user", "content": "Say hello to Corner Café."}],
)
print("".join(block.text for block in reply.content if block.type == "text"))
