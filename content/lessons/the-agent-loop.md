---
slug: the-agent-loop
title: "The agent loop"
topic: agent-loop
kind: task
summary: "Turn one tool round trip into a loop: call Claude, run every tool it asks for, send all results back, and stop at the final answer."
goal: "Write the café's agent loop in Python: run each requested tool, return every result in one message, and stop on the right stop reason or a step limit."
requires: [tool-use, tool-schemas, conversations]
api: ["messages.create", "stop_reason", "tool_result"]
aliases: [building-the-while-loop]
tags: [agent-loop, tool-use, python, stop-reason]
related: [parallel-tool-calls, loop-limits, tool-runner, project-order-assistant]
---
## Why you need it

> **Key idea:** one round trip answers one question; a **loop** finishes a whole job.

In lesson 4.1 you ran a single round trip by hand: Claude asked for `get_menu`, your code ran it,
and Claude answered. Real orders take more than one step. For "Two lattes and a scone, please",
Claude first needs the stock of both items, and only then can it order. You can't know in advance
how many steps a request will need, and you shouldn't have to: that's the model's choice.

So the program repeats the round trip until Claude stops asking for tools. That repetition is the
**agent loop**, the piece that turns the café's tools into an agent (lesson 1.1).

## The four steps

> **Key idea:** the loop keeps going while the **stop reason** is `tool_use`.

Every reply from the Messages API carries a `stop_reason`: why Claude stopped writing. Anthropic's
documentation gives the loop's shape around it:

1. Send the conversation and the tool list.
2. If the reply's `stop_reason` is `"tool_use"`, it holds one or more `tool_use` blocks.
3. Run each tool and turn each output into a `tool_result` block.
4. Add Claude's reply and a user message with all the results to the conversation, and go to 1.

Any other stop reason ends the loop. The common ones:

| `stop_reason` | What it means |
|---|---|
| `tool_use` | Claude wants tools run; keep looping |
| `end_turn` | the final answer is ready |
| `max_tokens` | the reply hit your length cap and was cut off |
| `refusal` | Claude declined the request |

## The code

> **Key idea:** the conversation **grows** by two messages on every turn of the loop.

The loop lives in `cafe/assistant.py`. It uses the tools from lesson 4.2: `TOOLS`, the three
definitions, and `run_tool(name, args)`, which runs one of them against the café's shop and returns
its result as text. First, the set-up:

```python
# cafe/assistant.py (part 1 of 2)
import anthropic
from anthropic.types import MessageParam, ToolResultBlockParam
from cafe.tools import TOOLS, run_tool

client = anthropic.Anthropic()
SYSTEM = ("You take orders for Corner Café. Use the tools to read the menu and "
          "check stock. Never invent items or prices.")
MAX_STEPS = 10
```

`MAX_STEPS` is a safety net: however the conversation goes, the loop sends at most ten requests.
Lesson 5.3 covers limits properly; no agent in this course runs without one. Now the loop itself:

```python
# cafe/assistant.py (part 2 of 2)
def ask(request: str) -> str:
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    for _ in range(MAX_STEPS):
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM, tools=TOOLS, messages=messages,
        )
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason != "tool_use":
            return "".join(b.text for b in response.content if b.type == "text")
        results: list[ToolResultBlockParam] = []
        for block in response.content:
            if block.type == "tool_use":
                output = run_tool(block.name, block.input)
                print(f"  [tool] {block.name}({block.input}) -> {output}")
                results.append({"type": "tool_result",
                                "tool_use_id": block.id, "content": output})
        messages.append({"role": "user", "content": results})
    return "Sorry, that took too many steps. Please ask a member of staff."
```

Four lines do the real work:

- **`messages.append({"role": "assistant", "content": response.content})`** adds Claude's whole
  reply, not just its text. The `tool_use` blocks must be there, because each result points back to
  one by its `id`. The reply can also hold **thinking** blocks: Claude's reasoning, which current
  models return with empty text unless you ask to see it. The docs say to pass them back "complete
  and unmodified", and appending `response.content` as it is does exactly that.
- **`if response.stop_reason != "tool_use"`** ends the loop on any other stop reason and returns
  the text blocks joined together.
- **`for block in response.content`** runs *every* tool Claude asked for. One reply can ask for
  several (here, the stock of two items); lesson 5.2 looks at that closely.
- **`messages.append({"role": "user", "content": results})`** sends all the results back together,
  in one user message, each with the `tool_use_id` of the call it answers.

The `print` line is only there so you can watch the agent work.

## Try it

You need the API access from lesson 2.1 and the `cafe` package from lesson 4.2. Each request in
the loop is billed like any other, and this order takes three requests.

```bash
python -c "from cafe.assistant import ask; print(ask('Two lattes and a scone, please.'))"
```

Here is one run. The `[tool]` lines come from your code, so they show exactly what ran. The last
line is Claude's reply, and its wording (even the steps it takes) can differ on another run:

```text
  [tool] check_stock({'item': 'latte'}) -> 40 latte left.
  [tool] check_stock({'item': 'scone'}) -> 0 scone left.
  [tool] place_order({'item': 'latte', 'quantity': 2}) -> {"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
I've ordered two lattes for you, €7.00 in total. Sorry, the scones are sold out today. Would you like a croissant instead?
```

By the third request, the conversation holds five messages: the order, Claude's two stock checks,
their results, Claude's `place_order` call and its result. Claude sees all of it each time, because
the model keeps nothing between requests (lesson 2.3).

Then try these, and watch which tools run:

- "What's on the menu?" (one call to `get_menu`, then an answer).
- "A mocha, please." `run_tool` returns "'mocha' is not on the menu.", so Claude has to tell the
  customer, and the system prompt says not to make one up.
- "Fifty croissants." Only 12 are left, and `run_tool` refuses the order.

## Common mistakes

- **Sending a reply without its tool results.** Every `tool_use` must be answered by a
  `tool_result` in the very next user message. If one is missing, the API rejects the request with
  a 400 error saying that "tool_use ids were found without tool_result blocks immediately after".
- **Putting text before the results.** In the user message, `tool_result` blocks must come first;
  any text goes after them. Text first is a 400 error too.
- **Sending each result in its own message.** Put all of a turn's results in one user message. The
  docs warn that separate messages make Claude less likely to call tools in parallel.
- **Keeping only the text of Claude's reply.** Drop the `tool_use` or thinking blocks and the next
  request no longer matches what Claude did. Append `response.content` as it is.
- **Looping with no limit.** `while True` lets a confused agent keep calling tools, and every call
  costs money. Always cap the number of steps.

## Recap

- The agent loop repeats one round trip while `stop_reason` is `"tool_use"`.
- Each turn adds Claude's whole reply, then one user message with a `tool_result` for every
  `tool_use`, matched by `tool_use_id`.
- Results come first in that message, and all of them go in the same message.
- `end_turn` means the answer is ready; `max_tokens` and `refusal` also end the loop.
- A step limit keeps the loop from running, and costing, forever.

**You now know how to write the loop that makes the café's assistant an agent.** Next, lesson 5.2
looks closely at replies that ask for several tools at once.
