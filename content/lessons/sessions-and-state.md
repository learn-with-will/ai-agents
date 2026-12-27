---
slug: sessions-and-state
title: "Sessions and state"
topic: deployment
kind: task
summary: "Save an agent's work after every step so that it can stop for an approval, survive a crash and continue later without ordering twice."
goal: "Save and load a conversation with everything the model needs, pause for an approval, and continue without repeating an order."
requires: [resilience, conversations]
youtube: BbTg5rFcUDQ
youtubeLength: "2:35"
api: ["save()", "load()", "run_session()"]
aliases: [state-persistence-and-sessions]
tags: [deployment, sessions, state, approvals]
related: [resilience, human-approval, managed-agents, conversations]
---
## Why you need it

The owner wants to approve large orders, and the owner is at the market until the evening. The agent can't wait in memory all day. If the server restarts, everything is gone.

So the agent has to save its work, stop, and continue later, perhaps on another computer.

> **Session:** one conversation with an agent, with everything needed to continue it.

> **State:** the data that describes where an agent's work stands at a certain moment.

## What to save

For our agents, the list of messages is almost everything. It holds the customer's words, the model's replies and the results of the tools. Two things come with it: whether the session is running, waiting or done, and which calls a person has approved.

Save the replies complete, with the provider's own items. If you save only the text, the tool calls and the reasoning are missing, and the conversation can't continue. Our adapters already keep these items as plain data, so they can go into a file:

```python
# cafe/sessions.py (part 1 of 2)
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
```

Saving and loading:

```python
# cafe/sessions.py (part 2 of 2)
def save(session_id: str, status: str, approved: list[str], messages: list[Message]) -> None:
    FOLDER.mkdir(exist_ok=True)
    state = {"status": status, "approved": approved, "messages": [to_data(m) for m in messages]}
    temporary = FOLDER / f"{session_id}.tmp"
    temporary.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
    temporary.replace(FOLDER / f"{session_id}.json")  # swap in one step


def load(session_id: str) -> tuple[str, list[str], list[Message]]:
    state = json.loads((FOLDER / f"{session_id}.json").read_text(encoding="utf-8"))
    return state["status"], state["approved"], [from_data(m) for m in state["messages"]]
```

`save` first writes a temporary file and then swaps it in. If the power fails while it is writing, the old file is still complete. A real system would use a database.

## Save after every step

This version of the loop always starts from the saved file. It doesn't matter whether it's the first run or the fifth:

```python
# cafe/resumable.py (part 1 of 2)
from cafe.config import get_model
from cafe.model import Reply, ToolCall, ToolResult
from cafe.once import run_once
from cafe.prompts import SYSTEM_PROMPT
from cafe.sessions import load, save
from cafe.tools import TOOLS


def needs_approval(call: ToolCall, approved: list[str]) -> bool:
    big = call.name == "place_order" and call.args.get("quantity", 0) > 10
    return big and call.id not in approved
```

The loop itself:

```python
# cafe/resumable.py (part 2 of 2)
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
```

Look at what the last message is:

- a finished reply: the session is done;
- a reply with tool calls: they haven't been answered, so run them, or wait for approval;
- anything else: it's the model's turn.

If a call needs approval, the function saves the session as waiting and returns. Nothing stays in memory. When the owner agrees, another program adds the call's id to `approved` and calls `run_session` again.

The tools run through `run_once` from lesson 20.4. If the program stops after an order and before the session is saved, the same call runs again on the next start and gets the old result.

## Try it

The script orders twelve lattes, gets a yes, and then acts as if the last saves had been lost:

```python
# try_resumable.py
from cafe import shop
from cafe.model import Reply
from cafe.resumable import run_session
from cafe.sessions import load, save

save("s-001", "running", [], ["Twelve lattes for a meeting, please. Yes, I'm sure."])
print("1.", run_session("s-001"))
status, approved, messages = load("s-001")
last = messages[-1]
assert isinstance(last, Reply), "the model didn't ask to order, run it again"
calls = [c.id for c in last.tool_calls]
save("s-001", "running", calls, messages)  # a person said yes
print("2.", run_session("s-001"))
save("s-001", "running", calls, messages)  # as if the last saves had been lost in a crash
print("3.", run_session("s-001"))
print("orders:", shop.ORDERS)
```

With `qwen3:8b`:

```text
1. waiting for approval: call_qmzb1sow {'item': 'latte', 'quantity': 12}
2. Your order of 12 lattes (€42.00 total) has been placed! Come by soon to pick them up. Let me know if you need anything else. ☕
3. Your order (ID 1) for 12 lattes (€42.00 total) is on its way! Let me know if you need anything else. ☕
orders: [{'id': 1, 'item': 'latte', 'quantity': 12, 'total': 42.0}]
```

At step 1 the program stopped and waited for a yes. At step 2 it placed the order. Step 3 started again from the older file, so the same call ran a second time, and `run_once` returned the old result. The shop has one order, and that is the line to look at.

## Ready-made sessions

Agent SDKs have sessions of their own. OpenAI's [Agents SDK](https://openai.github.io/openai-agents-python/sessions/) can store them in a database, and a run that waits for approval can be saved and resumed. Google's [ADK](https://adk.dev/sessions/) has a session service, and LangGraph saves the state of a graph after each step with [checkpoints](https://docs.langchain.com/oss/python/langgraph/persistence). Gemini and OpenAI can also keep the conversation on their side (lesson 2.3).

## How long to keep them

A session contains what customers wrote. Decide when it can go: when the order has been picked up, after a week for questions, or as long as your accounting requires. Then delete it automatically.

When you change the instructions or the tools, think about sessions that are still open. The safest way is to finish them with the version they started with (lesson 20.6).

## Common mistakes

- Saving only at the end of a run.
- Saving only the text of the replies.
- Overwriting the only copy of a file.
- Tools that aren't safe to repeat.
- Keeping every session forever.

## Recap

- An agent's state is mainly its list of messages, complete with the provider's items.
- Save after every step, and always start from the saved state.
- An unanswered tool call shows where to continue.
- For approval, save, stop, and continue when the answer arrives.
- Decide how long to keep sessions, and delete them after that.

Next, lesson 20.6 changes a running agent safely.
