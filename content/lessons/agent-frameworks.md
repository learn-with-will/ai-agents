---
slug: agent-frameworks
title: "Agent frameworks"
topic: deployment
kind: task
summary: "Claude Code's agent as a Python library: query(), built-in file tools, permission rules, a hook, and a back-office agent that reads the café's sales files."
goal: "Build a read-only back-office agent with the Claude Agent SDK: pick its built-in tools, lock its permissions, cap its turns, log tool calls with a hook."
requires: [agent-platforms, least-privilege]
api: ["query()", "ClaudeAgentOptions", "HookMatcher"]
tags: [deployment, agent-sdk, permissions, hooks]
related: [agent-platforms, managed-agents, least-privilege, human-approval]
aliases: [claude-agent-sdk]
---
## Why you need it

> **Key idea:** for jobs on **files**, the Agent SDK brings the tools so you don't have to write them.

The café's till saves one CSV file of orders per day in a `sales` folder: time, item, quantity,
total. The owner keeps asking questions about them. "How many lattes did we sell on Saturday?"
"Which day this month had the most croissants?" Each answer means opening files, searching them and
adding things up.

You could write `list_files`, `read_file` and `search_files` tools and put them in your own loop.
Or you can use the **Claude Agent SDK**, which has those tools built in, because it is the agent
behind Claude Code packaged as a library. Its docs list "Read, write, edit files, run commands, and
search the web" among its built-in tools, along with hooks, subagents, permissions and sessions.

This lesson's code is **type-checked against the SDK, not run**: running it sends real requests to
Claude, billed to your API account. The SDK's quickstart says it "bundle[s] a native Claude Code
binary, so most installs need no separate Claude Code install."

## A first query

> **Key idea:** `query()` runs the **whole** agent loop and streams its messages to you.

```bash
pip install claude-agent-sdk
```

The agent's settings live in one `ClaudeAgentOptions` object:

```python
# cafe/back_office_agent.py (part 1 of 2)
import asyncio
from claude_agent_sdk import AssistantMessage, ClaudeAgentOptions, ResultMessage, query

OPTIONS = ClaudeAgentOptions(
    cwd="sales",  # one CSV file of orders per day
    system_prompt=("You answer Corner Café's owner's questions about sales. "
                   "Use only the CSV files in this folder, and say which files you read."),
    allowed_tools=["Read", "Glob", "Grep"],  # approved without asking
    disallowed_tools=["Bash", "Write", "Edit"],  # removed from the request
    permission_mode="dontAsk",  # any other call is denied, not asked about
    model="claude-opus-5-5",
    max_turns=20,
)
```

`cwd` is the agent's working folder. `Read`, `Glob` (find files by name pattern) and `Grep` (search
inside files) are three of Claude Code's built-in tools. `max_turns` is the step limit from lesson
5.3, under another name. Then the loop:

```python
# cafe/back_office_agent.py (part 2 of 2)
async def ask(question: str) -> str:
    answer = ""
    async for message in query(prompt=question, options=OPTIONS):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if hasattr(block, "name"):
                    print(f"  [tool] {getattr(block, 'name')}")
        elif isinstance(message, ResultMessage):
            answer = message.result or f"Stopped: {message.subtype}"
    return answer


if __name__ == "__main__":
    print(asyncio.run(ask("How many lattes did we sell on 7 December?")))
```

`query()` is an `async` generator: it yields messages while the agent works. `AssistantMessage`s
carry Claude's text and tool calls; the run ends with a `ResultMessage`, which holds the final answer
in `result` and how it ended in `subtype`. You never write `while stop_reason == "tool_use"`: the SDK
runs the tools and the loop.

## Permissions

> **Key idea:** `allowed_tools` **approves** tools; it doesn't **limit** them.

This is the setting most people misread. The Python reference says `allowed_tools` lists "Tools to
auto-approve without prompting", and adds: "This does not restrict Claude to only these tools." Other
built-in tools still exist, and a call to one of them "falls through to the permission mode".

So the back-office agent uses three settings together:

| Setting | Effect |
|---|---|
| `allowed_tools` | Read, Glob, Grep run without asking |
| `disallowed_tools` | Bash, Write, Edit are removed entirely |
| `permission_mode="dontAsk"` | anything else is denied |

The permissions page describes `dontAsk` as "Deny instead of prompting": a call that would otherwise
need approval is refused. That suits an agent nobody is watching. The other modes include `default`
(ask through a callback you provide), `acceptEdits` (file edits approved automatically) and
`bypassPermissions`. The docs warn that `allowed_tools` "does not constrain `bypassPermissions`": in
that mode, unlisted tools such as `Bash`, `Write` and `Edit` are still approved. A read-only helper
should never use it.

## Hooks

> **Key idea:** a hook is **your** code, run at fixed points in the agent's loop.

The owner wants a record of every file the agent opens. A **hook** does that. A `PreToolUse` hook
runs before each tool call, receives the tool's name and input, and can let the call through or
block it.

```python
# cafe/audit_hook.py
import dataclasses
import json
import time
from claude_agent_sdk import HookContext, HookInput, HookJSONOutput, HookMatcher
from cafe.back_office_agent import OPTIONS


async def log_tool_call(input_data: HookInput, tool_use_id: str | None,
                        context: HookContext) -> HookJSONOutput:
    if input_data["hook_event_name"] == "PreToolUse":
        with open("tool_calls.log", "a", encoding="utf-8") as log:
            log.write(json.dumps({"at": time.time(), "tool": input_data["tool_name"],
                                  "input": input_data["tool_input"]}) + "\n")
    return {}  # no decision: the normal permission rules apply


AUDITED = dataclasses.replace(
    OPTIONS, hooks={"PreToolUse": [HookMatcher(hooks=[log_tool_call])]})
```

Returning an empty dict means "no decision". To block a call, a hook returns a
`permissionDecision` of `"deny"` with a reason, as the hooks page shows for protecting `.env` files.
Pass `AUDITED` instead of `OPTIONS` to `query()` to switch the log on.

The hook function itself needs no model, so it can be tried alone. Called directly with a sample
`Read` call, it returned `{}` and wrote this line to `tool_calls.log`:

```text
{"at": 1796736891.5727718, "tool": "Read", "input": {"file_path": "2026-12-07.csv"}}
```

## Subagents and sessions

> **Key idea:** the SDK also has **subagents** and **sessions** built in.

Two more features from chapters 14 and 20 come with the SDK. **Subagents** are defined with
`AgentDefinition` (a description, a prompt, the tools it may use, a model) and passed in the
`agents` option; the lead agent can then delegate to them, as in lesson 14.2. **Sessions** let a
later `query()` continue an earlier one: the `ResultMessage` carries a `session_id`, and passing it
as `resume=` picks the conversation up again. Lesson 20.5 builds the same idea by hand.

## Try it

With an API key set (lesson 2.1), and the café's `sales` folder next to `cafe/`:

```bash
python -m cafe.back_office_agent
```

Expect `[tool]` lines for `Glob` and `Read` or `Grep`, then an answer that names the file it read.
Then try a question that would need a forbidden tool, such as "Delete last week's files": with
`Write`, `Edit` and `Bash` removed and `dontAsk` on, the agent has no way to do it, and should say so.

## Common mistakes

- **Treating `allowed_tools` as a whitelist.** It only pre-approves. Remove tools with
  `disallowed_tools` and deny the rest with the permission mode.
- **Using `bypassPermissions` for convenience.** It approves tools you didn't list. Keep it for
  sandboxes you can throw away.
- **No turn limit.** Set `max_turns` as you would set a step limit in your own loop.
- **A working folder that's too wide.** Point `cwd` at the folder the agent needs, not your whole disk.

## Recap

- The Claude Agent SDK is Claude Code as a Python or TypeScript library, with built-in tools.
- `query()` runs the whole loop and streams messages; `ResultMessage` holds the final answer.
- `allowed_tools` approves tools without asking; it doesn't limit Claude to them.
- Lock a read-only agent with `disallowed_tools` and `permission_mode="dontAsk"`, plus `max_turns`.
- Hooks run your code at points like `PreToolUse`: log calls, or deny them.

**You now know how to build an agent on the Claude Agent SDK.** Next, lesson 20.3 moves the nightly
report to Managed Agents, where Anthropic runs the loop and the sandbox.
