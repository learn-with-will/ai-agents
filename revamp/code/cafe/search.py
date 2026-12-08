# cafe/search.py
import anthropic
from anthropic.types import MessageParam, ToolUnionParam

client = anthropic.Anthropic()
WEB_SEARCH: ToolUnionParam = {
    "type": "web_search_20260318", "name": "web_search", "max_uses": 3,
}


def search(question: str) -> str:
    messages: list[MessageParam] = [{"role": "user", "content": question}]
    text = ""
    for _ in range(5):  # a paused turn can pause again; cap the continuations
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            tools=[WEB_SEARCH], messages=messages,
        )
        messages.append({"role": "assistant", "content": response.content})
        print(response.stop_reason, [b.type for b in response.content])
        text = "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "pause_turn":
            break
    return text
