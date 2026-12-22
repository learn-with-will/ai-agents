---
slug: long-term-memory
title: "Long-term memory"
topic: memory
kind: task
summary: "Save a regular's usual order with consent and load it at the start of a chat, then give an agent Anthropic's memory tool: a folder of notes it manages."
goal: "Store, load and delete a customer's usual order with consent, and run Anthropic's memory tool with the SDK's file-based helper and its path checks."
requires: [agent-memory, agent-runners]
api: ["memory_20250818", "BetaLocalFilesystemMemoryTool"]
aliases: [episodic-memory-stores, semantic-memory-stores]
tags: [memory, memory-tool, privacy, python]
related: [agent-memory, context-management, agent-runners, retrieval-augmented-generation]
---
## Why you need it

> **Key idea:** long-term memory is **your code** saving data and putting it back into the context.

Lesson 9.1 decided what the café may remember: a regular's usual order (with their agreement) and the
café's own notes, such as supplier delivery days. Never allergies, never payment details, and nothing
a customer asks to forget.

This lesson builds both. First, a small store for regulars that your code controls completely. Then
Anthropic's **memory tool**, where the agent itself decides what to write down and when to read it.

## A store for regulars

> **Key idea:** saving needs **consent**, and forgetting must be one call.

The store is a JSON file keyed by a customer ID. It saves only one fact, the usual order, and only
when the customer has agreed:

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

Reading and deleting:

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

A customer ID (from the café's loyalty card, say) is better than a name: names repeat, and the file
then holds as little personal data as possible. A real café would use a database, but the rules stay
the same: one clear purpose, consent before saving, deletion on request.

## Loading it into the chat

> **Key idea:** your code adds the memory to the **system prompt** when a known customer starts a chat.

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

The added line tells Claude three things: what the memory says, that it may be out of date (confirm
before ordering), and what it doesn't cover. Pass `system_prompt_for(customer_id)` as `system` in
project 5.5's `take_turn` instead of the fixed prompt.

## Try it

This runs without the API, in an empty folder:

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

Its output:

```text
Not saved: the customer didn't agree.
Saved the usual order for cust-0042.
recall: two oat lattes
This customer's saved usual order: two oat lattes. Offer it, but confirm before ordering. It says nothing about allergies; never rely on it for those.
Deleted everything stored about cust-0042.
recall after forget: None
```

## The memory tool

> **Key idea:** with the memory tool, the **agent** keeps its own notes in a folder you control.

For notes that don't belong to one customer (suppliers, routines, past problems), the agent can manage
memory itself. Anthropic's memory tool page describes it: "Claude can create, read, update, and delete
files that persist between sessions." It's an Anthropic-defined client tool (lesson 4.4): you add
`{"type": "memory_20250818", "name": "memory"}` to `tools`, and your code runs each operation.

The tool's commands work on paths under `/memories`: `view`, `create`, `str_replace`, `insert`,
`delete` and `rename`. The API also adds an instruction to the system prompt telling Claude to view its
memory directory before doing anything else. The Python SDK ships a ready-made, file-based backend,
`BetaLocalFilesystemMemoryTool`, which works with the Tool Runner from lesson 5.4:

```python
# cafe/memory_tool.py
import anthropic
from anthropic.tools import BetaLocalFilesystemMemoryTool

client = anthropic.Anthropic()
memory = BetaLocalFilesystemMemoryTool(base_path="./cafe_memory")


def ask(request: str) -> str:
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-5", max_tokens=16000, max_iterations=10,
        system="You help Corner Café's staff. Only remember facts about café "
               "suppliers and routines; never store customers' personal details.",
        tools=[memory],
        messages=[{"role": "user", "content": request}],
    )
    final = runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
```

This was run with the stand-in model, scripted to view the folder, create a note, and then try a
path that escapes the folder. The results came from the SDK's real backend:

```text
Here're the files and directories up to 2 levels deep in /memories, excluding hidden items:
0B	/memories
File created successfully at: /memories/suppliers.md
Path /memories/../secrets.txt would escape /memories directory
```

The note landed on disk as `cafe_memory/memories/suppliers.md`. The third call was refused and sent
back with `is_error: true`. The docs warn that "a malicious path such as
`/memories/../../secrets.env` can reach files outside the `/memories` directory", and that checking
every path is your job if you write your own backend.

## Keeping memory honest

> **Key idea:** memories need **updating**, expiring and deleting, like any other data.

- **Update.** When Sam switches to tea, overwrite the usual order; the memory tool's `str_replace`
  does the same for notes.
- **Expire.** The memory tool page suggests you "periodically delete memory files that haven't been
  accessed in a long time".
- **Filter.** The same page says "Claude usually refuses to write sensitive information to memory
  files. For stronger guarantees, add validation that strips sensitive data before your handler writes
  the file." The café's system prompt also limits what to keep.
- **Delete on request.** `forget()` for regulars; for notes, delete the files.

## Common mistakes

- **Saving without asking.** Store a customer's data only after they agree, and say what you keep.
- **Treating a memory as current.** Tell Claude to confirm remembered orders before placing them.
- **Writing your own memory backend without path checks.** Reject any path that resolves outside the
  memory folder.
- **Letting the memory folder grow forever.** Expire old notes and cap file sizes.

## Recap

- A store for regulars saves one fact, with consent, and deletes it in one call.
- Your code loads the memory into the system prompt, with a reminder to confirm it.
- The memory tool (`memory_20250818`) lets the agent manage notes under `/memories`; your code runs each command.
- The SDK's `BetaLocalFilesystemMemoryTool` stores notes as files and blocks paths that escape the folder.
- Update, expire, filter and delete memories; never rely on them for allergies.

**You now know how to give the café's agent a memory it can keep honest.** Next, chapter 10 gives it
the café's own documents, starting with lesson 10.1 on retrieval-augmented generation.
