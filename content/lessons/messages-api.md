---
slug: messages-api
title: "The Messages API"
topic: claude-api
kind: task
summary: "One request to Claude, line by line: model, max_tokens, system and messages, and the reply's content blocks, stop reason and token usage."
goal: "Send a Messages API request with the four main fields and read the reply's content blocks, stop_reason and usage from Python."
requires: [api-access]
api: ["client.messages.create", "stop_reason", "usage"]
aliases: [first-messages-call, anatomy-of-a-response]
tags: [messages-api, request, response, tokens, python]
related: [api-access, conversations, models-and-effort, a-request-that-fails]
---
## Why you need it

> **Key idea:** everything an agent does goes through **one** endpoint.

The café's owner wants a sign for the counter: "Today's special is a pumpkin scone." That is one
request to Claude and one reply. The order assistant you'll build is the same thing, repeated: each
turn of its loop (lesson 5.1) is one request like this one. Tools, thinking and structured output
are all extra fields on it, not separate APIs.

So it pays to know this request well: what you must send, what comes back, and which fields your
code should look at.

> **Messages API:** the Claude API's main endpoint (`POST /v1/messages`). You send a conversation;
> it returns Claude's next message.

## The request

> **Key idea:** a request is a **model**, a length cap, and the conversation so far.

Here is the café's sign request. The SDK sends it as JSON to the Messages API:

```python
# cafe/specials.py
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    system="You write short, friendly signs for Corner Café's counter.",
    messages=[
        {"role": "user", "content": "Today's special is a pumpkin scone. Write the sign."},
    ],
)
for block in reply.content:
    print("block:", block.type)
    if block.type == "text":
        print(block.text)
print("stop_reason:", reply.stop_reason)
print("tokens in/out:", reply.usage.input_tokens, reply.usage.output_tokens)
```

Four fields carry the request:

- **`model`**: which Claude model answers. `claude-opus-5-5` is the one Anthropic suggests starting
  with (lesson 2.4 compares the others).
- **`max_tokens`**: the most the reply may be, in tokens. It is a safety cap, not a length request:
  Claude often stops well before it.
- **`system`**: instructions that apply to the whole conversation, such as who Claude is writing
  for. It is optional; lesson 3.1 is all about it.
- **`messages`**: the conversation, a list of turns, each with a `role` (`"user"` or
  `"assistant"`) and its `content`. Here it is a single user turn.

> **Token:** a small piece of text, often part of a word, that models read and write. The API
> counts and bills everything in tokens.

The docs add that the same text can come out as different numbers of tokens on different models,
because tokenizers differ. To know a real count, ask the API (lesson 8.1), don't estimate.

## The reply

> **Key idea:** the reply is a list of **content blocks**, not one string.

Anthropic's quickstart shows the shape of a reply. Shortened, it looks like this:

```json
{
  "id": "msg_013mHbppMPd2PrVJzGMZPt2D",
  "type": "message",
  "role": "assistant",
  "model": "claude-opus-5-5",
  "content": [{ "type": "text", "text": "Here are some effective search strategies..." }],
  "stop_reason": "end_turn",
  "usage": { "input_tokens": 21, "output_tokens": 305 }
}
```

> **Content block:** one piece of a message, with a `type`: `text` for words, and other types for
> thinking, tool calls and tool results.

On current models, the reply can begin with a **thinking** block before the text: Claude's
reasoning, which current models return with an empty text field unless you ask to see it (lesson
2.4). That is why the code loops over `reply.content` and prints only blocks whose type is `text`.
Code that reads `reply.content[0].text` breaks as soon as the first block is a thinking block.

The other two fields your code should read on every reply:

| Field | What it tells you |
|---|---|
| `stop_reason` | why Claude stopped writing |
| `usage` | tokens read (`input_tokens`) and written (`output_tokens`) |

## Stop reasons

> **Key idea:** always check **why** Claude stopped before you use the answer.

> **Stop reason:** the `stop_reason` field of a reply, saying why the model stopped writing.

The API reference lists these values:

| `stop_reason` | Meaning |
|---|---|
| `end_turn` | a natural end: the answer is complete |
| `max_tokens` | it hit your cap and was cut off |
| `tool_use` | it wants a tool run (chapter 4) |
| `refusal` | it declined the request |
| `pause_turn` | a long server-side turn was paused (lesson 4.4) |

Two more exist. One says the conversation no longer fits in what the model can read at once
(chapter 8):

```text
model_context_window_exceeded
```

The other, `stop_sequence`, is for custom stop strings, which this course doesn't use. For the
café's sign, `end_turn` is what you want. `max_tokens` means the sign is half-written; lesson 2.5
shows what to do.

## Usage and cost

> **Key idea:** you pay for tokens **in** and tokens **out**, and output costs more.

`usage.input_tokens` counts what Claude read: the system prompt and every message you sent.
`usage.output_tokens` counts what it wrote, including thinking you don't see: the thinking docs say you are billed "for the full thinking process, not the thinking content visible in the
response". So a reply that prints one line can still use many output tokens.

For an agent, this adds up fast: each turn of the loop resends the whole conversation, so input
tokens grow with every step. Chapter 19 puts prices on it; for now, log `usage` and look at it.

## Try it

Run `python cafe/specials.py` with the access from lesson 2.1. Look at the `block:` lines: the
reply can start with a `thinking` block before the `text`. The sign's wording changes from run to
run. Then:

- Remove the `system` line and run again. Does the sign change in tone?
- Set `max_tokens=5`. The sign is likely cut off, and then `stop_reason` says `max_tokens`. (Current models
  count thinking toward `max_tokens` too, so a very small cap can leave no room for text at all.)
- Change the special to "lemon drizzle cake" and compare `usage` between runs.

## Common mistakes

- **Reading `reply.content[0].text`.** The first block can be a thinking block. Loop over the
  blocks and keep the ones whose `type` is `text`.
- **Ignoring `stop_reason`.** A reply that stopped on `max_tokens` looks like an answer but is
  cut off. Check before you use it.
- **Treating `max_tokens` as "how long it should be".** It is a ceiling. Ask for length in the
  message ("one short sentence"), and keep the cap high.
- **Guessing token counts.** Tokens aren't words, and the same text counts differently on
  different models. Read `usage`, or count with the API (lesson 8.1).

## Recap

- Every request goes to the Messages API with `model`, `max_tokens` and `messages`; `system` is
  optional.
- The reply's `content` is a list of blocks; keep the `text` blocks, which may come after a thinking
  block.
- `stop_reason` says why Claude stopped: `end_turn` is complete, `max_tokens` is cut off.
- `usage` counts input and output tokens; output includes hidden thinking.
- An agent is this same request, sent again and again in a loop.

**You now know what goes into a request and what comes back.** Next, lesson 2.3 turns one request
into a conversation.
