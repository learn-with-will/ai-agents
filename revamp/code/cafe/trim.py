# cafe/trim.py
from anthropic.types import MessageParam


def customer_turns(messages: list[MessageParam]) -> list[int]:
    """Positions of the customer's own messages (not tool results)."""
    return [i for i, m in enumerate(messages)
            if m["role"] == "user" and isinstance(m["content"], str)]


def trim(messages: list[MessageParam], keep: int) -> list[MessageParam]:
    """Keep the last `keep` customer messages and everything after them."""
    starts = customer_turns(messages)
    if len(starts) <= keep:
        return messages
    return messages[starts[-keep]:]
