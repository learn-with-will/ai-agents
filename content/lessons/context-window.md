---
slug: context-window
title: "The context window"
topic: context
kind: concept
summary: "Everything Claude reads in one request, from the system prompt to every tool result, has to fit in its context window, and an agent fills it fast."
goal: "Explain what counts toward the context window, how fast an agent's requests grow, what happens at the limit, and how to count tokens before sending."
requires: [conversations, project-order-assistant]
api: ["messages.count_tokens", "usage.input_tokens"]
aliases: [context-window-mechanics]
tags: [context, tokens, context-window, agents]
related: [long-contexts, context-management, agent-costs, conversations]
---
## Why you need it

> **Key idea:** every request carries the **whole** conversation, and that has a size limit.

In project 5.5, the order assistant handled five customer messages. Behind them were ten requests
to Claude, and each one carried everything before it: the system prompt, the tool definitions, every
message, every tool call and every tool result. Nothing is dropped along the way (lesson 2.3).

That's fine for five messages. But the café wants the same assistant on a tablet at the counter, open
all day. Sooner or later the question is no longer "what does Claude know?" but "how much can Claude
read at once?" That limit is the **context window**, and agents reach it faster than chats do.

## The context window

> **Key idea:** the context window is the model's **working memory** for one request.

> **Context window:** everything a model can read while it writes one reply, including the reply
> itself, measured in tokens.

Anthropic's documentation defines it as "all the text a language model can reference when
generating a response, including the response itself." It adds that this is not what the model
learned in training; it's "a 'working memory' for the model." What Claude knows about the café comes
only from what's in this window.

The size is set by the model. As of December 2026, the context-windows page lists a 1M-token window
(a million tokens) for the current models, including Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5, and
says: "Other Claude models have a 200k-token context window." One request to a 1M-token model can
also generate up to 128k output tokens.

## What counts

> **Key idea:** **everything** in the request counts, not only the messages.

The docs list it in one sentence: "Everything in the request counts toward the context window: the
system prompt, every message in `messages` (including tool results, images, and documents), and your
tool definitions. The output Claude generates for the turn, including its extended thinking, counts
too."

For the café's assistant, that means:

| Part | Grows during a chat? |
|---|---|
| System prompt and examples | no: the same every time |
| Tool definitions | no, unless you add tools |
| Customer messages and replies | yes, every turn |
| Tool calls and tool results | yes, every step |
| Claude's thinking | yes: Opus 5.5 keeps earlier thinking blocks |

The last row comes from the same page: on Claude Opus 4.5 and later Opus models, among others, "the
API keeps previous thinking blocks by default", and they "count toward the context window like any
other input tokens".

## How fast an agent grows

> **Key idea:** an agent's requests grow with every **step**, not just every message.

Here is the session from project 5.5, measured. These are characters of JSON, not tokens (counting
tokens needs the API), but they show the shape. The system prompt with its examples is 1,805
characters and the tool definitions are 875; both are sent unchanged every time. The messages grow:

```text
request  1:  1 messages,    64 chars of messages,    0 of them tool results
request  2:  3 messages,   583 chars of messages,  175 of them tool results
request  5:  9 messages,  1677 chars of messages,  457 of them tool results
request 10: 19 messages,  3194 chars of messages,  710 of them tool results
```

Five customer messages became ten requests, and the tenth carried nineteen messages. A chat without
tools would have sent five requests, each with fewer messages. A busy day at the counter, or a
research agent reading web pages (chapter 21), grows far faster, because one tool result can be
longer than this whole session.

## The limit

> **Key idea:** a request that doesn't **fit** fails, and a reply that runs out of room stops.

The docs describe two cases:

- **The input alone is too big.** "If the input alone already exceeds the model's context window,
  the API returns a 400 `invalid_request_error` ('prompt is too long') on every model."
- **The reply runs out of room.** On Claude 4.5 models and newer, a request whose input plus
  `max_tokens` is bigger than the window is still accepted. If the reply then reaches the limit, it
  ends with a stop reason you met in lesson 2.2:

```text
model_context_window_exceeded
```

Long before either happens, size costs money and time: you pay for every input token on every
request (chapter 19), and lesson 8.2 shows that answers can get worse as the window fills.

## Counting tokens

> **Key idea:** you can **count** a request's tokens before you send it, for free.

The Messages API has a token-counting endpoint that takes the same inputs as a request (system
prompt, tools, messages) and returns the number of input tokens. The docs say it is "free to use but
subject to requests per minute rate limits", and that the count "is an **estimate**" that may differ
"by a small amount" from the real request.

```python
# cafe/count.py
import anthropic
from anthropic.types import MessageParam
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS

client = anthropic.Anthropic()


def count_tokens(messages: list[MessageParam]) -> int:
    result = client.messages.count_tokens(
        model="claude-opus-5-5",
        system=SYSTEM_PROMPT_WITH_EXAMPLES,
        tools=TOOLS,
        messages=messages,
    )
    return result.input_tokens
```

This course doesn't call the API, so it shows no counts of its own. The docs' own example counts
the system prompt "You are a scientist" plus the message "Hello, Claude" and gets back:

```text
{ "input_tokens": 14 }
```

You don't always need to ask: every reply already reports what its request used in `usage` (lesson
2.2). Counting first is for deciding *before* you send, for example to trim a long history (lesson
8.3) or pick a model.

## Common mistakes

- **Counting only the messages.** The system prompt, the tool definitions and Claude's kept thinking
  count too, on every request.
- **Assuming a big window means no limit.** An agent that reads long tool results can fill even a
  1M-token window, and pays for every token it resends.
- **Guessing token counts from characters.** Characters show the trend; for real numbers, use
  `count_tokens` or the reply's `usage`.
- **Hard-coding a window size.** Sizes differ by model and change with new models; check the docs (or
  the Models API) for the model you use.

## Recap

- The context window is everything the model reads for one reply, including the reply: its working memory.
- As of December 2026, current Claude models have a 1M-token window; others have 200k.
- System prompt, tool definitions, messages, tool results, output and kept thinking all count.
- An agent's requests grow with every step, because each one resends the whole history.
- `count_tokens` estimates a request's size for free before you send it.

**You now know what fills the context window and how to measure it.** Next, lesson 8.2 shows why a
fuller window can mean worse answers, even before you reach the limit.
