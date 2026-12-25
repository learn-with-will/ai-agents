---
slug: wrong-answers-from-retrieval
title: "Wrong answers from retrieval"
topic: retrieval
kind: troubleshoot
summary: "A customer is told the croissant is nut-free: trace it to an old document, a bad split or a search without a real match, and fix each one."
goal: "Find out why retrieval led to a wrong answer by checking the passages first, and fix old documents, bad splits and searches without a match."
requires: [agentic-retrieval]
youtube: uTdps5dfB5k
youtubeLength: "2:53"
api: ["split_sections", "hybrid_search"]
aliases: [retrieval-failures]
tags: [rag, troubleshooting, allergens, retrieval]
related: [agentic-retrieval, chunks-and-indexes, hybrid-search, agent-that-did-the-wrong-thing]
---
## What you see

A customer asks "Is the croissant nut-free?" The assistant answers: "Yes, our allergen sheet says no nuts are used in our
kitchen." That is wrong. Since December the croissants come from a bakery that also uses almonds.

An answer like this can make someone ill. Before you touch the prompt, find out where it went wrong. Did the search return the
wrong passage, or did the model misread the right one? Every search result is in the conversation, so print or log it.

## Why it happens

We reproduced three causes with the café's documents and the code from this chapter.

**1. An old document is still in the index.** Someone copied last quarter's allergen sheet into the folder "just in case". Now
there are two croissant sections, and the old one ranks first:

```text
0.855 allergens-2026-09.md | Croissant | Contains wheat (gluten), milk and egg. No nuts are used in our kitchen.
0.801 allergens.md | Croissant | Contains wheat (gluten), milk and egg. Since December 2026 our croissants come from a new bakery
that also uses almonds, so they may contain traces of nuts.
```

The search compares meanings and knows nothing about dates. The model then answered correctly from the wrong passage.

**2. A chunk ends before the warning.** With chunks of 200 characters, the croissant entry is cut in the middle of a word:

```text
'Contains wheat (gluten), milk and egg. Baked in our kitchen.\n\n## Croissant\nContains wheat (gluten), milk and egg. Since December 2026 our croissants come from a new bakery\nthat also uses almonds, so t'
'hey may contain traces of nuts.\n'
```

The first piece mentions the croissant and ranks first, but the warning is gone. The second has the warning and doesn't say
what it is about.

**3. Nothing in the documents answers the question.** "Do you sell gluten-free bread?" still returns three passages:

```text
0.614 Scone | Contains wheat (gluten), milk and egg. Baked in our kitchen.
0.615 Croissant | Contains wheat (gluten), milk and egg. Since December 2026 our croissa
0.597 Flat white | Contains milk. With oat milk instead: contains oats, may contain glute
```

None of them mentions bread. A model that wants to help can still turn them into an answer that sounds right.

## How to fix it

**Keep one current version.** Move old documents out of the folder that is indexed. The café's are in `docs/archive/`, which
`load_index` doesn't read. Rebuild the index after every change, and put a date in documents that change.

**Split along the structure.** With one chunk per section, the item and its warning stay together. If you have to split by size,
overlap helps but guarantees nothing. With 100 characters of overlap, the best chunk contained the warning and had lost the
start of the entry.

**Make "I don't know" a normal answer.** A minimum score looks like an easy filter, but the numbers show its limits:

```text
0.619  Do you deliver?                  -> faq.md / Payment
0.614  Do you sell gluten-free bread?   -> allergens.md / Scone
0.559  Is there a dog bowl?             -> allergens.md / Tea
0.739  When do you close on Saturday?   -> faq.md / Opening hours
```

The documents answer "Do you deliver?" and say nothing about bread, yet the best scores of the two are almost the same. No
cut-off separates them. So the café relies on the rules from lesson 10.5: answer only from the passages, name the document, and
otherwise send the customer to the staff.

**Test the search on its own.** Keep a list of questions with the passage that should be found, and run it after every change to
the documents or the splitting. If the right passage isn't among the first three, fix the search. If it is and the answer is
wrong, fix the prompt or try another model. Chapter 17 turns such lists into automatic tests.

**For allergens, keep a person involved.** Recipes change faster than documents. The assistant quotes the sheet with its date and
tells the customer to check with the staff.

## Recap

- Look at the passages first. They tell you whether to fix the search or the prompt.
- An old document can rank above the current one, because the search doesn't know dates.
- Splitting by size can separate an item from its warning.
- A search always returns something, and a score alone can't tell you whether it is an answer.
- Test the search separately, with questions whose right passage you know.

Next, chapter 11 connects agents to tools through a shared standard.

Sources, checked 22 December 2026: Anthropic on
[contextual retrieval](https://www.anthropic.com/engineering/contextual-retrieval) and how it reduces failed searches. The scores
above are from our own runs with `bge-small-en-v1.5`.
