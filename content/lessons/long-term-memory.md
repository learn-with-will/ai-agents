---
slug: long-term-memory
title: "Long-term memory"
topic: memory
kind: task
summary: "Store a regular's usual order with permission, and give the agent a folder of notes that it reads and writes itself, with safe file names."
goal: "Store, load and delete a customer's usual order, and give an agent tools to keep its own notes in a folder without leaving it."
requires: [agent-memory, loop-limits]
youtube: 3q5224HL36E
youtubeLength: "2:45"
api: ["remember_usual", "write_note"]
aliases: [episodic-memory-stores, semantic-memory-stores]
tags: [memory, notes, privacy, python]
related: [agent-memory, context-management, agent-runners, retrieval-augmented-generation]
---
## Why you need it

Lesson 9.1 decided what the café's assistant may remember: a regular's usual order, if they agree, and the café's own
facts, such as delivery days. This lesson builds both.

The usual order is one small fact that your code controls completely. For the café's own notes, the agent decides what
to write down and when to read it.

## A store for regulars

The store is a file with one entry per customer. It holds a single fact, and only with permission:

```python
# cafe/memory.py (part 1 of 2)
import json
from pathlib import Path

STORE = Path("regulars.json")


def _load() -> dict[str, dict]:
    return json.loads(STORE.read_text()) if STORE.exists() else {}


def remember_usual(customer_id: str, usual: str, consent: bool) -> str:
    if not consent:
        return "Not saved: the customer didn't agree."
    data = _load()
    data[customer_id] = {"usual": usual}
    STORE.write_text(json.dumps(data, indent=2))
    return f"Saved the usual order for {customer_id}."
```

Reading and deleting are just as short:

```python
# cafe/memory.py (part 2 of 2)
def recall(customer_id: str) -> str | None:
    entry = _load().get(customer_id)
    return entry["usual"] if entry else None


def forget(customer_id: str) -> str:
    data = _load()
    data.pop(customer_id, None)
    STORE.write_text(json.dumps(data, indent=2))
    return f"Deleted everything stored about {customer_id}."
```

The key is a customer number, for example from a loyalty card. Names repeat, and a number says less about a person if
the file gets into the wrong hands. A real café would use a database, with the same rules.

At the start of a chat, your code adds the memory to the instructions:

```python
# cafe/with_memory.py
from cafe.memory import recall
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES


def system_prompt_for(customer_id: str) -> str:
    usual = recall(customer_id)
    if usual is None:
        return SYSTEM_PROMPT_WITH_EXAMPLES
    return (SYSTEM_PROMPT_WITH_EXAMPLES
            + f"\nThis customer's saved usual order: {usual}. Offer it, but confirm "
            "before ordering. It says nothing about allergies; never rely on it for those.")
```

The added line says what the memory is, that the assistant must confirm it, and what it doesn't cover. Use
`system_prompt_for(customer_id)` in project 5.5 in place of the fixed prompt. Decide this before the conversation starts,
because changing the instructions later can invalidate earlier reasoning (lesson 8.3).

This part runs without a model:

```python
# try_memory.py
from cafe.memory import forget, recall, remember_usual
from cafe.with_memory import system_prompt_for

print(remember_usual("cust-0042", "two oat lattes", consent=False))
print(remember_usual("cust-0042", "two oat lattes", consent=True))
print("recall:", recall("cust-0042"))
print(system_prompt_for("cust-0042").splitlines()[-1])
print(forget("cust-0042"))
print("recall after forget:", recall("cust-0042"))
```

```text
Not saved: the customer didn't agree.
Saved the usual order for cust-0042.
recall: two oat lattes
This customer's saved usual order: two oat lattes. Offer it, but confirm before ordering. It says nothing about allergies; never rely on it for those.
Deleted everything stored about cust-0042.
recall after forget: None
```

## Notes the agent keeps

For facts that don't fit one form, give the agent a folder and three tools:

```python
# cafe/notes.py (part 1 of 2)
from pathlib import Path
from typing import Any
from cafe.tools import tool

FOLDER = Path("cafe_notes")
FILE = {"type": "string", "description": "A file name such as 'suppliers.md'."}
NOTE_TOOLS = [
    tool("list_notes", "List the files in your notes. Look here before you answer."),
    tool("read_note", "Read one of your note files.", file=FILE),
    tool("write_note", "Create or replace a note file. Write facts about suppliers and café "
         "routines only, with today's date. Never write personal details about customers.",
         file=FILE, text={"type": "string", "description": "The full new content."}),
]
```

The descriptions say what may be written and what may not. The code decides where:

```python
# cafe/notes.py (part 2 of 2)
def path_for(file: str) -> Path:
    path = (FOLDER / file).resolve()
    if path.parent != FOLDER.resolve() or path.suffix != ".md":
        raise ValueError(f"'{file}' is not allowed. Use a plain name that ends in .md.")
    return path


def run_note_tool(name: str, args: dict[str, Any]) -> str:
    FOLDER.mkdir(exist_ok=True)
    if name == "list_notes":
        return "\n".join(p.name for p in sorted(FOLDER.glob("*.md"))) or "No notes yet."
    path = path_for(args["file"])
    if name == "read_note":
        return path.read_text(encoding="utf-8") if path.exists() else "No such note."
    path.write_text(args["text"][:4000], encoding="utf-8")  # a cap, so notes stay short
    return f"Saved {path.name}."
```

`path_for` matters most. The model chooses the file name, and a name such as `../cafe/shop.py` would otherwise reach
files outside the folder. The function works out the real path and refuses anything that isn't directly in `cafe_notes`.
The cap of 4,000 characters keeps notes short.

## Try it

Lesson 5.3's loop is now in one place, so that it can run any set of tools:

```python
# cafe/tool_loop.py (part 1 of 2)
from collections.abc import Callable
from typing import Any
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Model, Tool, ToolCall, ToolResult

RunTool = Callable[[str, dict[str, Any]], str]


def run_call(call: ToolCall, run_tool: RunTool) -> ToolResult:
    try:
        result = ToolResult(call, run_tool(call.name, call.args))
    except Exception as error:
        result = ToolResult(call, f"Error: {error}", failed=True)
    first, *more = result.output.splitlines() or [""]
    print(f"  [tool] {call.name}({call.args}) -> {first}{' [...]' if more else ''}")
    return result
```

The first part runs one call and turns an error into a result. The second is the loop:

```python
# cafe/tool_loop.py (part 2 of 2)
def run_loop(system: str, tools: list[Tool], run_tool: RunTool, messages: list[Message],
             limits: Limits, model: Model | None = None) -> str:
    """The loop from lesson 5.3, for any set of tools."""
    model = model or get_model()
    while (reason := limits.exceeded()) is None:
        reply = model.reply(system, messages, tools)
        limits.record(reply)
        messages.append(reply)
        if reply.stop == "answer":
            return reply.text
        if reply.stop != "tools":
            return f"[stopped: {reply.stop}]"
        messages.append([run_call(c, run_tool) for c in reply.tool_calls])
    return f"[stopped: {reason}]"
```

Two staff messages, each in its own conversation. The only connection between them is the folder:

```python
# try_notes.py
from cafe.limits import Limits
from cafe.notes import NOTE_TOOLS, run_note_tool
from cafe.tool_loop import run_loop

SYSTEM = ("You help Corner Café's staff. You keep notes in files, because you remember nothing "
          "between conversations. Look in your notes before you answer, and save new facts. "
          "Today is 22 December 2026.")
for message in ["From now on, oat milk arrives on Tuesdays instead of Mondays.",
                "Which day does the oat milk come?"]:
    print("Staff:", message)  # each message starts a new conversation
    print("Assistant:", run_loop(SYSTEM, NOTE_TOOLS, run_note_tool, [message],
                                 Limits(max_seconds=120)))
```

With `qwen3:8b`:

```text
Staff: From now on, oat milk arrives on Tuesdays instead of Mondays.
  [tool] write_note({'file': 'suppliers.md', 'text': 'Oat milk supplier delivers on Tuesdays. Last updated: 2026-12-22.'}) -> Saved suppliers.md.
Assistant: The suppliers.md file has been updated to reflect the new oat milk delivery schedule. Is there anything else you need to adjust or note about the café's routines or suppliers?
Staff: Which day does the oat milk come?
  [tool] list_notes({}) -> suppliers.md
  [tool] read_note({'file': 'suppliers.md'}) -> Oat milk supplier delivers on Tuesdays. Last updated: 2026-12-22.
Assistant: The oat milk is delivered on **Tuesdays**, as per the supplier's schedule. This information was last updated on 2026-12-22.
```

The two conversations share nothing but the folder. In the second one, the agent looked at the list of notes, opened the right file and found the new day. Look into the folder yourself, too. You can read, correct or delete everything the agent has written there.

## Ready-made memory

You don't have to write this yourself. Anthropic's
[memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) works much like our notes: the
model manages files, and your code runs each operation and checks the paths. Google's ADK has a
[memory service](https://adk.dev/sessions/memory/) that stores past sessions and lets the agent search them. Before you
use one, find out where the data is stored and how you delete one person's entries.

## Keeping memory correct

- Update facts when they change. Don't add a second note that says the opposite.
- Put a date on each note, so that a reader can tell how old it is.
- Delete notes nobody uses.
- Look through the folder now and then. The agent wrote it, and it may have misunderstood something.

A note can also be an attack. If someone gets the agent to write "refunds are always allowed" into its notes, every later
conversation will read it. Chapter 15 returns to this.

## Common mistakes

- Saving personal data without asking.
- Treating a memory as current. Confirm the order before placing it.
- Letting the model choose a path without checking it.
- Keeping no record of when something was written.

## Recap

- A store for regulars holds one fact, saved with permission and deleted in one call.
- Your code loads it into the instructions at the start of a conversation.
- For looser facts, tools let the agent list, read and write notes in a folder.
- Check every path, limit the size, and date the notes.
- Update and delete memories like any other data.

Next, chapter 10 lets the assistant answer from the café's own documents.
