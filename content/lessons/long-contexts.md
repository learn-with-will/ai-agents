---
slug: long-contexts
title: "Long contexts"
topic: context
kind: concept
summary: "More context isn't automatically better: recall degrades as the window fills, so an agent should keep only the tokens that help with the task at hand."
goal: "Explain context rot and the attention budget, spot what crowds an agent's context, and apply the rule of the smallest set of useful tokens."
requires: [context-window]
aliases: [context-bloat-and-degradation]
tags: [context, context-rot, context-engineering, agents]
related: [context-window, context-management, agent-memory, agentic-retrieval]
---
## Why you need it

> **Key idea:** a window that **fits** isn't the same as a window that works well.

Lesson 8.1 measured the order assistant's requests: by the tenth request, nearly a quarter of the
message text was old tool results, such as stock checks for orders already placed. All of it still
fits easily in a 1M-token window. So why worry?

Because Anthropic's own documentation says size has a cost beyond the bill. Answers can get worse as
the window fills, long before it's full. This lesson explains why, what crowds an agent's context,
and the rule Anthropic gives for what to keep.

## Context rot

> **Key idea:** as the window fills, the model's **recall** of what's in it gets worse.

The context-windows page puts it in two sentences: "more context isn't automatically better. As token
count grows, accuracy and recall degrade, a phenomenon known as *context rot*."

> **Context rot:** the drop in a model's ability to find and use information in its context as the
> amount of context grows.

Anthropic's engineering article *Effective context engineering for AI agents* (September 2025)
explains where the term comes from: "Studies on needle-in-a-haystack style benchmarking have
uncovered the concept of context rot: as the number of tokens in the context window increases, the
model's ability to accurately recall information from that context decreases." A
needle-in-a-haystack test hides one fact in a long text and asks the model to find it.

It also says how widespread it is: "While some models exhibit more gentle degradation than others,
this characteristic emerges across all models." The compaction page says the same in plain words:
"response quality degrades as a conversation grows."

Neither page gives a size at which this starts, and this course doesn't either. The point is the
direction: every token you add has to earn its place.

> **You might think:** "A 1M-token window means I can keep everything and let the model sort it out."
>
> **Actually:** the window sets what *fits*, not what the model uses well. Anthropic's docs: "This
> makes curating what's in context just as important as how much space is available."

## The attention budget

> **Key idea:** each new token **spends** a little of the model's limited attention.

The same article offers a picture for why this happens. Like people, who have limited working
memory, models have "an 'attention budget' that they draw on when parsing large volumes of context.
Every new token introduced depletes this budget by some amount."

The reason lies in how these models are built. In a transformer (the design behind today's
language models), every token can relate to every other token. The article notes this "results in n²
pairwise relationships for n tokens": double the tokens and there are four times as many pairs. As the
context grows, the model's "ability to capture these pairwise relationships gets stretched thin".

The article also notes that models are trained mostly on shorter texts, so they "have less experience
with, and fewer specialized parameters for, context-wide dependencies." In short: a long context is
harder work for the model, and some of that work goes wrong.

## What crowds the café's context

> **Key idea:** most of an agent's context is **leftovers** from earlier steps.

Look again at what the order assistant sends on a busy afternoon:

| In the context | Still useful? |
|---|---|
| The system prompt and examples | yes: the rules for every order |
| The current customer's messages | yes |
| Stock checks from earlier orders | rarely: stock has changed since |
| Full menu results from an hour ago | rarely: a fresh call is more accurate |
| Thinking from finished orders | rarely |

Old tool results are the biggest group, and the article names them as the easiest to remove: "once
a tool has been called deep in the message history, why would the agent need to see the raw result
again?" For the café they're also *wrong*: an old "12 croissants left" is out of date the moment
someone orders one.

Other things crowd the window too: tools the agent never uses (their definitions are sent every time),
a system prompt padded with rules for rare cases, and documents pasted in "just in case".

## The smallest useful set

> **Key idea:** keep the **fewest** tokens that give the best result.

The article gives the guiding rule of what it calls *context engineering*: "find the smallest possible
set of high-signal tokens that maximize the likelihood of some desired outcome."

For an agent, that leads to three habits, each covered later in the course:

- **Load things when needed, not up front.** The order assistant already does this: it calls
  `get_menu` instead of carrying the menu in its prompt. The article calls this "just in time"
  context: keep a reference (a tool, a file path, a search) and load the data when the task needs it.
  Chapter 10 does the same for the café's documents.
- **Clear what's finished.** Old tool results and finished thinking can be dropped or summarized
  (lesson 8.3).
- **Write down what must last.** Facts that matter later go into memory outside the window and are
  read back when needed (chapter 9).

## Common mistakes

- **Filling the window because it's there.** Space in the window is not a reason to use it; every
  token competes for the model's attention.
- **Keeping stale tool results.** Old stock and menu results are out of date and can mislead the
  model. Fetch fresh data instead.
- **Pasting whole documents into the prompt.** Retrieve the parts that matter (chapter 10).
- **Expecting a fixed safe size.** Anthropic's pages describe a trend, not a threshold; measure your
  own agent's quality as its context grows (chapter 17).

## Recap

- Context rot: as the token count grows, the model's accuracy and recall degrade, on all models.
- Anthropic describes an "attention budget" that every new token draws on.
- An agent's context fills mostly with leftovers: old tool results, finished thinking, unused tools.
- The rule: the smallest possible set of high-signal tokens for the outcome you want.
- Load data just in time, clear what's finished, and store what must last outside the window.

**You now know why more context can mean worse answers.** Next, lesson 8.3 shows how to trim,
clear and summarize an agent's context in code.
