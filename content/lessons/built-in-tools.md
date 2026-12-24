---
slug: built-in-tools
title: "Built-in tools"
topic: tools
kind: task
summary: "Tools the provider runs for you, such as web search: how they differ from your own tools, what they cost, and when to write your own instead."
goal: "Tell built-in tools from your own, switch on web search at a provider, handle its reply, and decide when to write a tool yourself."
requires: [tool-use, tool-schemas]
youtube: Si0M3OXiIcE
youtubeLength: "2:29"
api: ["google_search", "web_search"]
aliases: [client-vs-server-tools, server-tools]
tags: [built-in-tools, web-search, code-execution, citations]
related: [tool-use, the-agent-loop, sandboxes, research-agents]
---
## Why you need it

The café's owner asks which oat milks baristas recommend for latte art. The answer is on the web, and
`cafe/shop.py` knows nothing about it. You could write a `search_web` tool: find a search service, get a key,
fetch pages and clean them up. Or you can switch on a search tool that the provider already runs.

> **Built-in tool:** a tool that the model's provider defines and runs on its own servers.

OpenAI and Google use this name. Anthropic calls them server tools.

## Who runs the tool

With your own tools, the model asks and your code runs the function. A built-in tool never reaches your
code. The provider runs it during the request, and the reply already contains what it found:

```sequence
@steps
actor app: Your code | search.py @primary
actor api: Provider | model and search tool @neutral
app -> api: the question, with web search switched on
= You only name the tool. There is no function to write.
note api: searches, reads, may search again | all in one request @amber
api --> app: the answer, with its sources
= Your code gets the finished reply and has no result to send.
```

There is a middle kind too. OpenAI and Anthropic define some tools, such as a shell or a text editor, that
your own code has to run. The model has been trained to use them, but you do the work and carry the risk
(lesson 16.3).

## What is available

| Tool | What it does |
|---|---|
| Web search | finds current pages and answers with links |
| Code execution | writes and runs code in the provider's sandbox |
| File search | searches documents you uploaded |

Gemini and OpenAI have all three. Claude has the first two, and also a tool that reads a whole web page.
Ollama can search the web only with an account and its cloud models. With a purely local model, you write
such tools yourself.

## Web search in code

You add the tool by its type. The scripts print the kinds of items in the reply, then the answer:

```python
# cafe/search_gemini.py
from google import genai

reply = genai.Client().interactions.create(
    model="gemini-helium",
    input="Which oat milks do baristas recommend for latte art?",
    tools=[{"type": "google_search"}],
)
print([step.type for step in reply.steps or []])
print(reply.output_text)
```

```python
# cafe/search_openai.py
from openai import OpenAI

reply = OpenAI().responses.create(
    model="gpt-6.2-sol",
    input="Which oat milks do baristas recommend for latte art?",
    tools=[{"type": "web_search"}],
)
print([item.type for item in reply.output])
print(reply.output_text)
```

```python
# cafe/search_claude.py
from typing import Any
import anthropic

client = anthropic.Anthropic()
messages: list[Any] = [
    {"role": "user", "content": "Which oat milks do baristas recommend for latte art?"}]
text = ""
for _ in range(5):
    reply = client.messages.create(
        model="claude-opus-5-6", max_tokens=16000, messages=messages,
        tools=[{"type": "web_search_20260318", "name": "web_search", "max_uses": 3}],
    )
    print([block.type for block in reply.content])
    text += "".join(b.text for b in reply.content if b.type == "text")
    messages.append({"role": "assistant", "content": reply.content})
    if reply.stop_reason != "pause_turn":  # paused: send it back to continue
        break
print(text)
```

The Claude version has a small loop, because a long search can **pause**. The reply then ends with the stop
reason `pause_turn`. You send it back unchanged, and the model carries on.

The answers come with citations: links to the pages used. Google and OpenAI both have rules for showing
them. OpenAI, for example, requires clickable links next to the text. Lesson 21.2 covers citations.

## What it costs

A built-in tool can cost money on top of the tokens. These were the prices for web search on 22 December
2026:

| Provider | Price |
|---|---|
| [Gemini](https://ai.google.dev/gemini-api/docs/pricing) | 5,000 searches a month free, then $14 per 1,000 |
| [OpenAI](https://developers.openai.com/api/docs/pricing) | $10 per 1,000 |
| [Claude](https://platform.claude.com/docs/en/about-claude/pricing) | $10 per 1,000 |

One question can trigger several searches, and each one counts. The pages found also count as tokens the
model reads. Claude lets you cap the number with `max_uses`, as the code does.

## Built-in or your own

Use a built-in tool when it does what you need. You write less code, and the provider keeps it working. Write
your own when:

- the data is yours, such as the café's stock;
- you want the agent to run on any provider, because built-in tools differ and a local model has none;
- you need to check or log every call before it happens.

The order assistant uses only its own tools. The research agent in chapter 21 puts web search behind one
function, so that the provider can be swapped.

## Try it

This lesson's scripts need a hosted provider, and a search may cost a cent or two. Run the one for your
provider and look at the first line it prints. You'll see items such as `google_search_call` or
`web_search_call` before the text. Then ask something the model surely knows, such as "What is a flat white?"
Does it still search?

We checked these scripts with scripted replies and the real packages, including a search that paused once.
We didn't run live searches.

## Common mistakes

- Sending a tool result for a built-in tool. The provider has already run it.
- Assuming every tool from a provider runs itself. A shell or text editor tool may be waiting for your code.
- Forgetting the price per search. Cap it where you can, and watch the usage page.
- Dropping the links. Readers need them to check the answer, and the provider's terms may require them.

## Recap

- A built-in tool runs on the provider's servers, inside the request.
- Common ones are web search, code execution and file search. What you get depends on the provider.
- They can cost extra per use, on top of tokens.
- Write your own tool for your own data, and when the agent should run on any provider.

Next, chapter 5 puts tool calls into a loop.

Sources, checked 22 December 2026: tools at
[Google](https://ai.google.dev/gemini-api/docs/tools), [OpenAI](https://developers.openai.com/api/docs/guides/tools)
and [Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview);
[web search](https://docs.ollama.com/capabilities/web-search) at Ollama.
