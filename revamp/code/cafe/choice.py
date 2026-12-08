# cafe/choice.py
import anthropic
from anthropic.types import MessageParam
from cafe.tools import TOOLS

client = anthropic.Anthropic()
messages: list[MessageParam] = [{"role": "user", "content": "Two teas, please."}]

# One tool call per reply at most; Claude still decides whether to call one.
one_at_a_time = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, tools=TOOLS, messages=messages,
    tool_choice={"type": "auto", "disable_parallel_tool_use": True},
)
print("auto, one at a time:", one_at_a_time.stop_reason)

try:  # forcing a tool: rejected by Opus 5.5
    client.messages.create(
        model="claude-opus-5-5", max_tokens=16000, tools=TOOLS, messages=messages,
        tool_choice={"type": "tool", "name": "check_stock"},
    )
except anthropic.BadRequestError as err:
    print("forced:", err.status_code, err.body)
