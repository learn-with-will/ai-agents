---
slug: retrieval-augmented-generation
title: "Retrieval-augmented generation"
topic: retrieval
kind: concept
summary: "Answer from the café's own documents: find the passages that match a question and put them in the prompt, and know when pasting everything is simpler."
goal: "Explain the two phases of retrieval-augmented generation, decide when a small knowledge base can simply go in the prompt, and name what retrieval can't fix."
requires: [system-prompts, context-window]
aliases: [rag-fundamentals]
tags: [rag, retrieval, knowledge, fundamentals]
related: [embeddings, chunks-and-indexes, agentic-retrieval, wrong-answers-from-retrieval]
---
## Why you need it

> **Key idea:** the model knows a lot about the world and **nothing** about the café.

Customers ask the order assistant things no tool answers: "When do you close on Saturday?", "Is
there oat milk?", "Does the croissant contain nuts?" The answers are in the café's own documents: a
page of questions customers ask, an allergen sheet, notes on catering orders. Claude has never seen
them. Asked without them, it can only guess, and the system prompt from lesson 3.1 rightly tells it
not to.

The fix is to give Claude the right part of those documents when a question needs it. That is
**retrieval-augmented generation**, usually shortened to **RAG**. Anthropic's post *Introducing
Contextual Retrieval* (September 2024) describes it as "a method that retrieves relevant information
from a knowledge base and appends it to the user's prompt".

> **Knowledge base:** the collection of documents an assistant may answer from. For the café: the
> FAQ, the allergen sheet and the catering notes.

## The simplest option first

> **Key idea:** if the documents are **small**, put all of them in the prompt.

Before building anything, check the size. The same post is direct about it: "If your knowledge base
is smaller than 200,000 tokens (about 500 pages of material), you can just include the entire
knowledge base in the prompt that you give the model, with no need for RAG or similar methods." It
adds that prompt caching (lesson 19.2) makes this faster and cheaper, because the unchanged
documents aren't processed again on every request.

The café's three documents together are about 400 words. Pasting them into the system prompt is the
right first answer, and you lose nothing by starting there.

Retrieval earns its place when the documents grow: years of recipes, every supplier contract, a
shared drive full of notes. Then they no longer fit, or they fit but every request carries hundreds
of pages for one sentence of answer, and you pay for all of them (chapter 8 shows why long contexts
also make answers worse). This chapter builds retrieval on the café's small documents so you can see
every step; the same code works on a thousand pages.

| Knowledge base | Approach |
|---|---|
| a few pages | put it all in the prompt |
| more than fits, or costly to send | retrieve the passages that match |

## How retrieval works

> **Key idea:** RAG has two **phases**: prepare the documents once, then search for each question.

**Once, ahead of time (indexing).** Split each document into small pieces called **chunks**, a few
hundred tokens at most according to Anthropic's post. Turn each chunk into an embedding, a list of
numbers that captures its meaning (lesson 10.2). Store the chunks with their embeddings in an
**index** (lesson 10.3).

**For every question (retrieval).** Turn the question into an embedding too, find the chunks whose
embeddings are closest, and add those few chunks to the prompt. Then Claude answers, with the right
passages in front of it.

```sequence
@steps
actor app: Your code | the assistant @primary
actor index: Index | the café's chunks @amber
actor model: Claude | the model @neutral
app -> index: "Does the croissant contain nuts?"
= The question is turned into numbers the same way the chunks were.
index --> app: the 3 closest chunks
= The allergen sheet's croissant section comes first.
app -> model: the question plus those chunks
= Claude reads the passages it needs, and nothing else.
model --> app: an answer based on them
= "The allergen sheet says it may contain traces of nuts."
```

**Retrieval** is the search part. **Augmented generation** is the rest: Claude writes its answer
with the found passages added to its prompt.

## The café's knowledge base

> **Key idea:** retrieval is only as good as the **documents** behind it.

The café keeps its documents as short text files, one topic per section:

| File | What it holds |
|---|---|
| `faq.md` | hours, milk, pick-up, payment, Wi-Fi |
| `allergens.md` | one section per menu item, with a date |
| `catering.md` | notice, what we offer, vegan guests, delivery |

Two habits make them retrieval-friendly. Each section is about one thing and starts with a heading,
so a chunk can be one section with its heading. And the allergen sheet says which version it is
and which one it replaces, because an old copy left lying around is one of the classic causes of a
wrong answer (lesson 10.6).

## In an agent

> **Key idea:** in an agent, search becomes a **tool** the model decides to use.

The diagram above is the classic RAG pipeline: your code searches before every question, whether it
needs it or not. In an agent, retrieval can also be a tool, `search_cafe_docs`, that Claude calls
when a question needs the documents, with a query it writes itself, perhaps several times. "Two
lattes" needs no search; "can my nut-allergic son eat the croissant?" does. Lesson 10.5 builds that.

## What retrieval doesn't fix

> **Key idea:** retrieval gives the model **passages**; it doesn't make them right.

> **You might think:** "With RAG, the model can't make things up any more."
>
> **Actually:** the model answers from whatever passages it's given. In lesson 10.6, an index that
> still held the old allergen sheet ranked it first for "Is the croissant nut-free?", and that old
> sheet says no nuts are used. A confident answer from the wrong passage is still wrong.

Three things can still go wrong, and lesson 10.6 shows each one: the search finds nothing that
answers the question, it finds the wrong piece, or the documents themselves are out of date. Anthropic's
post says traditional RAG "often results in the system failing to retrieve the relevant information",
and proposes ways to fail less, not never. For anything where a wrong answer can hurt, allergens
above all, the agent must say so when the passages don't clearly answer, and send the customer to a
person.

## Common mistakes

- **Building retrieval for a few pages.** If the documents fit comfortably in the prompt, put them
  there; add retrieval when size or cost demands it.
- **Trusting the answer because it came from "the documents".** Check which passage it came from;
  the right answer needs the right, current passage.
- **Leaving old versions in the knowledge base.** Remove or clearly archive outdated documents,
  and put a date on the ones that change.
- **No fallback.** When nothing relevant is found, the agent should say "I don't know" and point to
  a person, not stretch the nearest passage into an answer.

## Recap

- RAG retrieves relevant passages from a knowledge base and adds them to the prompt.
- If the whole knowledge base is small, putting it in the prompt is simpler and loses nothing.
- Indexing happens once (chunks, embeddings, index); retrieval happens for each question.
- In an agent, search can be a tool the model calls when it needs the documents.
- Retrieval can miss, pick the wrong chunk or find an old document, so keep a "please ask the
  staff" fallback.

**You now know what retrieval-augmented generation is and when to use it.** Next, lesson 10.2 turns
text into embeddings, the numbers that let a computer compare meanings.
