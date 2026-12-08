---
slug: streaming
title: "Streaming"
topic: cost-and-speed
kind: task
summary: "Show Claude's reply while it is being written: the SDK's stream helper, the event flow, the final message for the loop, and streaming large tool inputs."
goal: "Stream the order assistant's replies to the customer as they are written, keep the loop working with the final message, and know when to stream tool inputs."
requires: [the-agent-loop, agent-costs]
api: ["messages.stream", "text_stream", "get_final_message()"]
aliases: [streaming-for-agents]
tags: [streaming, latency, sse, python]
related: [the-agent-loop, prompt-caching, resilience, traces]
---
## Why you need it

> **Key idea:** streaming doesn't make Claude **faster**; it lets the customer start reading sooner.

A customer asks the order assistant a question and stares at an empty chat box until the whole reply
arrives. With a long reply, or a reply that follows several tool calls, that wait feels broken even
when nothing is wrong.

**Streaming** sends the reply in pieces as Claude writes them, so the first words appear while the
rest is still being written. The reply takes about as long overall; the wait for something to
happen is shorter. For a chat, that's the difference that matters.

There is a second reason. Anthropic's streaming page recommends the SDK's streaming helper for
"requests with large `max_tokens` values, where the SDK requires streaming to avoid HTTP timeouts."

## The event flow

> **Key idea:** a stream is a sequence of **events**, each a small piece of the final message.

> **Streaming:** receiving a reply as a series of server-sent events while it is generated,
> instead of as one response at the end.

The API sends **server-sent events**: lines of the form `event: <name>` and `data: <json>`. Every
stream follows the same flow, per the streaming page:

1. `message_start`: "contains a `Message` object with empty `content`".
2. For each content block: a `content_block_start`, any number of `content_block_delta` events, and
   a `content_block_stop`.
3. One or more `message_delta` events, with the stop reason and the token counts.
4. A final `message_stop`.

Text arrives as `text_delta` pieces; a tool call's input arrives as `input_json_delta` pieces of JSON.
The page also warns that "The token counts shown in the `usage` field of the `message_delta` event are
*cumulative*", so don't add them up yourself.

## Streaming in the loop

> **Key idea:** print the text as it comes, then give the loop the **final** message.

The SDK's `messages.stream` takes the same arguments as `messages.create`. Inside it, `text_stream`
yields each piece of text, and `get_final_message()` returns "the complete `Message` object,
identical to what `client.messages.create()` returns":

```python
# cafe/streaming_reply.py
from anthropic.types import Message, MessageParam
from cafe.order_assistant import client
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS


def stream_reply(messages: list[MessageParam]) -> Message:
    with client.messages.stream(
        model="claude-opus-5-5", max_tokens=64000,
        system=SYSTEM_PROMPT_WITH_EXAMPLES, tools=TOOLS, messages=messages,
    ) as stream:
        for text in stream.text_stream:  # each piece as soon as it arrives
            print(text, end="", flush=True)
        print()
        return stream.get_final_message()  # the same Message that create() returns
```

That return value is what makes streaming fit the agent loop. Replace `client.messages.create(...)`
in lesson 5.5's `take_turn` with `stream_reply(messages)`, and everything after it (the stop reason,
the `tool_use` blocks, appending `response.content`) works unchanged. The customer sees "Let me check
the stock for you." appear word by word, then the loop runs the tool as before.

`max_tokens` can be larger when streaming, because the long-request timeout no longer applies; the
cost guide reports that raising it to 64,000 did not raise cost per solved task in Anthropic's tests.

## Try it

Ask a question that needs a tool, then send the tool result and stream the answer:

```python
# try_streaming.py
from anthropic.types import MessageParam
from cafe.streaming_reply import stream_reply
from cafe.tools import run_tool

messages: list[MessageParam] = [{"role": "user", "content": "Any croissants left?"}]
final = stream_reply(messages)
print("stop_reason:", final.stop_reason, "| blocks:", [b.type for b in final.content])
messages.append({"role": "assistant", "content": final.content})
calls = [b for b in final.content if b.type == "tool_use"]
messages.append({"role": "user", "content": [
    {"type": "tool_result", "tool_use_id": c.id, "content": run_tool(c.name, c.input)}
    for c in calls]})
print("stop_reason:", stream_reply(messages).stop_reason)
```

The course ran it against its stand-in, which sends a real event stream in the documented format;
the words in it are scripted. The SDK parsed the events and rebuilt each message:

```text
Let me check the stock for you.
stop_reason: tool_use | blocks: ['text', 'tool_use']
Good news: we have 12 croissants left today. How many would you like?
stop_reason: end_turn
```

The first stream held a text block and a `tool_use` block; `get_final_message()` returned both, so
the tool ran from the streamed reply. Counting the event types of one more short stream gave
`message_start` 1, `content_block_start` 1, `content_block_delta` 5, `content_block_stop` 1,
`message_delta` 1 and `message_stop` 1, the flow from the docs. (The SDK also yields its own `text`
events, one per delta, for convenience.)

## Streaming tool inputs

> **Key idea:** for **large** tool inputs, you can stream them too, at the cost of checking them yourself.

By default the API buffers a tool's input and checks it before streaming it, so it arrives as valid
JSON. For tools with large inputs (a whole document, a long file), Anthropic offers fine-grained tool
streaming: set `eager_input_streaming` to `true` on the tool. Its page warns that then "you might
receive partial or invalid JSON", for example if the reply hits `max_tokens` mid-parameter.

The café's tools take a word and a number, so the default is right for them. If you turn it on for a
tool, validate its input against the schema before running it, as lesson 7.2 validated orders.

## Common mistakes

- **Expecting streaming to save money.** The same tokens are generated and billed; only the first
  words arrive sooner.
- **Rebuilding the message yourself.** Use `get_final_message()`; it returns exactly what `create()`
  would.
- **Adding up `usage` from `message_delta` events.** The counts are cumulative already.
- **Running tools from partial input.** With `eager_input_streaming`, wait for the block to finish
  and validate the input first.

## Recap

- Streaming shows the reply as it is written; it costs the same tokens.
- A stream runs `message_start`, then per block start, deltas and stop, then `message_delta` and
  `message_stop`.
- `messages.stream` with `text_stream` prints the pieces; `get_final_message()` gives the loop the
  usual `Message`.
- Streaming avoids HTTP timeouts on requests with large `max_tokens`.
- `eager_input_streaming` streams large tool inputs unbuffered; validate them before use.

**You now know how to make an agent feel faster without changing its cost.** Next, chapter 20 deploys
the café's agents, starting with lesson 20.1 on the platforms they can run on.
