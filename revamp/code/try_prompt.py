# try_prompt.py
import anthropic
from cafe.prompts import SYSTEM_PROMPT

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, system=SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Do the scones have nuts?"}],
)
print("".join(b.text for b in reply.content if b.type == "text"))
