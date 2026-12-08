# cafe/hello.py
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1000,
    messages=[{"role": "user", "content": "Say hello to Corner Café in one sentence."}],
)
for block in reply.content:
    if block.type == "text":
        print(block.text)
