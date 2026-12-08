---
slug: agent-that-goes-in-circles
title: "An agent that goes in circles"
topic: planning-and-reasoning
kind: troubleshoot
summary: "The same tool call again and again, a plan that never finishes, long thinking on a simple order: the causes, and fixes in the tools, prompt and loop."
goal: "Recognise an agent going in circles, trace it to unhelpful results, a missing way out or too much effort, and fix it with code and prompt changes."
requires: [planning, self-correction, loop-limits, models-and-effort]
api: ["guard_repeats", "output_config.effort"]
aliases: [over-reasoning-pitfalls]
tags: [troubleshooting, agent-loop, limits, effort]
related: [loop-limits, tool-results, planning, agent-costs]
---
## What you see

A customer asks for "an oat latte, please", and nothing comes back for a long time. Then the
customer sees the hand-over message from lesson 5.3, and the terminal shows this:

```text
  [tool] check_stock {'item': 'oat latte'}
         -> Error
  [tool] check_stock {'item': 'oat latte'}
         -> Error
  [tool] check_stock {'item': 'oat latte'}
         -> Error
  [tool] check_stock {'item': 'oat latte'}
         -> Error
  [tool] check_stock {'item': 'oat latte'}
         -> Error
[stopped: step limit]
```

That run used a stand-in model scripted to repeat itself, and a tool that only ever says "Error".
The pattern is real, though, and comes in three shapes:

| Shape | What it looks like |
|---|---|
| Repeating | the same call with the same input, over and over |
| Never finishing | the plan keeps growing or a step is never ticked |
| Overthinking | a simple order takes long and many tokens |

All three cost money and the customer's patience, and the step limit is the only thing ending them.

## Why it happens

**The tool result gives nothing to work with.** "Error" doesn't say whether the item doesn't exist,
the system is down, or the input was wrong. With nothing new to reason from, trying again is a
reasonable guess, and it's the wrong one. The real `run_tool` from lesson 4.2 would have said
"'oat latte' is not on the menu.", which leaves no reason to ask again.

**There's no way out.** The catering prompt in lesson 12.1 says to answer "only when every step is
ticked". If a step can't be done (stock that won't change, a supplier who doesn't answer), the agent
is told to keep going and given no permission to stop. A plan that keeps adding "check again" steps
is the same problem.

**More effort than the job needs.** On Claude Opus 5.5 thinking is always on, and how much the model
thinks follows `effort` (lesson 2.4). The effort docs describe `low` as "Most efficient. Significant
token savings with some capability reduction", suited to "Simpler tasks that need the best speed and
lowest costs". A two-latte order at a high effort setting may spend far more thinking than it needs.

## How to fix it

**1. Make every result informative.** A result should say what happened and what the agent can do
next. Lesson 6.2 covers this in depth; the short version is: never return a bare "Error". Say
"'oat latte' is not on the menu; items are: latte, flat white, tea, scone, croissant."

**2. Catch repeats in code.** Even with good results, add a guard. This wrapper counts calls with the
same name and input and, past a limit, answers for the tool instead of running it:

```python
# cafe/repeat_guard.py
import json
from collections import Counter
from cafe.tool_loop import RunTool


def guard_repeats(run_tool: RunTool, max_same: int = 2) -> RunTool:
    seen: Counter[str] = Counter()

    def guarded(name: str, args: dict) -> str:
        key = name + json.dumps(args, sort_keys=True)
        seen[key] += 1
        if seen[key] > max_same:
            return (f"You already called {name} with these inputs {seen[key] - 1} times "
                    "and the answer won't change. Use what you have, or tell the customer.")
        return run_tool(name, args)

    return guarded
```

It wraps any tool function, so the loop doesn't change: pass `guard_repeats(run_tool)` to `run_loop`
(lesson 12.1) instead of `run_tool`. `json.dumps(..., sort_keys=True)` makes the same input give the
same key, whatever the order of its fields. Here is the same scripted run with the guard, still with
the unhelpful tool:

```text
  [tool] check_stock {'item': 'oat latte'}
         -> Error
  [tool] check_stock {'item': 'oat latte'}
         -> Error
  [tool] check_stock {'item': 'oat latte'}
         -> You already called check_stock with these inputs 2 times and the answer won't change. Use what you have, or tell the customer.
Sorry, we don't have an oat latte on the menu. Would a latte do?
```

The guard's message is real output; the final reply is the stand-in's scripted answer, standing in
for what Claude might say once told to stop.

**3. Give the agent a way out.** Add an exit to the system prompt, next to the rule it would otherwise
get stuck on: "If a step can't be done after two tries, mark it blocked in the plan, tell the customer
what you found, and stop." Lesson 12.4's prompt does the same for its check ("If it still fails after
two fixes, say a member of staff will confirm the price").

**4. Match effort to the job.** For simple, high-volume requests, set the effort lower:

```python
# a simple order at low effort
response = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, system=SYSTEM, tools=TOOLS,
    messages=messages, output_config={"effort": "low"},
)
```

Keep higher effort for the jobs that need it, like catering plans. Measure before and after: lower
effort should cost less without more wrong orders (chapter 17 shows how to measure that).

**5. Keep the step limit.** None of the fixes above replaces it. It is what turned this incident into
a hand-over instead of a bill (lesson 5.3).

## Recap

- Agents go in circles by repeating a call, never finishing a plan, or overthinking simple jobs.
- The usual causes: results that say nothing useful, a rule with no way out, and too much effort.
- Return results that say what happened and what to try; never a bare "Error".
- Guard against repeats in code, and give the prompt an explicit way to stop.
- Lower `effort` for simple jobs, and always keep a step limit.

**You now know how to find and fix an agent that goes in circles.** Next, chapter 13 turns to
workflows, starting with lesson 13.1 on prompt chaining.
