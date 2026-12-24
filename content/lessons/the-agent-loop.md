---
slug: the-agent-loop
title: "The agent loop"
topic: agent-loop
kind: task
summary: "Turn one tool round trip into a loop: ask the model, run every tool it asks for, send all the results back, and stop at the final answer."
goal: "Write the café's agent loop in Python: run each requested tool, return every result, and stop at the final answer or a step limit."
requires: [tool-use, tool-schemas, model-adapters]
youtube: h6IhmDi8bQw
youtubeLength: "2:35"
api: ["model.reply", "reply.stop", "ToolResult"]
aliases: [building-the-while-loop]
tags: [agent-loop, tool-use, python, stop-reason]
related: [parallel-tool-calls, loop-limits, agent-runners, project-order-assistant]
---
## Why you need it

In lesson 4.1 you ran one round trip by hand: the model asked for the menu, your code sent it, and the
model answered. Real orders take more. For "Two lattes and a scone, please", the model first needs the
stock of both items, and only then can it order. You can't know in advance how many steps a request
will take, because the model decides that as it goes.

So the program repeats the round trip until the model stops asking for tools. That repetition is the
**agent loop**, and it turns the café's tools into an agent.

## The four steps

1. Send the conversation and the tool definitions.
2. Add the model's reply to the conversation. If it holds no tool calls, stop.
3. Run every tool the reply asks for.
4. Add all the results to the conversation and go back to step 1.

In the course's code, `reply.stop` tells you which way to go:

| `reply.stop` | Meaning | The loop |
|---|---|---|
| `"tools"` | the model wants tools run | continues |
| `"answer"` | the final answer is ready | ends |
| `"cut_off"` | the reply hit a length limit | ends |
| `"refused"` | the model declined | ends |

These four names, and `"other"` for anything else, are our own. The adapters in lesson 2.6 set them
from each provider's status.

## The code

> **Key idea:** every turn of the loop adds a **reply** and its **results** to the conversation.

The loop uses `TOOLS` and `run_tool(name, args)` from lesson 4.2. `run_tool` runs one tool against the
café's shop and returns the result as text.

```python
# cafe/assistant.py
from cafe.config import get_model
from cafe.model import Message, ToolResult
from cafe.tools import TOOLS, run_tool

SYSTEM = ("You take orders for Corner Café. Use the tools to read the menu and "
          "check stock. Never invent items or prices.")
MAX_STEPS = 10


def ask(request: str) -> str:
    model = get_model()
    messages: list[Message] = [request]
    for _ in range(MAX_STEPS):
        reply = model.reply(SYSTEM, messages, TOOLS)
        messages.append(reply)
        if reply.stop != "tools":
            return reply.text or f"[stopped: {reply.stop}]"
        results: list[ToolResult] = []
        for call in reply.tool_calls:
            output = run_tool(call.name, call.args)
            print(f"  [tool] {call.name}({call.args}) -> {output}")
            results.append(ToolResult(call, output))
        messages.append(results)
    return "Sorry, that took too many steps. Please ask a member of staff."
```

Here is what each part does:

- `messages.append(reply)` adds the model's whole reply. Each result has to point back to a call in
  it. The reply can also hold reasoning items, and all three hosted providers want those returned
  unchanged. `Reply` keeps them in `raw`, and the adapters send them back.
- `if reply.stop != "tools"` ends the loop on a final answer and on anything unexpected.
- `for call in reply.tool_calls` runs *every* tool in the reply. There can be several, like the two
  orders in the run below (lesson 5.2).
- `MAX_STEPS` stops the loop after ten requests, whatever the model does. Lesson 5.3 covers limits.

No provider is named anywhere in this file.

## Try it

```bash
python -c "from cafe.assistant import ask; print(ask('Two lattes and a scone, please.'))"
```

This is a real run with `qwen3:8b` on Ollama. The `[tool]` lines come from your code, so they show
exactly what ran:

```text
  [tool] place_order({'item': 'latte', 'quantity': 2}) -> {"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
  [tool] place_order({'quantity': 1, 'item': 'scone'}) -> Only 0 scone left.
The order for 2 lattes has been confirmed (€7.00 total). Unfortunately, there are no scones available today. Would you like to proceed with the lattes only, or adjust your order?
```

The model skipped the stock check, although the tool's description says to do it first. `run_tool`
caught the problem and refused the scone. The answer isn't perfect either: it asks whether to go ahead
with lattes that are already ordered.

We ran the same request three times. In the other two runs, the model checked the stock of both items
and then asked the customer before ordering anything. Chapter 17 shows how to test an agent whose
steps vary like this.

To try another provider, set `CAFE_MODEL` and run the same command again:

```bash
CAFE_MODEL=claude python -c "from cafe.assistant import ask; print(ask('One tea.'))"
```

In PowerShell, set it first with `$env:CAFE_MODEL = "claude"`.

Then try these requests and watch which tools run:

- "What's on the menu?"
- "A mocha, please." It isn't on the menu, and `run_tool` says so. See how the model tells the
  customer.
- "Fifty croissants." Only 12 are left. In our run the model looked up `croissants`, and the café's
  menu only knows `croissant`, so the answer was that the café doesn't sell them. Chapter 6 fixes tools
  that mislead the model like this.

## Common mistakes

- Leaving a tool call without a result. Every call in a reply needs one before you ask the model
  again, even if the tool failed. Then the result says what went wrong.
- Keeping only the text of the reply. The next request would hold results for calls that aren't
  there. Add the whole reply.
- Looping without a limit. With `while True`, a confused model can keep calling tools, and a
  hosted provider bills every request on a paid plan.

## Recap

- The agent loop repeats the round trip while the model asks for tools.
- Each turn adds the model's whole reply, then one result for every call in it.
- A final answer, a cut-off reply or a refusal ends the loop.
- A step limit ends it when nothing else does.

Next, lesson 5.2 looks at replies that ask for several tools at once.

Sources, checked 22 December 2026: the loop as described by
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling),
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling) and
[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works).
