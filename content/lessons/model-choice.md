---
slug: model-choice
title: "Model choice"
topic: model-apis
kind: concept
summary: "How to pick a model by quality, speed and price, how to set the amount of reasoning at each provider, and why model names should be fixed."
goal: "Choose a model for a job by testing it on your own cases, set its reasoning effort, and use a fixed model version."
requires: [model-requests]
youtube: 8nLP_-OpYhM
youtubeLength: "2:49"
api: ["model", "thinking_level", "reasoning.effort"]
aliases: [steering-thinking-effort, models-and-effort]
tags: [models, effort, reasoning, model-id, versions]
related: [model-requests, a-request-that-fails, cost-levers, versions-and-rollouts]
---
## Why you need it

"Is a flat white a coffee or a tea?" needs almost no thought. A catering plan for 40 people with three
allergies needs a lot. The strongest model at its highest setting would answer both, slowly and at a
high price. The cheapest one might get the catering plan wrong.

Two settings decide this on every request: which model answers, and how much it reasons first.

## Sizes

Each provider sells several models. The large ones do better on hard problems. The small ones are faster
and cost less per token. These were the current general-purpose models on 22 December 2026:

| Provider | Large to small |
|---|---|
| Gemini | `gemini-4-carbon`, `gemini-4-neon`, `gemini-helium`, `gemini-3.5-flash-lite` |
| OpenAI | `gpt-6.3-astra`, `gpt-6.2-sol`, `gpt-6-luna` |
| Claude | `claude-fable-5-2`, `claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5` |

This list will be out of date soon. Look at the providers' own pages before you choose:
[Gemini](https://ai.google.dev/gemini-api/docs/models),
[OpenAI](https://developers.openai.com/api/docs/models),
[Claude](https://platform.claude.com/docs/en/models/overview) and the
[Ollama library](https://ollama.com/search?c=tools), where the link shows models that can use tools.

For a local model, size also decides whether it runs at all. `qwen3:8b` is a 5.2 GB download, and it has to
fit in your computer's memory together with the conversation.

## How to choose

Four things matter for an agent:

- Quality on your own task. Public rankings don't include Corner Café's orders. Run a few of your own
  cases on two or three models and compare. Chapter 17 turns that into a proper test.
- Speed. An agent waits for the model on every step, so a slow model is slow several times over.
- Price per token, for reading and for writing. Chapter 19 compares prices.
- What the model supports. An agent needs a model that can call tools, and enough room for a long
  conversation (chapter 8).

Start with a middle-sized model. If it passes your cases, try a smaller one. If it fails, try a larger one
or more reasoning. You can also mix: a small model to sort the café's messages, a larger one to plan the
catering.

This course uses `gemini-helium`, `qwen3:8b`, `gpt-6.2-sol` and `claude-opus-5-6` in its code. Any of the
others works too, if it can call tools.

## Reasoning effort

Many current models reason before they answer. That helps with hard problems, but it takes time, and the
reasoning counts as written tokens.

> **Reasoning effort:** a request setting that tells a model how much to reason before it answers.

Every provider has the setting, under a different name:

```python
# cafe/effort_gemini.py
from google import genai

reply = genai.Client().interactions.create(
    model="gemini-helium", input="Is a flat white a coffee or a tea? One word.",
    generation_config={"thinking_level": "low"},
)
print(reply.output_text)
```

```python
# cafe/effort_ollama.py
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
reply = client.responses.create(
    model="qwen3:8b", input="Is a flat white a coffee or a tea? One word.",
    reasoning={"effort": "none"},
)
print(reply.output_text)
```

```python
# cafe/effort_openai.py
from openai import OpenAI

reply = OpenAI().responses.create(
    model="gpt-6.2-sol", input="Is a flat white a coffee or a tea? One word.",
    reasoning={"effort": "low"},
)
print(reply.output_text)
```

```python
# cafe/effort_claude.py
import anthropic

reply = anthropic.Anthropic().messages.create(
    model="claude-opus-5-6", max_tokens=16000,
    messages=[{"role": "user", "content": "Is a flat white a coffee or a tea? One word."}],
    output_config={"effort": "low"},
)
print("".join(b.text for b in reply.content if b.type == "text"))
```

The levels also differ, even between models of the same provider:

| Setting | Levels on this course's model |
|---|---|
| Gemini `thinking_level` | `minimal` to `xhigh`, default `high` |
| Ollama `reasoning.effort` | depends on the model |
| OpenAI `reasoning.effort` | `low` and up; `none` is rejected |
| Claude `output_config.effort` | `low` to `max`, default `medium` |

A level such as `medium` doesn't mean the same amount of reasoning at two providers, or on two models from
one provider. Test it on your own task instead of copying a level across.

## Model names and versions

> **Model ID:** the exact name you send in `model`, such as `gpt-6.2-sol`.

Some IDs point to one fixed version. Others are moving names that always point to the newest one, such as
`gemini-flash-latest`. With a moving name, your agent can start behaving differently on a day when you
changed nothing. Google's docs recommend a specific stable model for most live apps, and Anthropic says
each of its IDs is a fixed version.

Fixed versions get retired one day, and requests to them then fail. Keep the ID in one place in your code
so that changing it is a small edit. Lesson 20.6 covers how to switch safely.

## Temperature

Older tutorials set `temperature`, a number that makes replies more or less varied. Many current models no
longer use it. Recent Gemini models ignore it. Claude's current API and some OpenAI models reject a request that
sends it. Local models still accept it.

> **You might think:** "A low temperature makes an agent reliable."
>
> **Actually:** it makes replies more alike, and they can all be wrong in the same way. Clear instructions,
> good tools, checks in your code and tests make an agent reliable.

## Try it

Run the effort file for your provider. Then remove the effort setting, run it again and compare the time
and the tokens. On our computer, `qwen3:8b` answered "Coffee." both times. With `low` it wrote 200 tokens in
2.2 seconds. With `none` it wrote 3 tokens in 0.9 seconds.

## Common mistakes

- Copying a model name from an old tutorial. The model may be retired, and the request then fails.
- Using the largest model at the highest effort for everything. Pick a level for each job.
- Setting a small length cap on a model that reasons. The reasoning can use up the whole cap before any
  text appears.
- Assuming one provider's effort level means the same at another.

## Recap

- Larger models handle harder tasks. Smaller ones are faster and cheaper.
- Choose by testing your own cases, starting in the middle.
- Reasoning effort trades time and tokens for more careful answers. Its name and levels differ by
  provider.
- Prefer fixed model versions, and keep the name in one place.
- Many current models ignore or reject `temperature`.

Next, lesson 2.5 looks at requests that fail.

Sources, checked 22 December 2026:
[Gemini thinking](https://ai.google.dev/gemini-api/docs/thinking),
[OpenAI reasoning](https://developers.openai.com/api/docs/guides/reasoning),
[Claude effort](https://platform.claude.com/docs/en/build-with-claude/effort),
[Ollama thinking](https://docs.ollama.com/capabilities/thinking).
