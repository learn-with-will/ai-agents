# cafe/order_assistant.py
from cafe import shop
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Model
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."


def take_turn(model: Model, messages: list[Message], limits: Limits) -> str:
    while limits.exceeded() is None:
        reply = model.reply(SYSTEM_PROMPT_WITH_EXAMPLES, messages, TOOLS)
        limits.record(reply)
        messages.append(reply)
        if reply.stop == "answer":
            return reply.text
        if reply.stop != "tools":
            break
        results = run_tools(reply.tool_calls)
        for r in results:
            print(f"  [tool] {r.call.name}({r.call.args}) -> {r.output}")
        messages.append(results)
    return HANDOVER


def main() -> None:
    model, messages = get_model(), []
    print("Corner Café orders. An empty line ends the chat.")
    while request := input("You: ").strip():
        messages.append(request)
        print("Café:", take_turn(model, messages, Limits(max_steps=8, max_seconds=120)))
    print("Orders taken:", shop.ORDERS)


if __name__ == "__main__":
    main()
