---
slug: agent-that-goes-in-circles
title: "An agent that goes in circles"
topic: planning-and-reasoning
kind: troubleshoot
summary: "An agent repeats the same call, never finishes or overthinks a simple order: find the cause and fix it in the tools, the prompt and the loop."
goal: "Recognize an agent that goes in circles, trace it to unhelpful results, a missing way out or too much effort, and fix it."
requires: [planning, self-correction, loop-limits, model-choice]
api: ["guard_repeats"]
aliases: [over-reasoning-pitfalls]
tags: [troubleshooting, agent-loop, limits, effort]
related: [loop-limits, tool-results, planning, agent-costs]
---
## What you see

A customer asks for an oat latte. Nothing comes back for a long time, and then the customer reads that a member of staff will help. The log
shows the same call again and again:

```text
[tool] check_stock({'item': 'oat latte'}) -> Error
  [tool] check_stock({'item': 'oat latte'}) -> Error
  [tool] check_stock({'item': 'oat latte'}) -> Error
  [tool] check_stock({'item': 'oat latte'}) -> Error
  [tool] check_stock({'item': 'oat latte'}) -> Error
[stopped: step limit]
```

We broke the tool on purpose, so that it always answers "Error". The model is a stand-in, a small class that repeats its call until it gets a useful answer. When we gave the broken tool to `qwen3:8b`, it tried three tools and then stopped by itself. You can't rely on that, and a stand-in shows the same problem on every run.

Agents can go in circles in three ways:

| Pattern | What it looks like |
|---|---|
| Repeating | the same call, or nearly the same, over and over |
| Never finishing | the plan keeps growing, or one step is never done |
| Thinking too long | a simple order takes ages and many tokens |

## Why it happens

**The result says nothing useful.** "Error" could mean that the item doesn't exist, that the system is down or that the input was wrong. Trying
again is a reasonable guess, and here it is the wrong one. The real tool would have said that "oat latte" isn't on the menu.

**There is no way out.** The planner in lesson 12.1 may answer "only when every step is done". If a step can't be done, those instructions leave
the agent stuck.

**The model does more than the job needs.** A high reasoning effort on a simple order costs time and tokens. It can also lead a model to check
things that nobody asked about.

## How to fix it

**1. Write useful results.** Say what happened and what to do next (lesson 6.2). In lesson 11.3, listing the menu in the error message was enough
for the model to find the right name by itself.

**2. Stop repeats in code.** This guard counts identical calls. After the second one, it answers instead of the tool:

```python
# cafe/repeat_guard.py
import json
from collections import Counter
from typing import Any
from cafe.tool_loop import RunTool


def guard_repeats(run_tool: RunTool, max_same: int = 2) -> RunTool:
    """Answer for the tool once the same call with the same inputs has run max_same times."""
    seen: Counter[str] = Counter()

    def guarded(name: str, args: dict[str, Any]) -> str:
        key = name + json.dumps(args, sort_keys=True)
        seen[key] += 1
        if seen[key] > max_same:
            return (f"You already called {name} with these inputs {seen[key] - 1} times and the "
                    "answer won't change. Use what you have, or tell the customer.")
        return run_tool(name, args)

    return guarded
```

It wraps any tool function, so the loop stays the same. This script runs both versions:

```python
# try_circles.py (part 1 of 2)
from cafe.assistant import SYSTEM
from cafe.limits import Limits
from cafe.model import Reply, ToolCall
from cafe.repeat_guard import guard_repeats
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS


class Stubborn:
    """A stand-in that repeats its call until a result tells it to stop."""

    def reply(self, system, messages, tools, schema=None) -> Reply:
        last = messages[-1]
        if isinstance(last, list) and "won't change" in last[0].output:
            return Reply("Sorry, we don't have an oat latte.", [], "answer", 400, 20, [])
        call = ToolCall("call_1", "check_stock", {"item": "oat latte"})
        return Reply("", [call], "tools", 400, 20, [])
```

The second half breaks the tool and runs both versions:

```python
# try_circles.py (part 2 of 2)
def broken(name: str, args: dict) -> str:
    return "Error"


for title, run_tool in [("as it was", broken), ("with the guard", guard_repeats(broken))]:
    print(f"--- {title}")
    print(run_loop(SYSTEM, TOOLS, run_tool, ["An oat latte, please."], Limits(max_steps=5),
                   Stubborn()))
```

With the guard:

```text
[tool] check_stock({'item': 'oat latte'}) -> Error
  [tool] check_stock({'item': 'oat latte'}) -> Error
  [tool] check_stock({'item': 'oat latte'}) -> You already called check_stock with these inputs 2 times and the answer won't change. Use what you have, or tell the customer.
Sorry, we don't have an oat latte.
```

The third call never reaches the tool. The guard's answer tells the model what to do instead, and the stand-in follows it. A real model may need a clearer hint, so read a few runs. Don't use this guard for tools whose answer can change while the agent waits, such as the status of a delivery.

**3. Give the agent a way out.** Add a sentence to the instructions, next to the rule it could get stuck on: "If a step can't be done after two
tries, mark it as blocked, tell the customer what you found, and stop."

**4. Lower the effort for simple jobs.** Set it for each kind of task and compare the results (lesson 2.4).

**5. Keep the step limit.** It doesn't cure anything, but it turns an endless run into a hand-over.

A guard like this doesn't suit every tool. Asking for the status of a delivery three times can be right, because the answer may change. Set the
limit for each tool, or leave such tools out.

## Recap

- Agents go in circles by repeating a call, by never finishing, or by thinking too long about something simple.
- The usual causes are results that say nothing, instructions with no way out, and too much effort.
- Fix the results first. Then add a guard in code and a way to stop.
- The step limit stays in place, whatever else you do.

Next, chapter 13 looks at workflows, where your code sets the steps.

Sources, checked 22 December 2026: advice on tool results from
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling) and
[Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents); reasoning levels at
[Google](https://ai.google.dev/gemini-api/docs/thinking) and [OpenAI](https://developers.openai.com/api/docs/guides/reasoning).
