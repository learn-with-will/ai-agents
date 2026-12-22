# cafe/effort_claude.py
import anthropic

reply = anthropic.Anthropic().messages.create(
    model="claude-opus-5-6", max_tokens=16000,
    messages=[{"role": "user", "content": "Is a flat white a coffee or a tea? One word."}],
    output_config={"effort": "low"},
)
print("".join(b.text for b in reply.content if b.type == "text"))
