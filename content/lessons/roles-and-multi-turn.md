---
slug: roles-and-multi-turn
title: "Roles, Statelessness, and Multi-Turn Chat"
topic: foundations
kind: technique
summary: "Manage multi-turn conversations across stateless API calls by correctly appending user and assistant messages in alternating sequence."
tags: [foundations, stateless, multi-turn, conversation]
related: [first-messages-call, anatomy-of-a-response, what-is-an-agent]
---
> **In one line:** LLM APIs are completely stateless; multi-turn conversations require resending the full history of alternating turns on every request.

## The idea

Language model servers do not retain session memory between HTTP connections. When an agent calls the Messages API, the server processes the incoming tokens, streams back the response, and immediately clears its transient working memory.

To maintain a conversation or an agent execution trace, the client application must maintain an in-memory transcript. On each subsequent turn, the entire transcript—including initial user requests, model thoughts, tool calls, and tool outputs—must be transmitted back to the API in strict alternating order (`user` → `assistant` → `user` → `assistant`).

| Role | Permitted Content | Who Generates It? |
|---|---|---|
| `user` | Text prompts, queries, and `tool_result` blocks | The human user or application runtime |
| `assistant` | Text responses, `thinking` blocks, and `tool_use` blocks | The language model |
| `system` | Top-level behavioral constraints (not in messages array) | The developer configuring the agent |

## See it

Maintaining an alternating conversation array over multiple turns:

```python
messages = []

# Turn 1: User prompt
messages.append({"role": "user", "content": "My name is Ada."})
resp1 = client.messages.create(
    model="claude-opus-5",
    max_tokens=100,
    messages=messages
)
# Append model response to preserve context
messages.append({"role": "assistant", "content": resp1.content})

# Turn 2: User follow-up (model remembers because history is resent)
messages.append({"role": "user", "content": "What is my name?"})
resp2 = client.messages.create(
    model="claude-opus-5",
    max_tokens=100,
    messages=messages
)
print(resp2.content[0].text)  # "Your name is Ada."
```

## Go deeper

Because the entire history is resent on every turn, input token usage grows quadratically with conversation length. Turn 1 sends 10 tokens; Turn 2 sends 10 + 20 tokens; Turn 10 sends hundreds of accumulated tokens. In later topics, we will use prompt caching and context compaction to prevent cost runaway.

> **Note:** The API strictly forbids consecutive messages with the same role (e.g. `user` followed immediately by `user`). Adjacent inputs from the same entity must be merged into a single turn.

## Watch out

- Assuming the server remembers previous turns without sending back the historical messages array.
- Submitting two consecutive messages with the `user` role, which causes an API validation error.

## Remember

- The Messages API is strictly stateless; every call must provide the complete conversation history.
- Messages must alternate strictly between `user` and `assistant` roles.
- Input tokens accumulate with each turn, increasing request latency and cost over long sessions.
