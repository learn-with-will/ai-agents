# cafe/resumable.py
from anthropic.types import ToolUseBlock
from cafe.idempotent import run_tool_once
from cafe.order_assistant import client
from cafe.prompts import SYSTEM_PROMPT
from cafe.sessions import load, save
from cafe.tools import TOOLS

APPROVAL_OVER = 10  # orders of more than 10 portions wait for a person


def pending_calls(state: dict) -> list[ToolUseBlock]:
    last = state["messages"][-1]
    if last["role"] != "assistant":
        return []
    return [ToolUseBlock.model_validate(c) for c in last["content"] if c["type"] == "tool_use"]


def needs_approval(call: ToolUseBlock, state: dict) -> bool:
    quantity = call.input.get("quantity")
    big = call.name == "place_order" and isinstance(quantity, int) and quantity > APPROVAL_OVER
    return big and call.id not in state.get("approved", [])
