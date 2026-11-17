---
slug: first-messages-call
title: "Your First Messages API Call"
topic: foundations
kind: api
summary: "Make your first call to the Anthropic Messages API, sending messages and configuring core parameters like model and max_tokens."
tags: [foundations, api, messages, sdk]
related: [sdk-and-environment, anatomy-of-a-response, roles-and-multi-turn]
---
> **In one line:** Call the Messages API with a model identifier, max_tokens limit, and an array of user and assistant messages.

## The idea

The Anthropic platform serves all capabilities—chat, tool use, structured output, and thinking—through a single unified endpoint: **`POST /v1/messages`**. Unlike older legacy completion endpoints that accepted raw unstructured prompt strings, the Messages API accepts a structured array of alternating message turns.

Every request requires three core parameters:
1. `model`: The snapshot identifier of the target model (e.g. `claude-opus-5`, `claude-sonnet-5`).
2. `max_tokens`: The maximum number of tokens the model is permitted to generate in its response.
3. `messages`: A chronological array of message objects containing `role` (`"user"` or `"assistant"`) and `content`.

| Parameter | Type | Required | Purpose |
|---|---|---|---|
| `model` | string | Yes | Pinned model snapshot (e.g. `claude-opus-5`) |
| `max_tokens` | integer | Yes | Upper bound on generated output tokens |
| `messages` | array | Yes | Chronological list of user and assistant turns |
| `system` | string | No | Top-level system instructions and behavioral persona |

Understanding `max_tokens` is critical: it represents a hard ceiling on output generation, not a target length. If your task requires a 2-paragraph summary, setting `max_tokens=1024` allows ample room for generation without artificially padding the response. However, setting `max_tokens=50` risks abrupt truncation mid-word. Always monitor `usage.output_tokens` in telemetry to verify that responses terminate with `stop_reason == "end_turn"` rather than hitting the quota boundary unexpectedly.

## See it

Making a standard call in Python and TypeScript:

```python
from anthropic import Anthropic

client = Anthropic()

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=500,
    system="You are an expert distributed systems engineer.",
    messages=[
        {"role": "user", "content": "Explain CAP theorem in two sentences."}
    ]
)

print(response.content[0].text)
```

## Go deeper

Notice that `system` is a top-level parameter, not a message with `role: "system"` inside the `messages` list. Separating the system prompt from conversation history allows Anthropic's infrastructure to cache the system instructions efficiently across turns without re-processing prompt tokens.

> **Tip:** Always pin specific snapshot model identifiers in production. Avoid floating aliases that could change underlying model behaviors unexpectedly.

## Watch out

- Attempting to pass a message with `role: "system"` inside the `messages` array; system prompts belong in the top-level `system` parameter.
- Setting `max_tokens` too low, causing valid responses to truncate abruptly mid-sentence.

## Remember

- The Messages API is the single entry point for all Anthropic model interactions.
- Requests require `model`, `max_tokens`, and an array of `messages`.
- System instructions are passed via the top-level `system` parameter to optimize prompt caching.
