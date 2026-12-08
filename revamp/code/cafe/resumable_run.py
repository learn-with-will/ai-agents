# cafe/resumable_run.py
from cafe.resumable import (TOOLS, SYSTEM_PROMPT, client, load, needs_approval,
                            pending_calls, run_tool_once, save)


def start_session(session_id: str, request: str) -> None:
    save({"id": session_id, "status": "running", "approved": [],
          "messages": [{"role": "user", "content": request}]})


def approve(session_id: str, tool_use_id: str) -> None:
    state = load(session_id)
    save({**state, "approved": state["approved"] + [tool_use_id], "status": "running"})


def run_session(session_id: str, max_steps: int = 10) -> str:
    state = load(session_id)
    for _ in range(max_steps):
        calls = pending_calls(state)
        if any(needs_approval(c, state) for c in calls):
            save({**state, "status": "waiting_for_approval"})
            return "waiting_for_approval"
        if calls:  # run them, results go in one message, then save
            results = [{"type": "tool_result", "tool_use_id": c.id,
                        "content": run_tool_once(c)} for c in calls]
            state["messages"].append({"role": "user", "content": results})
            save(state)
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000, system=SYSTEM_PROMPT,
            tools=TOOLS, messages=state["messages"])
        content = [block.to_dict() for block in response.content]
        state["messages"].append({"role": "assistant", "content": content})
        done = response.stop_reason != "tool_use"
        save({**state, "status": "done" if done else "running"})
        if done:
            return "done"
    return "step limit"
