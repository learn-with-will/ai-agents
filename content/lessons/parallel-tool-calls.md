---
slug: parallel-tool-calls
title: "Parallel tool calls"
topic: agent-loop
kind: task
summary: "When one reply asks for several tools: run them (at the same time if they only read), report a failure with is_error, and send every result back together."
goal: "Run several tool calls from one reply, safely in parallel when they only read, and return every result, including failures, in one user message."
requires: [the-agent-loop]
api: ["tool_use", "is_error", "disable_parallel_tool_use"]
tags: [agent-loop, tool-use, parallel, errors]
related: [the-agent-loop, loop-limits, tool-results, parallelization]
---
## Why you need it

> **Key idea:** one reply can hold **several** tool calls, and each one needs an answer.

In lesson 5.1, Claude's first reply to "Two lattes and a scone, please" held two `tool_use` blocks:
a stock check for the lattes and one for the scones. The loop ran both, one after the other, and
sent both results back. That's not an accident. Anthropic's documentation says: "By default, Claude
may call multiple tools in a single response."

Several calls in one reply save whole round trips: two stock checks cost one request instead of
two. But they raise three questions this lesson answers. Can you run the calls at the same time?
What if one of them fails? And how must the results go back?

## Several calls in one reply

> **Key idea:** the API leaves the **order** of execution to you.

A reply with several calls is still one reply, with `stop_reason: "tool_use"` and a list of
`tool_use` blocks, each with its own `id`. The docs are clear that the choice is yours: "The API
doesn't prescribe an execution order: you can run the calls concurrently ..., sequentially in the
order they appear, or in any combination that suits your tools."

What decides it is what the tools *do*. The docs' rule of thumb: "Independent, read-only operations
are usually safe to run in parallel for lower latency. Tools with side effects, shared state, or
ordering requirements might be better run sequentially."

| Café tool | How to run it |
|---|---|
| `get_menu` | only reads: fine in parallel |
| `check_stock` | only reads: fine in parallel |
| `place_order` | changes stock: one at a time, in order |

Two orders running at the same time could both see "12 croissants left" and both take ten. One at a
time, the second order sees the stock the first one left.

## Running them

> **Key idea:** a small helper runs read-only calls **together** and everything else in turn.

This helper replaces the inner `for` loop of lesson 5.1. It turns a list of `tool_use` blocks into a
list of `tool_result` blocks, in the same order:

```python
# cafe/run_tools.py
from concurrent.futures import ThreadPoolExecutor
from anthropic.types import ToolResultBlockParam, ToolUseBlock
from cafe.tools import run_tool

READ_ONLY = {"get_menu", "check_stock"}


def run_one(call: ToolUseBlock) -> ToolResultBlockParam:
    try:
        output = run_tool(call.name, call.input)
    except Exception as error:
        return {"type": "tool_result", "tool_use_id": call.id,
                "content": f"{type(error).__name__}: {error}", "is_error": True}
    return {"type": "tool_result", "tool_use_id": call.id, "content": output}


def run_tools(calls: list[ToolUseBlock]) -> list[ToolResultBlockParam]:
    if all(call.name in READ_ONLY for call in calls):
        with ThreadPoolExecutor() as pool:
            return list(pool.map(run_one, calls))  # same order as the calls
    return [run_one(call) for call in calls]  # anything that changes data: one at a time
```

`ThreadPoolExecutor` from Python's standard library runs functions side by side, and its `map`
returns results in the order of the inputs. The café's tools are quick, so the gain is small here;
it grows when each tool waits on a database or a web service. The rule is simple and cautious: if
any call in the batch changes data, the whole batch runs one call at a time.

In the loop, the inner `for` becomes two lines:

```python
# cafe/assistant.py (the end of the loop)
        calls = [b for b in response.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": run_tools(calls)})
```

## Failed calls

> **Key idea:** a failed call still gets a **result**, marked `is_error`.

`run_one` catches any exception and turns it into a result with `"is_error": True`. The docs ask for
exactly that: "When a client tool fails or a call is invalid, send a `tool_result` block with
`is_error` set to `true`." Leaving the failed call out isn't an option, because every `tool_use`
needs its `tool_result` (lesson 5.1).

Sometimes you decide not to run a call: say the first order in a batch failed, so you skip the
second. The docs say to "still return a `tool_result` for it with `is_error: true` and a brief
explanation." Claude then knows what happened and can try something else or tell the customer.

## Try it

Run the helper directly on three read-only calls and one bad order (a quantity of `"two"`, text
instead of a number). The IDs are made up for the test; in the loop they come from Claude:

```python
# try_run_tools.py
from anthropic.types import ToolUseBlock
from cafe.run_tools import run_tools

calls = [
    ToolUseBlock(type="tool_use", id="toolu_a", name="check_stock", input={"item": "latte"}),
    ToolUseBlock(type="tool_use", id="toolu_b", name="check_stock", input={"item": "croissant"}),
    ToolUseBlock(type="tool_use", id="toolu_c", name="get_menu", input={}),
]
for result in run_tools(calls):
    print(result)
bad = ToolUseBlock(type="tool_use", id="toolu_d", name="place_order",
                   input={"item": "latte", "quantity": "two"})
print(run_tools([bad]))
```

This runs without the API, so it costs nothing. Its output:

```text
{'type': 'tool_result', 'tool_use_id': 'toolu_a', 'content': '40 latte left.'}
{'type': 'tool_result', 'tool_use_id': 'toolu_b', 'content': '12 croissant left.'}
{'type': 'tool_result', 'tool_use_id': 'toolu_c', 'content': '{"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}'}
[{'type': 'tool_result', 'tool_use_id': 'toolu_d', 'content': "TypeError: '>' not supported between instances of 'str' and 'int'", 'is_error': True}]
```

The results come back in the order of the calls, each with its `tool_use_id`. The last one is a
real Python error, marked `is_error`. It tells Claude *something* went wrong, but not clearly
what. Lesson 4.2's `strict: true` stops a text quantity from reaching the tool at all, and lesson 6.2
shows how to write errors Claude can act on.

## All results together

> **Key idea:** every result from one reply goes back in **one** user message.

The docs repeat this rule on several pages, because breaking it has a quiet cost. Sending a separate
user message per result "teaches" Claude, in their words, "to avoid parallel calls". The correct
shape is the one `run_tools` gives you: one list, one message.

Sometimes you want the opposite: at most one call per reply, for example while you debug a tool. Set
`disable_parallel_tool_use` inside `tool_choice`:

```python
# one call per reply
response = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, tools=TOOLS, messages=messages,
    tool_choice={"type": "auto", "disable_parallel_tool_use": True},
)
```

With `auto`, the docs say Claude then "calls at most one tool in each response", and can still
answer in plain text. Lesson 4.3 covers the other `tool_choice` settings.

## Common mistakes

- **Running calls that change data in parallel.** Two orders at once can both see the same stock.
  Run anything with side effects one at a time, in the order Claude asked.
- **Dropping a failed call.** Every `tool_use` needs a `tool_result`; send the failure with
  `is_error: true` instead of leaving it out.
- **One message per result.** Put all results from a reply in one user message, or Claude makes
  fewer parallel calls later in the conversation.
- **Mixing up results.** Each result must carry the `tool_use_id` of the call it answers; don't rely
  on position alone.

## Recap

- Claude may ask for several tools in one reply; each `tool_use` has its own `id`.
- You choose how to run them: read-only calls can run in parallel, calls that change data should run
  one at a time.
- A failed or skipped call still gets a `tool_result`, with `is_error: true` and a short reason.
- All results from one reply go back together in one user message, results first.
- `disable_parallel_tool_use: true` in `tool_choice` limits Claude to one call per reply.

**You now know how to handle replies with several tool calls.** Next, lesson 5.3 puts limits on the
loop: steps, time and tokens.
