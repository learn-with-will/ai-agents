# cafe/choice_claude.py
import anthropic
from cafe.tools import TOOLS

reply = anthropic.Anthropic().messages.create(
    model="claude-haiku-5-5", max_tokens=16000,  # Opus 5.6 rejects "any" with a 400 error
    messages=[{"role": "user", "content": "Two teas, please."}],
    tools=[{"name": t["name"], "description": t["description"],
            "input_schema": t["parameters"]} for t in TOOLS],
    tool_choice={"type": "any"},  # must call a tool
)
print([block.type for block in reply.content])
