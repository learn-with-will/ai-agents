# cafe/effort.py
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    output_config={"effort": "low"},
    messages=[{"role": "user", "content": "Is 'flat white' a coffee or a tea? One word."}],
)
print([block.type for block in reply.content])
