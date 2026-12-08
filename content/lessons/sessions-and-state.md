---
slug: sessions-and-state
title: "Sessions and state"
topic: deployment
kind: task
summary: "Save an agent's progress after every step so it can resume after a crash or a day-long approval: what to store, how to save safely, how long to keep it."
goal: "Save the café agent's conversation after every step, pause for an approval and resume the next day, and recover from a crash without repeating an order."
requires: [resilience, conversations]
api: ["json", "to_dict()", "tool_use id"]
aliases: [state-persistence-and-sessions]
tags: [deployment, sessions, state, approvals]
related: [resilience, human-approval, managed-agents, conversations]
---
## Why you need it

> **Key idea:** an agent's progress lives in one **list**; lose the list and you lose the work.

A company asks the café's assistant for "12 lattes for the office at 11". The café's rule is that
orders of more than 10 portions need the owner's yes. The owner reads messages in the morning. So
the agent must stop, wait overnight, and carry on when the answer comes, possibly in a different
process, after the café's computer has been restarted.

Everything the agent knows about this order is in its `messages` list (lesson 2.3): the request, the
stock check, the pending order call. As long as that list only lives in memory, a restart, a crash or
a deploy wipes it. This lesson saves it after every step, and makes resuming safe.

> **Session:** one agent conversation with an ID, saved so that it can stop and carry on later.

## What to store

> **Key idea:** store **enough** to carry on, and nothing you'd regret keeping.

| Store | Why |
|---|---|
| The messages | the whole conversation, tool calls included |
| A status | running, waiting for approval, or done |
| Approvals given | which pending calls a person said yes to |
| When it was saved | to clean up old sessions |

The messages already contain the plan (lesson 12.1 put it in tool calls) and every tool result. Don't
store your API key, and think twice about customer details: a saved session is customer data, with
all the rules that brings.

## Saving safely

> **Key idea:** write a **new** file and swap it in, so a crash never leaves half a file.

```python
# cafe/sessions.py (part 1 of 2)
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
```

Claude's replies arrive as SDK objects (`TextBlock`, `ToolUseBlock`, thinking blocks), which `json`
can't write. Every SDK object has `to_dict()`, which turns it into plain data, including the thinking
blocks you must pass back unchanged (lesson 5.1).

```python
# cafe/sessions.py (part 2 of 2)
def save(state: dict) -> None:
    SESSIONS.mkdir(exist_ok=True)
    state = {**state, "saved_at": time.time(),
             "messages": [as_plain(m) for m in state["messages"]]}
    tmp = SESSIONS / f"{state['id']}.tmp"
    tmp.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
    tmp.replace(SESSIONS / f"{state['id']}.json")  # the old file or the new one, never half


def load(session_id: str) -> dict:
    return json.loads((SESSIONS / f"{session_id}.json").read_text(encoding="utf-8"))
```

`replace` swaps the finished temporary file in for the old one in a single step, so a crash leaves
either the previous save or the new one. A JSON file per session is enough for a café; a bigger
system would use a database table, with the same fields.

## Pausing for approval

> **Key idea:** if the last message holds an **unanswered** tool call, the session isn't finished.

```python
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
```

A saved session whose last message is Claude's, with `tool_use` blocks in it, is waiting for those
tools to run. If one of them needs approval that hasn't been given, the session stays paused.

## The resumable loop

> **Key idea:** save after **every** step, and start each run from the saved file.

```python
# cafe/resumable_run.py (part 1 of 2)
from cafe.resumable import (TOOLS, SYSTEM_PROMPT, client, load, needs_approval,
                            pending_calls, run_tool_once, save)


def start_session(session_id: str, request: str) -> None:
    save({"id": session_id, "status": "running", "approved": [],
          "messages": [{"role": "user", "content": request}]})


def approve(session_id: str, tool_use_id: str) -> None:
    state = load(session_id)
    save({**state, "approved": state["approved"] + [tool_use_id], "status": "running"})
```

`start_session` saves a new session; `approve` records a person's yes. The loop itself:

```python
# cafe/resumable_run.py (part 2 of 2)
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
```

`run_session` doesn't care whether it's the first run or a resume: it always starts from the file.
Tools run through `run_tool_once` from lesson 20.4, keyed by the `tool_use` id. That matters when a
crash comes **after** an order was placed but **before** its result was saved: on resume, the same
call runs again, and returns the saved order instead of placing a new one.

## Try it

This was checked with the course's stand-in model, which plays Claude from a script: it checks
latte stock, asks to order 12, then confirms. The test starts the session, approves the pending order,
cuts the power (an error raised just after the order is placed, before the save), and runs again:

```text
1. waiting_for_approval
   saved: ['approved', 'id', 'messages', 'saved_at', 'status'] | messages: 4 | waiting on: place_order {'item': 'latte', 'quantity': 12}
2. crashed: power cut | orders so far: [["latte", 12]]
3. done | orders: [["latte", 12]]
   status: done | messages: 6 | file: ['s-001.json']
```

Line 1: the agent stopped with 4 messages saved and the order call pending. Line 2: after approval,
the order went through, then the "crash" lost the save. Line 3: the resumed run repeated the call,
got the saved result back, and finished. There is still exactly one order, and the stand-in confirmed
that every request it received was a valid conversation.

## How long to keep it

> **Key idea:** delete finished sessions on a **schedule** you chose on purpose.

A session holds what customers wrote. Decide how long you need it: until the order is collected, for
a week of support questions, or as long as your accounting rules require. Then delete it, for
example with a nightly job that removes files whose `saved_at` is older than that. Managed Agents
keeps sessions on Anthropic's side until you delete them (lesson 20.3); the same decision applies.

## Common mistakes

- **Saving only at the end.** A crash loses everything since the start. Save after every step.
- **Writing the file in place.** A crash mid-write corrupts it. Write a temporary file and swap it in.
- **Saving only the text.** Store the full content blocks, with tool calls and thinking blocks, or the
  resumed conversation won't be valid.
- **Repeating side effects on resume.** Key tools with side effects by `tool_use` id (lesson 20.4).
- **Keeping sessions forever.** They hold customer data; delete them when you no longer need them.

## Recap

- An agent's progress is its messages list; save it, with a status, after every step.
- Convert SDK blocks with `to_dict()`, and write a temporary file before swapping it in.
- A last message with unanswered tool calls means the session is paused, for example for approval.
- Resume always starts from the saved file; idempotent tools stop a repeated step doing harm twice.
- Decide how long sessions are kept, and delete them on schedule.

**You now know how to make an agent's work survive a crash or a long wait.** Next, lesson 20.6 covers
changing an agent safely: model versions, prompt versions and rollouts.
