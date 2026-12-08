# cafe/sessions.py
import json
import pathlib
import time

SESSIONS = pathlib.Path("sessions")


def as_plain(message: dict) -> dict:
    content = message["content"]
    if isinstance(content, str):
        return message
    return {"role": message["role"],
            "content": [c if isinstance(c, dict) else c.to_dict() for c in content]}


def save(state: dict) -> None:
    SESSIONS.mkdir(exist_ok=True)
    state = {**state, "saved_at": time.time(),
             "messages": [as_plain(m) for m in state["messages"]]}
    tmp = SESSIONS / f"{state['id']}.tmp"
    tmp.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
    tmp.replace(SESSIONS / f"{state['id']}.json")  # the old file or the new one, never half


def load(session_id: str) -> dict:
    return json.loads((SESSIONS / f"{session_id}.json").read_text(encoding="utf-8"))
