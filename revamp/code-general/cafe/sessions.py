# cafe/sessions.py
import json
from dataclasses import asdict
from pathlib import Path
from typing import Any
from cafe.model import Message, Reply, ToolCall, ToolResult

FOLDER = Path("sessions")


def to_data(message: Message) -> Any:
    if isinstance(message, list):
        return [asdict(result) for result in message]
    return asdict(message) if isinstance(message, Reply) else message


def from_data(data: Any) -> Message:
    if isinstance(data, str):
        return data
    if isinstance(data, list):
        return [ToolResult(ToolCall(**d["call"]), d["output"], d["failed"]) for d in data]
    return Reply(**{**data, "tool_calls": [ToolCall(**c) for c in data["tool_calls"]]})


def save(session_id: str, status: str, approved: list[str], messages: list[Message]) -> None:
    FOLDER.mkdir(exist_ok=True)
    state = {"status": status, "approved": approved, "messages": [to_data(m) for m in messages]}
    temporary = FOLDER / f"{session_id}.tmp"
    temporary.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
    temporary.replace(FOLDER / f"{session_id}.json")  # swap in one step


def load(session_id: str) -> tuple[str, list[str], list[Message]]:
    state = json.loads((FOLDER / f"{session_id}.json").read_text(encoding="utf-8"))
    return state["status"], state["approved"], [from_data(m) for m in state["messages"]]
