# cafe/edited_request.py
import anthropic
from anthropic.types.beta import BetaMessage, BetaMessageParam
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS

client = anthropic.Anthropic()


def create(messages: list[BetaMessageParam]) -> BetaMessage:
    return client.beta.messages.create(
        model="claude-opus-5-5", max_tokens=16000,
        system=SYSTEM_PROMPT_WITH_EXAMPLES, tools=TOOLS, messages=messages,
        betas=["context-management-2025-06-27"],
        context_management={"edits": [{
            "type": "clear_tool_uses_20250919",
            "trigger": {"type": "input_tokens", "value": 30_000},
            "keep": {"type": "tool_uses", "value": 3},
            "exclude_tools": ["place_order"],
        }]},
    )
