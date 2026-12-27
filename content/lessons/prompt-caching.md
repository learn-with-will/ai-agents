---
slug: prompt-caching
title: "Prompt caching"
topic: cost-and-speed
kind: task
summary: "Let the provider reuse the unchanged beginning of each request: how caching works at each provider, how to check it, and what breaks it."
goal: "Explain what a provider can reuse between requests, arrange a request so that caching works, and check it in the reply."
requires: [agent-costs]
youtube: rkwKWYbghRw
youtubeLength: "2:38"
api: ["cached_tokens", "cache_control"]
aliases: [prompt-caching-mechanics]
tags: [cost, caching, latency, tokens]
related: [agent-costs, cost-levers, batch-processing, context-management]
---
## Why you need it

Lesson 19.1 showed that every step sends the instructions, the tools and the whole conversation again. You can't avoid that, because the model keeps nothing. But the provider can avoid doing the same work twice.

> **Prompt caching:** reusing the work on the beginning of a request that the provider has already processed for an earlier one, at a lower price.

## How it works

The cache compares requests from the start. As long as the beginning is exactly the same as in an earlier request, that part comes from the cache. At the first difference, normal processing begins, and everything after it counts in full.

In an agent, every request begins with the previous one, so most of it can be reused.

> **Prefix:** the part of a request from its start up to a certain point.

## At each provider

The principle is the same everywhere. The details aren't, and these were the rules for the course's models on 22 December 2026:

| Provider | Switched on | Shortest prefix |
|---|---|---|
| [Gemini](https://ai.google.dev/gemini-api/docs/caching) | by itself | 4,096 tokens |
| [OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching) | by itself | 1,024 tokens |
| [Claude](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | with `cache_control` | 512 tokens |

- Reading from the cache costs 5 percent of the normal price for all three of this course's main models.
- Writing to it costs 25 percent more than normal at OpenAI and Claude. Google plans the same for its Gemini 4 models from 12 January 2027.
- Entries disappear after a while. Claude keeps them for 5 minutes by default, and OpenAI for 30. Each use of an entry extends its life at Claude.

A request below the shortest length isn't cached, and you get no message about it. Ollama also reuses a beginning that is still in memory. That costs nothing and saves time.

## Seeing it work

These scripts send two questions with the same long beginning and print how many tokens came from the cache:

```python
# cafe/cache_gemini.py
from google import genai
from cafe.long_prompt import LONG_PROMPT, QUESTIONS

client = genai.Client()
for question in QUESTIONS:
    reply = client.interactions.create(
        model="gemini-helium", system_instruction=LONG_PROMPT, input=question)
    if reply.usage:
        print(reply.usage.total_input_tokens, "read, cached:", reply.usage.total_cached_tokens)
```

```python
# cafe/cache_openai.py
from openai import OpenAI
from cafe.long_prompt import LONG_PROMPT, QUESTIONS

client = OpenAI()
for question in QUESTIONS:
    reply = client.responses.create(
        model="gpt-6.2-sol", instructions=LONG_PROMPT, input=question)
    if reply.usage:
        print(reply.usage.input_tokens, "read, cached:",
              reply.usage.input_tokens_details.cached_tokens)
```

```python
# cafe/cache_claude.py
import anthropic
from cafe.long_prompt import LONG_PROMPT, QUESTIONS

client = anthropic.Anthropic()
for question in QUESTIONS:
    reply = client.messages.create(
        model="claude-opus-5-6", max_tokens=16000,
        system=[{"type": "text", "text": LONG_PROMPT, "cache_control": {"type": "ephemeral"}}],
        messages=[{"role": "user", "content": question}])
    print("cached:", reply.usage.cache_read_input_tokens,
          "written to the cache:", reply.usage.cache_creation_input_tokens)
```

The café's real instructions are too short for a cache, so the scripts use a longer text:

```python
# cafe/long_prompt.py
from cafe.index import DOCS
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES

# Caching needs a long beginning, so the café's documents are in here ten times.
LONG_PROMPT = SYSTEM_PROMPT_WITH_EXAMPLES + "\n".join(
    path.read_text(encoding="utf-8") for path in sorted(DOCS.glob("*.md"))) * 10
QUESTIONS = ["When do you open on Saturday?", "Do you have soy milk?"]
```

We checked the three scripts with scripted replies, so we have no real cache numbers to show. If the second request reports zero cached tokens, look for something that changes at the start.

## Try it

You can see the effect for free with Ollama, in time instead of money:

```python
# try_prefix.py
import time
from cafe.config import get_model
from cafe.long_prompt import LONG_PROMPT

model = get_model()
model.reply("Be brief.", ["Hello!"], [])  # load the model first
for title, prompt in [("first time", LONG_PROMPT), ("same beginning", LONG_PROMPT),
                      ("changed beginning", "It is 12:01.\n" + LONG_PROMPT)]:
    start = time.time()
    reply = model.reply(prompt, ["Answer with one word: do you have soy milk?"], [])
    per_token = f"{reply.input_tokens} read, {reply.output_tokens} written"
    print(f"{title:18} {time.time() - start:5.1f} s  ({per_token})")
```

```text
first time           5.7 s  (6659 read, 200 written)
same beginning       2.0 s  (6659 read, 129 written)
changed beginning    5.9 s  (6668 read, 161 written)
```

The second request had the same beginning, and Ollama could reuse it. It took about a third of the time. In the third, one line at the top was new, and everything after it had to be read again. The written tokens differ a little between runs, so small differences in time mean nothing.

## What breaks the cache

Anything that changes near the start makes everything after it new:

- the time or a request number in the instructions;
- a different list of tools, or the same tools in another order;
- a customer's name at the top of the instructions;
- a different model.

So put what never changes first: tools, instructions, documents. Put what changes last. If the model needs the time, add it to the latest message.

This is one more reason to only add to a conversation and not to edit it (lesson 8.3).

## Common mistakes

- A timestamp in the system prompt.
- Assuming it works. Look at the cached tokens in the reply.
- Changing the tools in the middle of a conversation.
- Expecting savings from a single request, or from requests that are hours apart.

## Recap

- Caching reuses the beginning of a request if it is exactly the same as before.
- Gemini and OpenAI do it by themselves. For Claude, you mark the point.
- Cached tokens cost a small part of the normal price, and there is a minimum length.
- Keep the start of your requests unchanged, and put changes at the end.
- Check the number of cached tokens in the reply.

Next, lesson 19.3 looks at other ways to lower the cost.
