# cafe/fresh_start.py
from cafe.model import Message, Model, Reply

SUMMARY = ("Summarize this conversation between a customer and Corner Café's assistant so "
           "that a colleague can take over. Keep orders with their numbers, items and "
           "totals, open questions and what the customer prefers. Leave out small talk.")


def as_text(messages: list[Message]) -> str:
    """The conversation as plain text, without the provider's own items."""
    lines: list[str] = []
    for m in messages:
        if isinstance(m, str):
            lines.append(f"Customer: {m}")
        elif isinstance(m, Reply):
            lines += [f"Assistant: {m.text}"] if m.text else []
        else:
            lines += [f"({r.call.name} {r.call.args} returned: {r.output})" for r in m]
    return "\n".join(lines)


def last_exchanges(messages: list[Message], keep: int) -> list[Message]:
    """A new conversation that starts with the last few exchanges as text."""
    starts = [i for i, m in enumerate(messages) if isinstance(m, str)]
    recent = messages[starts[-keep]:] if len(starts) > keep else messages
    return ["The conversation so far:\n" + as_text(recent)]


def summarized(model: Model, messages: list[Message]) -> list[Message]:
    """A new conversation that starts with a summary of the old one."""
    reply = model.reply(SUMMARY, [as_text(messages)], [])
    return ["Summary of the conversation so far:\n" + reply.text]
