# cafe/cached_request.py
from anthropic.types import Message, MessageParam, TextBlockParam, Usage
from cafe.order_assistant import client
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS

SYSTEM: list[TextBlockParam] = [{"type": "text", "text": SYSTEM_PROMPT_WITH_EXAMPLES,
                                 "cache_control": {"type": "ephemeral"}}]


def ask_cached(messages: list[MessageParam]) -> Message:
    return client.messages.create(
        model="claude-opus-5-5", max_tokens=16000,
        tools=TOOLS, system=SYSTEM, messages=messages,
        cache_control={"type": "ephemeral"},  # automatic: moves along with the conversation
    )


def cache_report(usage: Usage) -> str:
    read = usage.cache_read_input_tokens or 0
    written = usage.cache_creation_input_tokens or 0
    total = read + written + usage.input_tokens
    return f"{total:,} input tokens: {read:,} read from cache, {written:,} written, " \
           f"{usage.input_tokens:,} not cached"
