---
slug: retrieval-augmented-generation
title: "Retrieval-augmented generation"
topic: retrieval
kind: concept
summary: "Answer from the café's own documents: find the passages that match a question, add them to the prompt, and know when you don't need a search."
goal: "Explain the two phases of retrieval-augmented generation, decide when to put everything in the prompt, and name what retrieval can't fix."
requires: [system-prompts, context-window]
youtube: Nq8-R0XQ4HA
youtubeLength: "2:39"
aliases: [rag-fundamentals]
tags: [rag, retrieval, knowledge, fundamentals]
related: [embeddings, chunks-and-indexes, agentic-retrieval, wrong-answers-from-retrieval]
---
## Why you need it

Customers ask things that no tool answers: "When do you close on Saturday?" "Is there oat milk?" "Does the croissant
contain nuts?" The answers are in the café's own documents: a page of common questions, an allergen sheet and notes on
catering. The model has never seen them. Without them it can only guess, or say it doesn't know.

So the program has to give the model the right part of those documents when a question needs it.

> **Retrieval-augmented generation (RAG):** finding passages that match a question in a collection of documents, and
> adding them to the prompt before the model answers.

The name comes from a [2020 research paper](https://arxiv.org/abs/2005.11401) that combined a language model with a
search over Wikipedia. Today people use it for almost any system that looks things up before it answers.

> **Knowledge base:** the documents an assistant may answer from.

## The simplest option first

If the documents are short, put all of them in the prompt. Anthropic's post on
[contextual retrieval](https://www.anthropic.com/engineering/contextual-retrieval) suggests this for anything under
200,000 tokens, about 500 pages, on a model that has room for it. A local model has much less room (lesson 8.1), so
there the point comes earlier.

The café's three documents have about 400 words together. For them, pasting everything into the instructions is the
right answer. We build retrieval anyway, because small documents let you see each step.

Retrieval pays off when the documents no longer fit, or when sending all of them with every request costs too much for
one sentence of answer.

## How it works

There are two phases.

**Once, ahead of time.** Split each document into small pieces called chunks. Turn each chunk into a list of numbers that
represents its meaning, called an embedding (lesson 10.2). Store both in an index (lesson 10.3).

**For every question.** Turn the question into numbers in the same way. Find the chunks that are closest. Add them to the
prompt, and let the model answer:

```sequence
@steps
actor app: Your code | the assistant @primary
actor index: Index | the café's chunks @amber
actor model: Model | writes the answer @neutral
app -> index: "Does the croissant contain nuts?"
= The question is turned into numbers the same way the chunks were.
index --> app: the 3 closest chunks
= The allergen sheet's croissant section comes first.
app -> model: the question plus those chunks
= The model reads only the passages it needs.
model --> app: an answer based on them
= "The allergen sheet says it may contain traces of nuts."
```

## The café's documents

| File | What it holds |
|---|---|
| `faq.md` | hours, milk, pick-up, payment, Wi-Fi |
| `allergens.md` | one section per menu item, with a date |
| `catering.md` | notice, what we offer, vegan guests, delivery |

Save them in `cafe/docs/`. They are written so that retrieval works well. Each section is about one thing and has a
heading. The allergen sheet says which version it is, because an old copy is a common cause of wrong answers (lesson
10.6).

Here is one section, as an example:

```text
## Croissant
Contains wheat (gluten), milk and egg. Since December 2026 our croissants come from a new bakery
that also uses almonds, so they may contain traces of nuts.
```

## In an agent

In the diagram, your code searches before every question. An agent can also have search as a tool. The model then
decides whether to search and what for, and may search again. "Two lattes" needs no search. "Can my son eat the croissant?
He's allergic to nuts" does. Lesson 10.5 builds that.

## What retrieval doesn't fix

> **You might think:** "With RAG, the model can't make things up any more."
>
> **Actually:** it answers from the passages it gets, and those can be wrong. In lesson 10.6, an old allergen sheet is
> found first for "Is the croissant nut-free?", and it says that no nuts are used.

Three things can go wrong. The search finds nothing useful, it finds the wrong passage, or the document is out of date.
The model can also ignore a passage and use what it learned in training. When a wrong answer could hurt someone, the
assistant has to be able to say "I don't know, please ask the staff".

## Common mistakes

- Building a search for a few pages. Put them in the prompt.
- Trusting an answer because "it came from the documents". Look at which passage it came from.
- Leaving old versions in the collection. Remove them, and date the ones that change.
- Having no answer for "nothing found".

## Recap

- RAG finds passages that match a question and adds them to the prompt.
- If all the documents fit comfortably, skip the search and include them.
- Preparing the index happens once. Searching happens for every question.
- In an agent, search can be a tool that the model decides to use.
- Retrieval can find nothing, the wrong passage or an old one, so keep a way to say "I don't know".

Next, lesson 10.2 turns text into numbers.
