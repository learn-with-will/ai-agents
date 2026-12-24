---
slug: model-requests
title: "Model requests"
topic: model-apis
kind: task
summary: "Send the café's first request with Gemini, a local model, OpenAI or Claude, then read the text, why the model stopped and the tokens it used."
goal: "Send one request to a model from Python, read the reply's text, stop status and token usage, and find the same fields in another provider's SDK."
requires: [api-access]
youtube: nuLjB0oO3No
youtubeLength: "2:46"
api: ["interactions.create", "responses.create", "messages.create"]
aliases: [first-messages-call, anatomy-of-a-response, messages-api]
tags: [request, response, tokens, sdk, python]
related: [api-access, conversations, model-choice, a-request-that-fails]
---
## Why you need it

The café's owner wants a sign for the counter: "Today's special is a pumpkin scone." That is one
request to a model and one reply. The order assistant in chapter 5 sends requests like this one again
and again, so it helps to know what goes in and what comes back.

Every provider has its own names for things, but they ask for much the same information. Once you can
read one request, the others look familiar.

## The request

> **Key idea:** you send a model name, some instructions and the user's **message**.

Pick the tab for the provider you set up in lesson 2.1:

```python
# cafe/sign_gemini.py
from google import genai

client = genai.Client()  # reads GEMINI_API_KEY
reply = client.interactions.create(
    model="gemini-helium",
    system_instruction="You write short, friendly signs for a café counter.",
    input="Today's special is a pumpkin scone. Write the sign.",
)
print(reply.output_text)
print("status:", reply.status)
if reply.usage:
    print("tokens:", reply.usage.total_input_tokens, reply.usage.total_output_tokens)
```

```python
# cafe/sign_ollama.py
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")  # key is ignored
reply = client.responses.create(
    model="qwen3:8b",
    instructions="You write short, friendly signs for a café counter.",
    input="Today's special is a pumpkin scone. Write the sign.",
)
print(reply.output_text)
print("status:", reply.status)
if reply.usage:
    print("tokens:", reply.usage.input_tokens, reply.usage.output_tokens)
```

```python
# cafe/sign_openai.py
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY
reply = client.responses.create(
    model="gpt-6.2-sol",
    instructions="You write short, friendly signs for a café counter.",
    input="Today's special is a pumpkin scone. Write the sign.",
)
print(reply.output_text)
print("status:", reply.status)
if reply.usage:
    print("tokens:", reply.usage.input_tokens, reply.usage.output_tokens)
```

```python
# cafe/sign_claude.py
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY
reply = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    system="You write short, friendly signs for a café counter.",
    messages=[{"role": "user", "content": "Today's special is a pumpkin scone. Write the sign."}],
)
print("".join(block.text for block in reply.content if block.type == "text"))
print("stop_reason:", reply.stop_reason)
print("tokens:", reply.usage.input_tokens, reply.usage.output_tokens)
```

The Ollama tab uses OpenAI's package. Ollama accepts requests in
[OpenAI's format](https://docs.ollama.com/api/openai-compatibility), so only the address and the
model name change.

Each script sends the same three things. The model name goes in `model` everywhere, and the other two
fields have different names:

- Gemini: instructions in `system_instruction`, the message in `input`.
- OpenAI and Ollama: instructions in `instructions`, the message in `input`.
- Claude: instructions in `system`, the message in `messages`, a list that can hold a whole
  conversation.

The instructions apply to the whole conversation. They are often called the **system prompt**, and
lesson 3.1 is about writing them.

Claude's request has one more field, `max_tokens`, which is required. It caps the length of the
reply. The other two have an optional cap called `max_output_tokens`.

> **Token:** a small piece of text, often part of a word, that models read and write. Providers count
> and bill text in tokens.

## The reply

> **Key idea:** a reply is a **list of items**, and the text is only one of them.

A reply can also hold the model's reasoning or a request to run a tool. Each provider has its own
word for an entry in the list: Gemini has steps, OpenAI has output items, Claude has content blocks.

That is why code that reads "the first item's text" breaks: the first item may be reasoning.
Gemini's and OpenAI's packages have a shortcut, `output_text`, that finds the text for you. With
Claude's, you keep the blocks whose `type` is `text`, as the last tab does.

## Why the model stopped

> **Key idea:** check that the answer is **finished** before you use it.

Every reply says how it ended. Gemini and OpenAI put it in `status`, Claude in `stop_reason`:

| Provider | Finished | Cut off |
|---|---|---|
| Gemini | `completed` | `incomplete` |
| OpenAI | `completed` | `incomplete` |
| Claude | `end_turn` | `max_tokens` |

When the model wants a tool run, Claude's `stop_reason` is `tool_use`. With Gemini and OpenAI you look
for a `function_call` in the list of items (chapter 4). `incomplete` can have other causes too, so
OpenAI's reply gives the reason in `incomplete_details`.

A local model may not report a cut-off at all. When we capped `qwen3:8b` at 20 tokens through Ollama,
the reply came back `completed` with empty text. With a local model, check for empty text as well.

A cut-off reply can also hold half an answer that looks complete at first glance. Lesson 2.5 shows
what to do with one.

## Tokens used

The last line of each script prints two numbers: tokens read and tokens written. Hosted providers
bill for both on their paid plans. Reasoning counts as written tokens even when you can't see it, so a one-line sign can
use far more tokens than its text suggests.

In an agent, the conversation is sent again on every step, so the first number keeps growing.
Chapter 19 turns these numbers into money.

## Try it

Run the script for your provider from the folder that holds `cafe/`:

```bash
python -m cafe.sign_ollama
```

Here is a real run with `qwen3:8b`:

```text
**Today's Special:** 🎃
*Spiced Pumpkin Scone* — Sweet cinnamon, warm flavors. Stop by and taste the autumn! 🍂✨
status: completed
tokens: 39 382
```

The model wrote 382 tokens for a sign of about 15 words. Most of them are reasoning. It also promised
cinnamon, which nobody mentioned. Chapter 3 shows how clearer instructions prevent that. Your sign will
be worded differently.

Then try these:

- Change the special to "lemon drizzle cake" and compare the token counts.
- Remove the instructions line and see whether the tone changes.
- Set a very low cap: `max_output_tokens=20` for OpenAI or Ollama, `max_tokens=20` for Claude, or
  `generation_config={"max_output_tokens": 20}` for Gemini. Look at both the status and the text.

## Common mistakes

- Reading the first item as the answer. It may be reasoning. Use `output_text`, or keep only text
  blocks.
- Skipping the status. A reply that was cut off looks like a normal one until you check.
- Using the cap to ask for a short reply. The cap cuts the text off. Ask for "one short sentence" in
  the message.

## Recap

- A request holds a model name, instructions and the user's message. The names differ by provider.
- A reply is a list of items, and the text may not come first.
- `status` or `stop_reason` tells you whether the answer is finished or was cut off.
- Tokens read and written are both counted, including reasoning you don't see.

Next, lesson 2.3 turns one request into a conversation.

Sources, checked 22 December 2026: [Gemini text generation](https://ai.google.dev/gemini-api/docs/text-generation),
[OpenAI text generation](https://developers.openai.com/api/docs/guides/text) and
[reasoning](https://developers.openai.com/api/docs/guides/reasoning),
[Claude stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons),
[Ollama](https://docs.ollama.com/api/openai-compatibility).
