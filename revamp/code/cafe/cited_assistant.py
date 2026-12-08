# cafe/cited_assistant.py
from anthropic.types import Message, MessageParam, ToolResultBlockParam
from cafe.cited_search import search_cited
from cafe.search_docs import SEARCH_TOOL
from cafe.tool_loop import client

SYSTEM = ("You answer Corner Café customers from the café's documents only. Search first. "
          "If the documents don't answer, say so and suggest asking the staff.")


def ask_cited(question: str, max_steps: int = 4) -> Message | None:
    messages: list[MessageParam] = [{"role": "user", "content": question}]
    for _ in range(max_steps):
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000, system=SYSTEM,
            tools=[SEARCH_TOOL], messages=messages)
        if response.stop_reason != "tool_use":
            return response
        messages.append({"role": "assistant", "content": response.content})
        results: list[ToolResultBlockParam] = [
            {"type": "tool_result", "tool_use_id": b.id,
             "content": search_cited(str(b.input["query"]))}
            for b in response.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": results})
    return None
