# cafe/count_claude.py
import anthropic
from cafe.prompts import SYSTEM_PROMPT

result = anthropic.Anthropic().messages.count_tokens(
    model="claude-opus-5-6", system=SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Two lattes, please."}])
print(result.input_tokens)
