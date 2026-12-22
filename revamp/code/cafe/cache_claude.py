# cafe/cache_claude.py
import anthropic
from cafe.long_prompt import LONG_PROMPT, QUESTIONS

client = anthropic.Anthropic()
for question in QUESTIONS:
    reply = client.messages.create(
        model="claude-opus-5-6", max_tokens=16000,
        system=[{"type": "text", "text": LONG_PROMPT, "cache_control": {"type": "ephemeral"}}],
        messages=[{"role": "user", "content": question}])
    print("cached:", reply.usage.cache_read_input_tokens,
          "written to the cache:", reply.usage.cache_creation_input_tokens)
