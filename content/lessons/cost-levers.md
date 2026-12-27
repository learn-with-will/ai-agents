---
slug: cost-levers
title: "Cost levers"
topic: cost-and-speed
kind: concept
summary: "Lower an agent's cost in a sensible order: first what costs no quality, then less reasoning or a smaller model, and measure every change."
goal: "Put ways to save in order, tell which ones may cost quality, and test each change on the same tasks before you keep it."
requires: [agent-costs, prompt-caching]
youtube: RxsBic_6cZE
youtubeLength: "2:43"
aliases: [cost-reduction-levers, model-cascades-and-routing]
tags: [cost, effort, models, caching]
related: [prompt-caching, batch-processing, routing, multi-agent-systems]
---
## Why you need it

The owner wants a lower bill and asks: "Can't we just use the cheapest model?" Perhaps. But some measures cost you nothing, and others trade quality for money. If you start with the second kind, you may give up quality that you could have kept.

## First, what costs no quality

**Keep the beginning stable.** Caching makes the repeated part of each request much cheaper (lesson 19.2).

**Send less.** Shorter tool results, fewer tools and a fresh conversation for each customer all reduce what the model reads on every step (lessons 6.1, 6.2 and 8.3). This often improves the answers too.

**Don't ask a model at all.** A total is arithmetic, and a rule can sort messages that come from a form. Plain code costs nothing.

**Let work wait.** If nobody is waiting for the answer, all three hosted providers offer half price (lesson 19.4).

**Stop runs that go wrong.** A few endless runs can cost more than all the normal ones together. Limits don't make a run cheaper, but they cap the damage (lesson 5.3).

## Then, what may cost quality

**Lower the reasoning effort.** Reasoning counts as written tokens, which are the expensive ones. In lesson 2.4, `qwen3:8b` answered a simple question with 3 tokens instead of 200. For hard tasks, less reasoning can lead to wrong answers.

**Use a smaller model.** The small models of the providers cost a fraction of the large ones. Sorting messages (lesson 13.2) is a good job for them. Planning a catering order may not be.

**Mix.** Use a small model for the easy step and a large one for the hard step. Or let a small one try first, check the result in code, and ask the large one only when the check fails:

```flow
job: A task @primary
small: Small model
check: Check in code | does it hold? @amber
big: Large model
done: Result @green
job -> small
small -> check
check -> done: yes
check -> big: no
big -> done
```

This saves money only if the small model gets most tasks right and the check finds its mistakes. Otherwise you pay twice.

> **You might think:** "A mix of models is always the cheapest."
>
> **Actually:** it is also more to test and more that can break. Try one model with different settings first.

## Measure each change

1. Take a fixed set of tasks with known results (chapter 17).
2. Run it before the change and after it.
3. Compare the success rate and the cost per finished task.
4. Keep the change only if the quality holds.

Change one thing at a time. If you switch the model, shorten the instructions and lower the effort all at once, you won't know which one caused the difference.

| Measure | Can quality drop? |
|---|---|
| Caching, waiting work, limits | no |
| Shorter results and conversations | rarely, but check |
| Less reasoning | yes |
| Smaller model | yes |

## Try it

If you have built project 17.5, run it twice: once as it is, and once with less reasoning. For a hosted model, add the setting from lesson 2.4 to your adapter. Compare the failed cases, the steps and the tokens. Would you accept the difference for half the cost?

## Common mistakes

- Starting with the cheapest model.
- Believing somebody else's percentages. Their tasks aren't yours.
- Changing several things at once.
- Saving on the tests. They are what shows you that a saving went too far.
- Spending days on a bill of a few euros.

## Recap

- First use what costs no quality: caching, shorter input, plain code, waiting work and limits.
- After that, try less reasoning or a smaller model, and measure.
- A small model with a check and a large one behind it can work, if the check is good.
- Change one thing at a time, and compare cost and success on the same tasks.

Next, lesson 19.4 gets the half price for work that can wait.

Sources, checked 22 December 2026: advice on cost from [OpenAI](https://developers.openai.com/api/docs/guides/production-best-practices), [Google on choosing a model](https://ai.google.dev/gemini-api/docs/choosing-a-model) and [Anthropic on effort](https://platform.claude.com/docs/en/build-with-claude/effort).
