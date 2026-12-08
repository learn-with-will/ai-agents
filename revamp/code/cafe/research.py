# cafe/research.py
import anthropic
from anthropic.types import Message, MessageParam, ToolUnionParam

client = anthropic.Anthropic()
RESEARCH_TOOLS: list[ToolUnionParam] = [
    {"type": "web_search_20260318", "name": "web_search", "max_uses": 8},
    {"type": "web_fetch_20260318", "name": "web_fetch", "max_uses": 4,
     "citations": {"enabled": True}},
]
RESEARCH_SYSTEM = (
    "You research suppliers for Corner Café, a small café. Plan your searches, search, "
    "read the most useful pages, then check what is still missing and search again. "
    "Stop when every part of the question is answered or you have searched 8 times. "
    "Cite a source for every fact, and say plainly what you could not find.")


def research(question: str, max_continues: int = 3) -> Message:
    messages: list[MessageParam] = [{"role": "user", "content": question}]
    response = client.messages.create(
        model="claude-opus-5-5", max_tokens=16000, system=RESEARCH_SYSTEM,
        tools=RESEARCH_TOOLS, messages=messages)
    for _ in range(max_continues):
        if response.stop_reason != "pause_turn":
            break
        messages.append({"role": "assistant", "content": response.content})  # unchanged
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000, system=RESEARCH_SYSTEM,
            tools=RESEARCH_TOOLS, messages=messages)
    return response
