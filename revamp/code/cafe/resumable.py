# cafe/resumable.py
from cafe.config import get_model
from cafe.model import Reply, ToolCall, ToolResult
from cafe.once import run_once
from cafe.prompts import SYSTEM_PROMPT
from cafe.sessions import load, save
from cafe.tools import TOOLS


def needs_approval(call: ToolCall, approved: list[str]) -> bool:
    big = call.name == "place_order" and call.args.get("quantity", 0) > 10
    return big and call.id not in approved


def run_session(session_id: str, max_steps: int = 10) -> str:
    """Continue a saved session until it is done, waiting for a person, or at the limit."""
    _, approved, messages = load(session_id)
    model = get_model()
    for _ in range(max_steps):
        last = messages[-1]
        if isinstance(last, Reply) and last.stop != "tools":
            save(session_id, "done", approved, messages)
            return last.text
        if isinstance(last, Reply):  # calls that haven't been answered yet
            if waiting := [c for c in last.tool_calls if needs_approval(c, approved)]:
                save(session_id, "waiting", approved, messages)
                return f"waiting for approval: {waiting[0].id} {waiting[0].args}"
            messages.append([ToolResult(c, run_once(c)) for c in last.tool_calls])
        else:
            messages.append(model.reply(SYSTEM_PROMPT, messages, TOOLS))
        save(session_id, "running", approved, messages)
    return "stopped at the step limit"
