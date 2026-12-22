# cafe/limited_assistant.py
from cafe.assistant import SYSTEM
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."


def ask(request: str, limits: Limits) -> str:
    model = get_model()
    messages: list[Message] = [request]
    while (reason := limits.exceeded()) is None:
        reply = model.reply(SYSTEM, messages, TOOLS)
        limits.record(reply)
        messages.append(reply)
        if reply.stop == "answer":
            return reply.text
        if reply.stop != "tools":
            reason = f"reply {reply.stop}"
            break
        messages.append(run_tools(reply.tool_calls))
    print(f"  [stopped] {reason} after {limits.steps} steps, {limits.tokens} tokens")
    return HANDOVER
