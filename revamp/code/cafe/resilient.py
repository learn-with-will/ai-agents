# cafe/resilient.py
import threading
import anthropic
from anthropic.types import Message, MessageParam
from cafe.prompts import SYSTEM_PROMPT
from cafe.tools import TOOLS

client = anthropic.Anthropic(max_retries=4, timeout=60.0)
LUNCH_RUSH = threading.BoundedSemaphore(4)  # at most 4 requests from this app at once
BUSY = "Sorry, we can't take orders by chat right now. Please order at the counter."


def reply(messages: list[MessageParam]) -> Message | None:
    try:
        with LUNCH_RUSH:
            return client.messages.create(
                model="claude-opus-5-5", max_tokens=16000,
                system=SYSTEM_PROMPT, tools=TOOLS, messages=messages)
    except (anthropic.RateLimitError, anthropic.InternalServerError,
            anthropic.APIConnectionError) as error:
        print(f"  [gave up] {type(error).__name__} after the SDK's retries")
        return None  # the caller hands over to staff with BUSY
