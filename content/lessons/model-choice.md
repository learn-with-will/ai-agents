---
slug: model-choice
title: "Model choice"
topic: model-apis
kind: concept
summary: "Which Claude model to pick, how adaptive thinking and the effort setting decide how hard it thinks, and the old settings that are now rejected."
goal: "Choose a Claude model for a job, set the effort level, explain adaptive thinking, and avoid the removed temperature and prefill settings."
requires: [model-requests]
api: ["model", "output_config.effort"]
aliases: [steering-thinking-effort, models-and-effort]
tags: [models, effort, thinking, model-id, versions]
related: [model-requests, a-request-that-fails, cost-levers, versions-and-rollouts]
---
## Why you need it

> **Key idea:** the model and the effort level are the two **dials** you set on every request.

The café's assistant does different kinds of work. Answering "Is a flat white coffee or tea?"
needs almost no thought. Planning a catering order for 40 people with three allergies needs a lot.
Using the most powerful setting for everything is slow and expensive; using the cheapest for
everything gets the catering order wrong.

Two choices decide this on every request: which **model** answers, and how much **effort** it puts
in. This lesson covers both, and the older settings that you'll still see in tutorials but that
current models reject.

## The models

> **Key idea:** start with **Opus**, and move only when you have a reason.

As of December 2026, Anthropic's models overview lists four current models. Its advice: "If you're
unsure which model to use, start with Claude Opus 5.5 for most workloads."

| Model | What the docs say it's for |
|---|---|
| Claude Fable 5.2 | demanding reasoning, long agentic work |
| Claude Opus 5.5 | long-running agentic coding and knowledge work |
| Claude Sonnet 5.5 | the best mix of speed and intelligence |
| Claude Haiku 5.5 | high-volume, fast jobs: sorting, extracting, routing |

Their IDs, the strings your code sends as `model`:

```text
claude-fable-5-2   claude-opus-5-5   claude-sonnet-5-5   claude-haiku-5-5
```

They differ in price per token (Fable costs the most, Haiku the least) and in speed (the overview
rates Haiku "fastest", Sonnet "fast", Opus and Fable "moderate"). All four read up to 1 million
tokens and write up to 128,000 per reply.

For the café: Opus 5.5 runs the order assistant in this course. Haiku is the natural choice for
quick, repetitive jobs such as sorting customer messages (lesson 13.2). Fable is for when Opus at
high effort still falls short. Chapter 19 compares costs with real prices.

## Model IDs

> **Key idea:** a model ID is a **fixed** version; it won't change under you.

> **Model ID:** the exact name of a model version that you send in `model`, such as
> `claude-opus-5-5`.

The overview says that "every Claude model ID is a pinned snapshot". `claude-opus-5-5` today and
next month is the same model. Your agent's behaviour changes only when *you* change the ID.

The other side: models don't last forever. Anthropic deprecates old models and later retires them,
and "requests to retired models fail". The docs list Opus 5.5's retirement as "not sooner than
September 22, 2027". Keep the ID in one place in your code, so moving to a newer model is one change
(lesson 20.6).

## Adaptive thinking

> **Key idea:** current models **decide** for themselves how much to think.

> **Adaptive thinking:** the mode where Claude decides when and how much to reason before it
> answers, steered by the effort setting.

Before writing an answer, Claude can think: work through the problem in **thinking blocks** that
come before the text in the reply. On Opus 5.5 and Fable 5.2, the docs say thinking is "always on
and can't be turned off". Sending `thinking: {"type": "disabled"}` to Opus 5.5 returns a 400 error.

Two consequences for your code:

- Thinking is billed as output tokens, even when the thinking text comes back empty, and it counts
  toward `max_tokens`. That's why this course uses a generous `max_tokens` (16,000).
- Thinking blocks must go back unchanged when you continue the conversation (lesson 2.3).

## Effort

> **Key idea:** **effort** sets how thoroughly Claude works, and so how many tokens it spends.

> **Effort:** a request setting (`output_config.effort`) that trades thoroughness for token use:
> `low`, `medium`, `high`, `xhigh` or `max`.

```python
# cafe/effort.py
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    output_config={"effort": "low"},
    messages=[{"role": "user", "content": "Is 'flat white' a coffee or a tea? One word."}],
)
print([block.type for block in reply.content])
```

If you don't set it, each model has a default. On Opus 5.5 it is `medium`, one level lower than on
earlier Opus models; on Sonnet 5.5 and Fable 5.2 it is `high`; on Haiku 5.5 it is `medium`.

The effort page describes what changes with tools: lower effort tends to make fewer tool calls and
go "directly to action without preamble"; higher effort may "make more tool calls" and "explain
the plan before taking action". It also notes that effort barely changes how long the visible
reply is: ask for length in the prompt instead.

For the café: `low` for one-word answers, the default for ordinary orders, `high` or more for the
catering planner. The docs' advice is to test levels on your own tasks rather than guess (chapter
17 shows how).

## Settings that are gone

> **Key idea:** **temperature** and prefill belong to older models and tutorials.

Older code sets `temperature`, `top_p` or `top_k` to make replies more or less random. API version
`2026-10-21` removed them: the docs say a request that sends any of them "returns a 400 error on
every model". The current Python SDK no longer accepts them at all. Effort and a clear prompt replace
them.

Older code also uses a **prefill**: a half-written assistant message at the end of `messages`, for
Claude to continue. The docs say that on models after Claude 4.5, "the API returns a 400 error".
To get a fixed format, use structured outputs (chapter 7).

> **You might think:** "Lower temperature makes the agent reliable."
>
> **Actually:** current models reject `temperature`. Reliability comes from clear instructions,
> good tools, checks in your code and tests (chapters 3, 6, 7 and 17).

## Common mistakes

- **Copying model IDs from old tutorials.** IDs such as `claude-3-5-sonnet-20241022` belong to
  retired models; requests to them fail (lesson 2.5).
- **Using the top model and top effort for everything.** It's slower and costs more; pick the
  level per job.
- **Setting a small `max_tokens` with thinking on.** Thinking counts toward the cap and can use it
  all before any text appears.
- **Trying to turn thinking off on Opus 5.5.** It's a 400 error; lower the effort instead.

## Recap

- As of December 2026, the current models are Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5;
  Anthropic suggests starting with Opus 5.5.
- A model ID is a pinned version; retired models stop working.
- Adaptive thinking is always on for Opus 5.5 and Fable 5.2; thinking costs output tokens.
- `output_config.effort` (`low` to `max`) sets how thoroughly Claude works; Opus 5.5 defaults to
  `medium`.
- `temperature`, `top_p`, `top_k` and prefill are rejected on current models.

**You now know how to choose a model and an effort level.** Next, lesson 2.5 looks at requests
that fail, and how to tell why.
