---
slug: tool-choice
title: "Tool choice"
topic: tools
kind: concept
summary: "What tool_choice controls: auto, none, one call at a time, and forcing a tool, which the newest Claude models reject with a 400 error."
goal: "Choose between auto, none and one-call-at-a-time, explain why forcing a tool fails on the newest models, and steer tool use another way."
requires: [tool-use, tool-schemas]
api: ["tool_choice", "disable_parallel_tool_use"]
aliases: [tool-choice-configuration]
tags: [tool-choice, tool-use, forced-tool-use, parallel]
related: [tool-schemas, parallel-tool-calls, structured-outputs, system-prompts]
---
## Why you need it

> **Key idea:** by default **Claude** decides whether to call a tool; `tool_choice` is how you change that.

Give the order assistant its three tools and say "Hello!", and Claude answers without calling any.
Say "Two teas, please", and it checks the stock first. That freedom is what makes it an agent
(lesson 1.1), and most of the time it's what you want.

Sometimes you want a say. A step of your program may only make sense with a tool call, or you may
want calls one at a time so you can approve each. The `tool_choice` parameter is the setting for
this. It's also where one of the bigger changes in the newest models shows up, so older tutorials
often get it wrong.

> **Tool choice:** the request parameter `tool_choice`, which sets whether Claude may, must or must
> not call tools in its reply.

## The four options

> **Key idea:** `auto` lets Claude **choose**; the other options take some of that choice away.

Anthropic's documentation lists four types:

| `tool_choice` | Meaning |
|---|---|
| `{"type": "auto"}` | Claude decides; the default when you send tools |
| `{"type": "none"}` | no tool calls; the default without tools |
| `{"type": "any"}` | must call one of the tools |
| `{"type": "tool", "name": "..."}` | must call this one tool |

`any` and `tool` are **forced tool use**: the reply has to start with a tool call. On the models
that accept them, the docs add two side effects. Claude writes no text before the call, even if you
ask it to, and a forced call skips thinking, so the reply has no thinking block.

`none` is useful when the tools must stay in the request but this turn shouldn't use them, for
example when you want a final summary in plain words.

## One call at a time

> **Key idea:** `disable_parallel_tool_use` limits a reply to **one** tool call.

By default one reply can ask for several tools at once: "Two lattes and a scone" can bring two
`check_stock` calls in the same reply (lesson 5.2). To get at most one per reply, add
`disable_parallel_tool_use` inside `tool_choice`, not as a separate parameter:

```python
# cafe/choice.py
import anthropic
from anthropic.types import MessageParam
from cafe.tools import TOOLS

client = anthropic.Anthropic()
messages: list[MessageParam] = [{"role": "user", "content": "Two teas, please."}]

# One tool call per reply at most; Claude still decides whether to call one.
one_at_a_time = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, tools=TOOLS, messages=messages,
    tool_choice={"type": "auto", "disable_parallel_tool_use": True},
)
print("auto, one at a time:", one_at_a_time.stop_reason)

try:  # forcing a tool: rejected by Opus 5.5
    client.messages.create(
        model="claude-opus-5-5", max_tokens=16000, tools=TOOLS, messages=messages,
        tool_choice={"type": "tool", "name": "check_stock"},
    )
except anthropic.BadRequestError as err:
    print("forced:", err.status_code, err.body)
```

With `auto` plus `disable_parallel_tool_use`, Claude may still answer in plain text; it just won't
ask for two tools in the same reply. That makes each step easy to log or approve, at the cost of
more round trips. The second request in the file is the one older tutorials recommend.

## Forced tool use on the newest models

> **Key idea:** as of December 2026, the newest models **reject** `any` and `tool` with a 400 error.

Anthropic's tool documentation is direct about it: on "Claude Fable 5.2, Claude Mythos 5.2, Claude
Opus 5.5, Claude Sonnet 5.5, Claude Fable 5.1, and Claude Mythos 5.1", "`any` and `tool` return a
400 error". The API's error message, as its errors page gives it:

```text
tool_choice: type "tool" and "any" are not supported for this model.
```

In Python, the SDK raises `anthropic.BadRequestError`, so the second call in `choice.py` ends up in
the `except` branch. Older models, such as Claude Opus 5 and Claude Haiku 5.5, still accept forced
tool use. Code written for them breaks when you move it to Opus 5.5, which is one reason lesson
20.6 pins model IDs and tests before switching.

> **You might think:** "To make an agent always look something up first, force the tool."
>
> **Actually:** on the current default model that request fails. The docs' replacement is `auto`
> plus an instruction, with `strict: true` keeping the inputs valid.

## Steering without forcing

> **Key idea:** the **prompt** and the schema do the job that forcing used to do.

The docs name three replacements, each for a different reason you might have forced a tool:

| You wanted | Use instead |
|---|---|
| a tool call at this step | `auto` and a clear instruction to use the tool |
| inputs that always fit the schema | `strict: true` on the tools (lesson 4.2) |
| an answer in a fixed JSON shape | structured outputs (lesson 7.1) |

The first is what the café's system prompt already does: "Check stock with check_stock before you
promise an item" (lesson 3.1). The docs also note that with `auto` and an instruction, Claude can
think before the call and explain what it's doing, which forcing skips.

The third deserves a word. A popular trick was to force a "record_answer" tool just to get JSON
back. Structured outputs do that directly, without a tool (lesson 7.1).

## The café's settings

> **Key idea:** start with **`auto`** and change it only for a reason you can name.

- **The order assistant:** `auto`. Customers greet, ask and order, and only some of those need a
  tool.
- **An approval step:** `auto` with `disable_parallel_tool_use`, so each order can be checked
  before the next call (chapter 16).
- **The closing summary of a long task:** `none`, so the last reply is words only.

## Common mistakes

- **Copying forced tool use from older code.** On Opus 5.5, Sonnet 5.5 and Fable 5.1 and 5.2,
  `any` and `tool` return a 400 error.
- **Putting `disable_parallel_tool_use` at the top level.** It belongs inside the `tool_choice`
  object.
- **Forcing a tool to get JSON.** Use structured outputs for a fixed answer shape.
- **Shouting at the model instead.** A calm, specific instruction in the system prompt steers tool
  use well; capitals and threats can make it overdo the tool.

## Recap

- `tool_choice` has four types: `auto` (default with tools), `none`, `any` and `tool`.
- `disable_parallel_tool_use: true`, inside `tool_choice`, limits a reply to one tool call.
- Forced tool use (`any`, `tool`) returns a 400 error on Opus 5.5, Sonnet 5.5, Fable 5.1 and 5.2
  and Mythos 5.1 and 5.2, as of December 2026.
- Steer with `auto` plus an instruction, keep inputs valid with `strict: true`, and use structured
  outputs for fixed JSON.

**You now know how much say `tool_choice` gives you, and what to use instead of forcing.** Next,
lesson 4.4 meets tools that Anthropic runs for you.
