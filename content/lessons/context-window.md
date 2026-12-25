---
slug: context-window
title: "The context window"
topic: context
kind: concept
summary: "Everything a model reads and writes in one request has to fit in its context window, and an agent fills it a little more with every step."
goal: "Explain what counts toward the context window, measure how fast an agent's requests grow, and count tokens before and after a request."
requires: [conversations, project-order-assistant]
youtube: LwV0dz5Xj0Q
youtubeLength: "2:52"
api: ["reply.input_tokens", "count_tokens"]
aliases: [context-window-mechanics]
tags: [context, tokens, context-window, agents]
related: [long-contexts, context-management, agent-costs, conversations]
---
## Why you need it

In project 5.5, the order assistant handled five customer messages. Behind them were more than ten requests to the model,
and each one carried everything before it: the instructions, the tool definitions, every message, every tool
call and every result.

For five messages that's fine. The café wants the same assistant on a tablet at the counter, open all day. At
some point the conversation no longer fits.

> **Context window:** the most tokens a model can handle in one request, counting what it reads and what it
> writes.

Providers also call this the context length. It works like short-term memory: the model can only use what is in
it, plus what it learned in training.

## What counts

Everything in the request counts, and so does the reply:

| Part | Grows during a chat? |
|---|---|
| Instructions and examples | no |
| Tool definitions | no, unless you add tools |
| Customer messages and replies | yes, every turn |
| Tool calls and results | yes, every step |
| The model's reasoning | yes, when it is sent back |

## How large it is

The model sets the limit. These are the models used in this course, on 22 December 2026:

| Model | Context window |
|---|---|
| `gemini-helium` | [1M tokens](https://ai.google.dev/gemini-api/docs/models) |
| `gpt-6.2-sol` | [1.05M tokens](https://developers.openai.com/api/docs/models/gpt-6.2-sol) |
| `claude-opus-5-6` | [1M tokens](https://platform.claude.com/docs/en/models/overview) |
| `qwen3:8b` | [40K tokens](https://ollama.com/library/qwen3) |

A local model rarely gets its full window, because a larger one needs more memory. On a graphics card with less
than 24 GB, Ollama gives a model [about 4,000 tokens](https://docs.ollama.com/context-length) unless you raise the
setting (lesson 2.1).

## How fast an agent fills it

We ran the five messages from project 5.5 again and printed the tokens read by each request, with `qwen3:8b`:

```text
[707, 961, 1133, 1293, 908, 1651, 1881, 2162, 1111, 1282, 1220, 1263, 1540]
```

That is thirteen requests for five messages. Each group of requests grows, because every step adds a tool call and its result. The number drops when the customer writes something new. This model's reasoning from earlier turns is then left out of the request. Other models and providers keep more of it, so measure your own agent.

A research agent that reads web pages (chapter 21) grows much faster, because one page can be longer than this
whole conversation.

## What happens at the limit

- Hosted models usually reject a request that is too long with an error. Claude, for example, returns a 400
  error that says the prompt is too long.
- If the request fits but the reply runs out of room, the reply is cut off. Check the status (lesson 2.2).
- Ollama can cut off the start of the conversation instead, depending on how you call it. Then the model may lose
  the instructions, and you see strange behavior and no error.

Size also costs money and time long before you reach the limit. And answers can get worse, which is the subject
of lesson 8.2.

## Counting tokens

After a request, the count is in the reply (`input_tokens` in our `Reply`). Hosted providers can also count before
you send anything:

```python
# cafe/count_gemini.py
from google import genai
from cafe.prompts import SYSTEM_PROMPT

result = genai.Client().models.count_tokens(model="gemini-helium", contents=SYSTEM_PROMPT)
print(result.total_tokens)
```

```python
# cafe/count_openai.py
from openai import OpenAI
from cafe.prompts import SYSTEM_PROMPT

result = OpenAI().responses.input_tokens.count(
    model="gpt-6.2-sol", instructions=SYSTEM_PROMPT, input="Two lattes, please.")
print(result.input_tokens)
```

```python
# cafe/count_claude.py
import anthropic
from cafe.prompts import SYSTEM_PROMPT

result = anthropic.Anthropic().messages.count_tokens(
    model="claude-opus-5-6", system=SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Two lattes, please."}])
print(result.input_tokens)
```

The same text gives different counts at different providers, because each splits text into tokens in its own way.
Ollama has no such call that works with every model, so use the count in the reply.

## Try it

Add `print(reply.input_tokens)` after the request in `take_turn` (project 5.5) and have a longer chat. Watch how
much each tool call adds. Then ask for the whole menu a few times and see what repeated results do to the number.

## Common mistakes

- Counting only the messages. Instructions, tool definitions and reasoning count too, on every request.
- Assuming a large window has no limit. An agent that reads long documents can fill it, and you pay for the
  tokens each time.
- Estimating tokens from the number of characters when it matters. Use the provider's count.
- Leaving Ollama at its default. A few tool calls can fill 4,000 tokens.

## Recap

- The context window is the most a model can handle in one request, reply included.
- Instructions, tools, messages, results and reasoning all count.
- An agent's requests grow with every step.
- Hosted models have large windows. A local model is limited by your computer's memory.
- The reply tells you how many tokens it used, and hosted providers can count before you send.

Next, lesson 8.2 shows why a fuller window can mean worse answers.

Sources, checked 22 December 2026: counting tokens at
[Google](https://ai.google.dev/gemini-api/docs/tokens),
[OpenAI](https://developers.openai.com/api/docs/guides/token-counting) and
[Anthropic](https://platform.claude.com/docs/en/build-with-claude/token-counting);
[context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) at Anthropic.
