---
slug: model-adapters
title: "Model adapters"
topic: model-apis
kind: task
summary: "Put Gemini, Ollama, OpenAI and Claude behind one small interface of our own, so the course's agents run on any of them."
goal: "Write one small model interface with an adapter per provider, switch providers with one setting, and say what such an interface hides."
requires: [model-requests, conversations, model-choice]
youtube: tvOI7RKojGw
youtubeLength: "2:53"
api: ["model.reply", "CAFE_MODEL"]
aliases: []
tags: [adapters, interface, sdk, python]
related: [model-requests, tool-use, the-agent-loop, resilience]
---
## Why you need it

Lessons 2.1 to 2.4 showed every example four times. An agent has far more code than those examples, and
nobody wants to write it four times. You also don't want to rewrite the café's assistant when a better or
cheaper model comes out.

So this lesson puts the providers behind one small interface. The rest of the course calls
`model.reply(...)` and doesn't need to know which provider answers.

This interface is **our own code**, written for this course. It isn't a standard, and other projects do it
differently. Packages such as [LiteLLM](https://docs.litellm.ai/docs/) do the same job for many more
providers, and several servers, Ollama among them, accept OpenAI's request format.

## The interface

> **Adapter:** code that translates between your program's own terms and those of one provider.

First, the words our program uses. A tool call and its result come up in chapter 4, but the types need a
place for them now:

```python
# cafe/model.py (part 1 of 2)
from dataclasses import dataclass
from typing import Any, Literal, Protocol

# Why the model stopped: a final answer, tool calls, cut off at a limit, refused, or anything else.
Stop = Literal["answer", "tools", "cut_off", "refused", "other"]


@dataclass
class ToolCall:
    id: str
    name: str
    args: dict[str, Any]


@dataclass
class ToolResult:
    call: ToolCall
    output: str
    failed: bool = False
```

`Stop` holds the reasons a reply can end, in our own words. Then the reply itself and the interface:

```python
# cafe/model.py (part 2 of 2)
@dataclass
class Reply:
    text: str
    tool_calls: list[ToolCall]
    stop: Stop
    input_tokens: int
    output_tokens: int
    raw: list[dict[str, Any]]  # the provider's own items, sent back unchanged


Message = str | Reply | list[ToolResult]  # user text, a model reply, or tool results
Tool = dict[str, Any]  # name, description, parameters
Schema = dict[str, Any]  # a JSON Schema for the answer (chapter 7)


class Model(Protocol):
    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply: ...
```

`raw` keeps the provider's own list of items. The program never looks inside. It only hands them back with
the next request, because providers want their reasoning items returned unchanged (lesson 2.3).

`Model` is a **protocol**, Python's way of saying that any class with a matching `reply` method will do.
`schema` stays empty until chapter 7.

## Three adapters

Each adapter does the same work: turn our messages into the provider's format, send the request, and turn
the answer into a `Reply`. Read the tab for your provider, then compare the others:

```python
# cafe/gemini_model.py (part 1 of 2)
from typing import Any
from google import genai
from google.genai.interactions import Interaction
from cafe.model import Message, Reply, Schema, Stop, Tool, ToolCall

STOPS: dict[str, Stop] = {"completed": "answer", "incomplete": "cut_off"}


class GeminiModel:
    def __init__(self, name: str, client: genai.Client | None = None):
        self.name, self.client = name, client or genai.Client()

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        history: list[Any] = []
        for m in messages:
            if isinstance(m, str):
                history.append({"type": "user_input", "content": [{"type": "text", "text": m}]})
            elif isinstance(m, Reply):
                history += m.raw
            else:
                history += [{"type": "function_result", "name": r.call.name, "call_id": r.call.id,
                             "result": [{"type": "text", "text": r.output}],
                             "is_error": r.failed} for r in m]
```

```python
# cafe/openai_model.py (part 2 of 3)
class OpenAIModel:
    """Also runs local models: pass a client whose base_url points at Ollama."""

    def __init__(self, name: str, client: openai.OpenAI | None = None):
        self.name, self.client = name, client or openai.OpenAI()

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        history: list[Any] = []
        for m in messages:
            if isinstance(m, str):
                history.append({"role": "user", "content": m})
            elif isinstance(m, Reply):
                history += m.raw
            else:
                history += [{"type": "function_call_output", "call_id": r.call.id,
                             "output": r.output} for r in m]
```

```python
# cafe/claude_model.py (part 1 of 2)
from typing import Any
import anthropic
from cafe.model import Message, Reply, Schema, Stop, Tool, ToolCall

STOPS: dict[str, Stop] = {"end_turn": "answer", "tool_use": "tools",
                          "max_tokens": "cut_off", "refusal": "refused"}


class ClaudeModel:
    def __init__(self, name: str, client: anthropic.Anthropic | None = None):
        self.name, self.client = name, client or anthropic.Anthropic()

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        history: list[Any] = []
        for m in messages:
            if isinstance(m, str):
                history.append({"role": "user", "content": m})
            elif isinstance(m, Reply):
                history.append({"role": "assistant", "content": m.raw})
            else:
                history.append({"role": "user", "content": [
                    {"type": "tool_result", "tool_use_id": r.call.id, "content": r.output,
                     "is_error": r.failed} for r in m]})
```

The loop goes through the three kinds of message. Text from the user, an earlier reply and a list of tool
results each become what the provider expects. The second half sends the request and reads the answer:

```python
# cafe/gemini_model.py (part 2 of 2)
        extra: dict[str, Any] = {} if schema is None else {"response_format": {
            "type": "text", "mime_type": "application/json", "schema": schema}}
        r = self.client.interactions.create(
            model=self.name, system_instruction=system, input=history, store=False,
            tools=[{"type": "function", **t} for t in tools], **extra)
        assert isinstance(r, Interaction)  # a stream only comes back if you ask for one
        steps = list(r.steps or [])
        calls = [ToolCall(s.id, s.name, dict(s.arguments)) for s in steps
                 if s.type == "function_call"]
        stop = STOPS.get(str(r.status), "other")
        if calls and stop != "cut_off":
            stop = "tools"
        used = r.usage
        return Reply(r.output_text or "", calls, stop, (used and used.total_input_tokens) or 0,
                     (used and used.total_output_tokens) or 0,
                     [s.model_dump(mode="json") for s in steps])
```

```python
# cafe/openai_model.py (part 3 of 3)
        extra: dict[str, Any] = {} if schema is None else {"text": {"format": {
            "type": "json_schema", "name": "answer", "strict": True, "schema": schema}}}
        r = self.client.responses.create(
            model=self.name, instructions=system, input=history, store=False,
            tools=[{"type": "function", "strict": True, "name": t["name"],
                    "description": t["description"], "parameters": t["parameters"]}
                   for t in tools], **extra)
        calls = [ToolCall(i.call_id, i.name, json.loads(i.arguments)) for i in r.output
                 if i.type == "function_call"] if why_stopped(r) == "tools" else []
        return Reply(r.output_text, calls, why_stopped(r),
                     r.usage.input_tokens if r.usage else 0,
                     r.usage.output_tokens if r.usage else 0,
                     [i.model_dump(mode="json", exclude_unset=True) for i in r.output])
```

```python
# cafe/claude_model.py (part 2 of 2)
        extra: dict[str, Any] = {} if schema is None else {"output_config": {"format": {
            "type": "json_schema", "schema": anthropic.transform_schema(schema)}}}
        r = self.client.messages.create(
            model=self.name, max_tokens=16000, system=system, messages=history,
            tools=[{"name": t["name"], "description": t["description"], "strict": True,
                    "input_schema": t["parameters"]} for t in tools], **extra)
        calls = [ToolCall(b.id, b.name, dict(b.input)) for b in r.content if b.type == "tool_use"]
        return Reply("".join(b.text for b in r.content if b.type == "text"), calls,
                     STOPS.get(r.stop_reason or "", "other"),
                     r.usage.input_tokens, r.usage.output_tokens,
                     [b.model_dump(mode="json", exclude_unset=True) for b in r.content])
```

The second adapter has one more piece, because OpenAI's status doesn't say whether the model wants a tool or
refused:

```python
# cafe/openai_model.py (part 1 of 3)
import json
from typing import Any
import openai
from openai.types.responses import Response
from cafe.model import Message, Reply, Schema, Stop, Tool, ToolCall


def why_stopped(r: Response) -> Stop:
    if r.status == "incomplete" and r.incomplete_details:
        return "cut_off" if r.incomplete_details.reason == "max_output_tokens" else "other"
    if any(i.type == "function_call" for i in r.output):
        return "tools"
    if any(p.type == "refusal" for i in r.output if i.type == "message" for p in i.content):
        return "refused"
    return "answer" if r.status == "completed" else "other"
```

## One setting

The last file picks the adapter and the model:

```python
# cafe/config.py (part 1 of 2)
import os
from cafe.model import Model

NAMES = {  # provider: (the usual model, a smaller one for simple jobs)
    "gemini": ("gemini-helium", "gemini-3.5-flash-lite"),
    "ollama": ("qwen3:8b", "qwen3:8b"),
    "openai": ("gpt-6.2-sol", "gpt-6-luna"),
    "claude": ("claude-opus-5-6", "claude-haiku-5-5"),
}
```

`get_model` creates the right adapter. `small=True` picks the smaller model, which lesson 13.2 uses:

```python
# cafe/config.py (part 2 of 2)
def get_model(small: bool = False) -> Model:
    """The café's model. Set CAFE_MODEL to gemini, ollama, openai or claude."""
    provider = os.environ.get("CAFE_MODEL", "gemini")
    name = NAMES[provider][small]
    if provider == "gemini":
        from cafe.gemini_model import GeminiModel
        return GeminiModel(name)
    if provider == "claude":
        from cafe.claude_model import ClaudeModel
        return ClaudeModel(name)
    import openai
    from cafe.openai_model import OpenAIModel
    if provider == "ollama":
        return OpenAIModel(name, openai.OpenAI(base_url="http://localhost:11434/v1/",
                                               api_key="ollama"))
    return OpenAIModel(name)
```

## Try it

Save the interface, the adapter for your provider and `config.py`. Then run this, with `CAFE_MODEL` set to
the provider you use:

```bash
CAFE_MODEL=ollama python -c "from cafe.config import get_model; \
print(get_model().reply('Be brief.', ['Name one hot drink.'], []).text)"
```

In PowerShell, set the variable first with `$env:CAFE_MODEL = "ollama"` and put the command on one line.

We ran this course's agents through all three adapters. For Gemini, OpenAI and Claude the answers came
from a script instead of the real service, which costs nothing and still uses the real packages. The
script also checks that every item goes back unchanged. For Ollama the model itself answered.

## What an interface hides

A shared interface covers only what the providers have in common. That has a cost:

- Features that only some providers have don't fit. This course shows those next to the interface, in
  tabs, such as web search in lesson 4.4.
- The models still behave differently. The same instructions can work well on one and badly on another, so
  test again after you switch.
- A conversation can't move between providers halfway. The items in `raw` belong to the provider that wrote
  them.

## Common mistakes

- Adding every provider's options to the interface. It ends up harder to use than the packages it hides.
- Dropping the reasoning items. Return everything in `raw`.
- Expecting the same quality after changing `CAFE_MODEL`. The code still works, but the answers may not.

## Recap

- The course's code calls `model.reply(system, messages, tools)` and gets a `Reply`.
- An adapter translates between our terms and one provider's.
- Ollama shares OpenAI's adapter, with a different address.
- `raw` holds the provider's own items, which go back unchanged.
- The interface is ours, not a standard, and it leaves out features that only some providers have.

Next, chapter 3 writes the instructions that turn a model into the café's assistant.

Sources, checked 22 December 2026: the request formats of the
[Gemini Interactions API](https://ai.google.dev/gemini-api/docs/interactions-overview), the
[OpenAI Responses API](https://developers.openai.com/api/docs/guides/text), the
[Claude Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) and
[Ollama's OpenAI-compatible API](https://docs.ollama.com/api/openai-compatibility).
