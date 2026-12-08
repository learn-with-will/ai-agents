# cafe/streaming_reply.py
from anthropic.types import Message, MessageParam
from cafe.order_assistant import client
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS


def stream_reply(messages: list[MessageParam]) -> Message:
    with client.messages.stream(
        model="claude-opus-5-5", max_tokens=64000,
        system=SYSTEM_PROMPT_WITH_EXAMPLES, tools=TOOLS, messages=messages,
    ) as stream:
        for text in stream.text_stream:  # each piece as soon as it arrives
            print(text, end="", flush=True)
        print()
        return stream.get_final_message()  # the same Message that create() returns
