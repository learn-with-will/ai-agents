---
slug: tool-choice
title: "Tool choice"
topic: tools
kind: concept
summary: "Let the model decide, forbid tools or require one: what tool choice does at each provider, why some models refuse it, and what to do instead."
goal: "Choose between letting the model decide, forbidding tools and requiring one, and steer tool use in ways that work with every provider."
requires: [tool-use, tool-schemas]
youtube: L3sMzBcqhwA
youtubeLength: "2:26"
api: ["tool_choice"]
aliases: [tool-choice-configuration]
tags: [tool-choice, tool-use, forced-tool-use, parallel]
related: [tool-schemas, parallel-tool-calls, structured-outputs, system-prompts]
---
## Why you need it

Give the order assistant its three tools and say "Hello!". It answers without calling any of them. Say "Two
teas, please" and it checks the stock. By default the model decides, and that is usually what you want.

Sometimes it isn't. One step of a program may make no sense without a tool call. Another may have to
answer in words only. **Tool choice** is the setting for that.

> **Tool choice:** a request setting that says whether the model may, must or must not call tools.

## The options

| You want | Setting |
|---|---|
| The model decides | `auto` at all three |
| No tool calls | `none` at all three |
| At least one call | `any` at Gemini and Claude, `required` at OpenAI |

`auto` is the default at all three when you send tools. You can also name the one tool that must be called.
Ollama's list of supported settings marks `tool_choice` as missing, so with a local model you steer with
instructions.

`none` helps when the tools must stay in the request but this step shouldn't use them, for example when you
want a closing summary in words.

Here is the third row in code, for a step that must use a tool:

```python
# cafe/choice_gemini.py
from typing import Any
from google import genai
from cafe.tools import TOOLS

tools: list[Any] = [{"type": "function", **t} for t in TOOLS]
reply = genai.Client().interactions.create(
    model="gemini-helium", input="Two teas, please.", tools=tools,
    generation_config={"tool_choice": "any"},  # must call a tool
)
print([step.type for step in reply.steps or []])
```

```python
# cafe/choice_openai.py
from openai import OpenAI
from cafe.tools import TOOLS

reply = OpenAI().responses.create(
    model="gpt-6.2-sol", input="Two teas, please.",
    tools=[{"type": "function", "strict": True, "name": t["name"],
            "description": t["description"], "parameters": t["parameters"]} for t in TOOLS],
    tool_choice="required",  # must call a tool
)
print([item.type for item in reply.output])
```

```python
# cafe/choice_claude.py
import anthropic
from cafe.tools import TOOLS

reply = anthropic.Anthropic().messages.create(
    model="claude-haiku-5-5", max_tokens=16000,  # Opus 5.6 rejects "any" with a 400 error
    messages=[{"role": "user", "content": "Two teas, please."}],
    tools=[{"name": t["name"], "description": t["description"],
            "input_schema": t["parameters"]} for t in TOOLS],
    tool_choice={"type": "any"},  # must call a tool
)
print([block.type for block in reply.content])
```

The course's `Model` interface has no such setting. The café's assistant always uses `auto`, and as the next
section shows, forcing a tool doesn't work everywhere.

## Forcing a tool

Making a model call a tool has limits:

- Some models refuse. As of December 2026, Claude's newest models, among them Opus 5.6 and Sonnet 5.6,
  reject `any` and a named tool with a 400 error. That is why the Claude tab uses Haiku 5.5.
- The model must call something even when nothing fits. Ask a forced assistant "Are you open on Sunday?" and
  you get a stock check nobody needed.
- In a loop, a forced tool never lets the model finish, because it can't answer in words. Force a tool for one
  request at most, and go back to `auto` after it.

> **You might think:** "To be sure the agent checks the stock, force `check_stock`."
>
> **Actually:** check it in your own code. The café's `place_order` refuses an order when there isn't enough
> stock, whatever the model did before. That works with every model.

## Steering without forcing

These work with every provider:

| You wanted | Do this |
|---|---|
| A tool before an answer | say so in the instructions |
| Inputs that fit the schema | strict mode (lesson 4.2) |
| An answer as JSON | structured outputs (lesson 7.1) |

The café's system prompt already does the first: "Check stock with check_stock before you promise an item."

The last row deserves a note. People used to define a tool only to get JSON back, and forced the model to
call it. Structured outputs now do that directly.

## One call at a time

One reply can ask for several tools at once (lesson 5.2). You can limit it to one, for example when a person
has to approve each step:

- OpenAI: `parallel_tool_calls=False`.
- Claude: `"disable_parallel_tool_use": True` inside `tool_choice`.
- Others: run the calls one after another in your own code. That gives you the same control.

## Common mistakes

- Leaving a tool forced inside a loop. The agent can't finish.
- Copying a forced tool choice to a newer model without testing it. The request may fail with a 400 error.
- Forcing a tool to get JSON. Use structured outputs.
- Using tool choice as a safety rule. Put rules that must hold in the tool's code.

## Recap

- Tool choice sets whether the model may, must or must not call tools. The default is `auto`.
- The names differ: "must" is `any` at Google and Anthropic, and `required` at OpenAI.
- Some models reject forced tools, and Ollama doesn't support the setting.
- Clear instructions, strict mode and checks in your code do the job in most cases.

Next, lesson 4.4 looks at tools the provider runs for you.

Sources, checked 22 December 2026: function calling at
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling) and
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling),
[defining tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) at Anthropic,
[Ollama's supported settings](https://docs.ollama.com/api/openai-compatibility).
