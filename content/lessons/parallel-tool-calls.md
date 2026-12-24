---
slug: parallel-tool-calls
title: "Parallel tool calls"
topic: agent-loop
kind: task
summary: "When one reply asks for several tools: run them together if they only read, report failures as results, and send everything back at once."
goal: "Run several tool calls from one reply, side by side when they only read, and return a result for each one, including failures."
requires: [the-agent-loop]
youtube: 35lIzdh4uKY
youtubeLength: "2:30"
api: ["run_tools", "ToolResult"]
tags: [agent-loop, tool-use, parallel, errors]
related: [the-agent-loop, loop-limits, tool-results, parallelization]
---
## Why you need it

For "Two lattes and a scone, please", the model may ask for two stock checks in the same reply. All the
hosted providers in this course allow that, and so does Ollama. It saves a whole request, because both
results go back together.

It also raises three questions. May you run the calls at the same time? What if one of them fails? And how do
the results go back?

> **Parallel tool calls:** several tool calls in one model reply.

## Which calls can run together

The model only lists the calls. How you run them is up to you. Look at what each tool does:

| Café tool | How to run it |
|---|---|
| `get_menu`, `check_stock` | they only read, so together is fine |
| `place_order` | it changes the stock, so one at a time |

Two orders running at the same moment could both see 12 croissants left, and both take ten. One after the
other, the second order sees what the first one left.

## Running them

This helper replaces the inner loop from lesson 5.1. It takes the calls from a reply and returns the results
in the same order:

```python
# cafe/run_tools.py
from concurrent.futures import ThreadPoolExecutor
from cafe.model import ToolCall, ToolResult
from cafe.tools import run_tool

READ_ONLY = {"get_menu", "check_stock"}


def run_one(call: ToolCall) -> ToolResult:
    try:
        return ToolResult(call, run_tool(call.name, call.args))
    except Exception as error:
        return ToolResult(call, f"{type(error).__name__}: {error}", failed=True)


def run_tools(calls: list[ToolCall]) -> list[ToolResult]:
    if all(call.name in READ_ONLY for call in calls):
        with ThreadPoolExecutor() as pool:
            return list(pool.map(run_one, calls))  # same order as the calls
    return [run_one(call) for call in calls]  # anything that changes data: one at a time
```

`ThreadPoolExecutor` comes with Python and runs functions side by side. The rule is cautious: if any call in
the reply changes data, all of them run one at a time. The café's tools are quick, so you won't notice a
difference here. You will when each tool waits for a database or a web service.

In the loop, the inner `for` becomes one line:

```python
# cafe/limited_assistant.py (excerpt)
        messages.append(run_tools(reply.tool_calls))
```

## Calls that fail

Every call needs a result, and that includes the ones that went wrong. `run_one` catches the exception and
returns its text, marked as failed. Without a result, the next request is incomplete and a provider may
reject it.

If you decide not to run a call, say because the first order failed, still return a result that says so. The
model can then try something else or tell the customer.

`failed=True` becomes the field `is_error` for Gemini and Claude. OpenAI's format has no such field, so there
the text has to make the problem clear. Write it that way for all of them. Lesson 6.2 shows how.

## Try it

This script runs three calls without a model. The last one has a quantity in words:

```python
# try_run_tools.py
from cafe.model import ToolCall
from cafe.run_tools import run_tools

calls = [
    ToolCall("call_a", "check_stock", {"item": "latte"}),
    ToolCall("call_b", "check_stock", {"item": "croissant"}),
    ToolCall("call_c", "place_order", {"item": "latte", "quantity": "two"}),
]
for result in run_tools(calls):
    print(result.call.id, result.failed, result.output)
```

```text
call_a False 40 latte left.
call_b False 12 croissant left.
call_c True TypeError: '<' not supported between instances of 'str' and 'int'
```

The results come back in the order of the calls, each tied to its call. The last one is a raw Python error.
It tells the model that something failed and says nothing useful about how to fix it.

Now replace the third call with a second stock check, add `time.sleep(1)` to `check_stock`, and time the
script. Then remove `check_stock` from `READ_ONLY` and time it again.

## Common mistakes

- Running calls that change data at the same time. Two orders can then both take the last croissants.
- Leaving out a failed call. Send a result that says what went wrong.
- Sending the results in separate messages when they belong to one reply. Anthropic's docs warn that this
  teaches the model to stop making parallel calls. Our adapter sends them together.
- Matching results to calls by position alone. Use the id.

## Recap

- One reply can hold several tool calls, and each needs its own result.
- Calls that only read can run together. Calls that change data should run one at a time.
- A failed or skipped call still gets a result that explains why.
- All results from one reply go back together.

Next, lesson 5.3 puts limits on the loop.

Sources, checked 22 December 2026: parallel calls at
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling),
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling),
[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use) and
[Ollama](https://docs.ollama.com/capabilities/tool-calling).
