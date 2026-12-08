# cafe/count.py
import anthropic
from anthropic.types import MessageParam
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS

client = anthropic.Anthropic()


def count_tokens(messages: list[MessageParam]) -> int:
    result = client.messages.count_tokens(
        model="claude-opus-5-5",
        system=SYSTEM_PROMPT_WITH_EXAMPLES,
        tools=TOOLS,
        messages=messages,
    )
    return result.input_tokens
