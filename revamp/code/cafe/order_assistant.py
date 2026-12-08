# cafe/order_assistant.py
import anthropic
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

client = anthropic.Anthropic()
HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."


def take_turn(messages: list[MessageParam], limits: Limits) -> str:
    while limits.exceeded() is None:
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM_PROMPT_WITH_EXAMPLES, tools=TOOLS, messages=messages,
        )
        limits.record(response.usage)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            return HANDOVER
        calls = [b for b in response.content if b.type == "tool_use"]
        print("  [tools]", "; ".join(f"{c.name} {c.input}" for c in calls))
        messages.append({"role": "user", "content": run_tools(calls)})
    return HANDOVER


def main() -> None:
    messages: list[MessageParam] = []
    print("Corner Café orders. An empty line ends the chat.")
    while request := input("You: ").strip():
        messages.append({"role": "user", "content": request})
        print("Café:", take_turn(messages, Limits(max_steps=8, max_seconds=60)))
    print("Orders taken:", shop.ORDERS)


if __name__ == "__main__":
    main()
