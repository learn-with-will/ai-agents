---
slug: streaming
title: "Streaming"
topic: cost-and-speed
kind: task
summary: "Show a reply while the model is still writing it: the events at each provider, what changes in an agent's loop, and what to check first."
goal: "Stream a reply from your provider, explain what streaming does and doesn't improve, and decide when to hold text back for a check."
requires: [the-agent-loop, agent-costs]
youtube: x6m3fY15Bvc
youtubeLength: "2:41"
api: ["stream=True", "output_text.delta"]
aliases: [streaming-for-agents]
tags: [streaming, latency, events, python]
related: [the-agent-loop, prompt-caching, resilience, traces]
---
## Why you need it

A customer asks a question and looks at an empty chat window until the whole reply has been written. Even a few seconds feel long when nothing happens.

> **Streaming:** receiving a reply piece by piece while the model writes it.

The reply doesn't finish sooner, and it costs the same. But the first words appear early, and people can start to read.

## Events

With streaming switched on, you don't get one reply but a series of small events: the reply has started, here is a piece of text, here is another, the reply is finished. The names differ:

| Provider | A piece of text |
|---|---|
| Gemini | `step.delta` |
| OpenAI, Ollama | `response.output_text.delta` |
| Claude | `content_block_delta` |

Tool calls arrive in pieces too. So do reasoning items, which you normally don't show.

```python
# cafe/stream_gemini.py
from google import genai

stream = genai.Client().interactions.create(
    model="gemini-helium", input="Describe a flat white in three sentences.", stream=True)
for event in stream:
    if event.event_type == "step.delta" and event.delta.type == "text":
        print(event.delta.text, end="", flush=True)
```

```python
# cafe/stream_ollama.py
import time
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
start, first = time.time(), 0.0
stream = client.responses.create(
    model="qwen3:8b", input="Describe a flat white in three sentences.", stream=True)
for event in stream:
    if event.type == "response.output_text.delta":
        first = first or time.time() - start
        print(event.delta, end="", flush=True)
print(f"\nfirst words after {first:.1f} s, finished after {time.time() - start:.1f} s")
```

```python
# cafe/stream_openai.py
from openai import OpenAI

stream = OpenAI().responses.create(
    model="gpt-6.2-sol", input="Describe a flat white in three sentences.", stream=True)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
```

```python
# cafe/stream_claude.py
import anthropic

with anthropic.Anthropic().messages.stream(
        model="claude-opus-5-6", max_tokens=16000,
        messages=[{"role": "user", "content": "Describe a flat white in three sentences."}]) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    message = stream.get_final_message()  # the whole reply, for the loop
```

Claude's package has a helper that hands you only the text. `flush=True` makes Python show each piece at once.

## Try it

Run the script for your provider. The Ollama version also measures the time:

```text
A flat white is a creamy coffee beverage originating from Australia and New Zealand, crafted with a double shot of espresso and velvety steamed milk, resulting in a smooth, balanced texture. The milk is poured with precision to cr [...]
first words after 4.1 s, finished after 5.3 s
```

The first words arrived after 4.1 seconds, because this model reasons before it answers, and the script doesn't show the reasoning. From there on, the text appeared as it was written. With streaming, the wait for the first word depends mostly on how long the model thinks.

Then set the reasoning effort lower (lesson 2.4) and measure again.

## Streaming in an agent

An agent sends several requests per answer, and most of them end in tool calls. For the loop, nothing changes. It still needs the complete reply before it can run a tool. So you show the text as it arrives, wait for the end, and continue with the whole reply. The packages can put it together for you, like `get_final_message()` in the Claude version.

Between two requests, there is nothing to stream while a tool runs. A short status line, such as "Checking the stock…", tells the customer that something is happening. For a lookup that takes long, this often helps more than streaming.

There is a catch. Once a customer has read a piece of text, you can't take it back. The checks from lesson 15.3 look at the whole reply before anyone sees it, and that isn't possible if you show each word at once. You have two choices: hold the text back until the check has passed, or check it piece by piece and accept that something may slip through. For the café's order chat, short replies and a check before showing them are the safer choice.

The course's `Model` interface doesn't stream, to keep it small. If you need it, add a function that is called with each piece of text.

## Common mistakes

- Expecting a faster or cheaper reply.
- Running a tool before its inputs have arrived completely.
- Showing text that should have been checked first.
- Treating the stream as finished when it broke off. Wait for the last event.

## Recap

- Streaming shows a reply while it is being written. Time and cost stay the same.
- A stream is a series of events, with different names at each provider.
- The agent loop still works with the complete reply.
- While a tool runs, show a short status line.
- Text that has been shown can't be taken back, so decide what must be checked first.

Next, chapter 20 brings the café's agents into daily use.

Sources, checked 22 December 2026: streaming at [Google](https://ai.google.dev/gemini-api/docs/streaming), [OpenAI](https://developers.openai.com/api/docs/guides/streaming-responses), [Anthropic](https://platform.claude.com/docs/en/build-with-claude/streaming) and [Ollama](https://docs.ollama.com/api/openai-compatibility).
