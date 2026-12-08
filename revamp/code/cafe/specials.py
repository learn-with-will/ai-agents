# cafe/specials.py
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    system="You write short, friendly signs for Corner Café's counter.",
    messages=[
        {"role": "user", "content": "Today's special is a pumpkin scone. Write the sign."},
    ],
)
for block in reply.content:
    print("block:", block.type)
    if block.type == "text":
        print(block.text)
print("stop_reason:", reply.stop_reason)
print("tokens in/out:", reply.usage.input_tokens, reply.usage.output_tokens)
