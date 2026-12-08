# try_examples.py
import anthropic
from cafe.prompts import SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES

client = anthropic.Anthropic()
for prompt in (SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES):
    reply = client.messages.create(
        model="claude-opus-5-5", max_tokens=16000, system=prompt,
        messages=[{"role": "user", "content": "Something to eat with my latte?"}],
    )
    print("".join(b.text for b in reply.content if b.type == "text"), "\n---")
