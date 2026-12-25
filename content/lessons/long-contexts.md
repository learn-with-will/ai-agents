---
slug: long-contexts
title: "Long contexts"
topic: context
kind: concept
summary: "More context isn't automatically better: models can overlook things in long texts, so an agent should keep only what helps with the task."
goal: "Explain why long contexts can make answers worse, spot what fills an agent's context, and decide what to keep, drop or store elsewhere."
requires: [context-window]
youtube: VWRQjZBsJxY
youtubeLength: "2:45"
aliases: [context-bloat-and-degradation]
tags: [context, context-rot, long-context, agents]
related: [context-window, context-management, agent-memory, agentic-retrieval]
---
## Why you need it

The order assistant's conversation from lesson 8.1 still fits easily into a window of a million tokens. So why
not keep everything?

Size has a cost besides the bill. A model can overlook something in a long context, well before the window is
full. This lesson looks at the evidence and at what to keep.

## What research found

In [Lost in the Middle](https://arxiv.org/abs/2307.03172) (2023), researchers gave language models a question and
several documents, only one of which held the answer. They moved that document around. The models did best when it
came first or last, and clearly worse when it was in the middle. That included models built for long contexts.

The models in that study are old now, and newer ones handle long texts better. But the problem hasn't gone away.
Anthropic's 2025 article on
[context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) reports that
as the number of tokens grows, models get worse at recalling what is in them. It says this appears in all models,
in some more than in others.

> **Context rot:** the drop in a model's ability to find and use information as its context grows.

The article uses that name. It gives no size at which the effect starts, so don't look for a safe number. Test your
own agent with long conversations.

> **You might think:** "The window holds a million tokens, so I can put everything in."
>
> **Actually:** the window tells you what fits. It doesn't tell you what the model will use well.

## What fills the café's context

Look at what the order assistant sends on a busy afternoon:

| In the context | Still useful? |
|---|---|
| Instructions and examples | yes, for every order |
| The current customer's messages | yes |
| Stock checks from earlier orders | no, the stock has changed |
| The full menu from an hour ago | rarely, a new call is more accurate |
| Definitions of tools it never uses | no |

Old tool results are the largest group. For the café they are also wrong: "12 croissants left" is out of date as
soon as someone buys one.

## Keep what helps

Anthropic's article sums up the goal as finding the smallest set of useful tokens that gets the result you want. For
an agent, three habits lead there:

- **Load things when they're needed.** The assistant calls a tool for the menu instead of carrying it in its
  instructions. Chapter 10 does the same with the café's documents.
- **Drop what's finished.** Start a new conversation for a new customer. In a long one, replace the old part with a
  summary (lesson 8.3).
- **Write down what must last.** Facts you need later belong in a file or a database, and come back when they're
  needed (chapter 9).

When a prompt has to be long, the position of the parts can matter. Google's guide to
[long context](https://ai.google.dev/gemini-api/docs/long-context) suggests putting the question at the end, after the
long text.

## Try it

You can test this with your own model. Put one odd fact in the middle of a long text, and ask for it:

```python
# try_long.py
from cafe.config import get_model

FILLER = "On day {n}, the café served its usual customers and nothing special happened.\n"
FACT = "On day {n}, a parrot named Olaf knocked over the milk.\n"
QUESTION = "\nOn which day did a parrot knock over the milk? Answer with the number only."
model = get_model()
for size in (100, 400):
    for name, day in (("start", 3), ("middle", size // 2), ("end", size - 3)):
        text = "".join((FACT if n == day else FILLER).format(n=n) for n in range(1, size + 1))
        reply = model.reply("Answer from the text.", [text + QUESTION], [])
        print(f"{reply.input_tokens:6} tokens, fact at the {name} (day {day}): {reply.text}")
```

With `qwen3:8b`:

```text
  1730 tokens, fact at the start (day 3): 3
  1730 tokens, fact at the middle (day 50): 50
  1730 tokens, fact at the end (day 97): 97
  7130 tokens, fact at the start (day 3): 3
  7130 tokens, fact at the middle (day 200): 200
  7130 tokens, fact at the end (day 397): 397
```

All six answers are right. At these sizes, and with a fact that is easy to recognize, this model has no problem. Try larger numbers, as far as your context length allows, and facts that look more like the text around them. That is closer to what an agent has to do.

## Common mistakes

- Filling the window because there is room.
- Keeping old tool results that have since become wrong.
- Pasting whole documents into the prompt "just in case".
- Relying on a number from a blog post. Measure with your own model and your own conversations.

## Recap

- Models can miss information in a long context, especially in the middle, and this gets worse as it grows.
- The effect differs between models, and there is no fixed safe size.
- Most of an agent's context is left over from earlier steps.
- Load data when it's needed, drop what's finished, and store what must last outside the conversation.

Next, lesson 8.3 shows how to shorten a conversation without breaking it.
