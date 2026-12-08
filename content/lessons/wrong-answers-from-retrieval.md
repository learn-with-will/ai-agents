---
slug: wrong-answers-from-retrieval
title: "Wrong answers from retrieval"
topic: retrieval
kind: troubleshoot
summary: "A customer is told the croissant is nut-free: trace it to an old document, a bad chunk split or a search with no real match, and fix each one."
goal: "Find which retrieval failure caused a wrong answer by checking the passages first, fix old documents, bad splits and no-match searches, and keep a fallback."
requires: [agentic-retrieval]
api: ["split_sections", "hybrid_search", "similarity score"]
aliases: [retrieval-failures]
tags: [rag, troubleshooting, allergens, retrieval]
related: [agentic-retrieval, chunks-and-indexes, hybrid-search, agent-that-did-the-wrong-thing]
---
## What you see

A customer asks the café's assistant "Is the croissant nut-free?" and gets "Yes: our allergen sheet
says no nuts are used in our kitchen." It's wrong. Since December the croissants come from a
bakery that also uses almonds, and the current allergen sheet says they "may contain traces of nuts".

A wrong allergen answer can make someone ill, so this one matters more than most. The first
question is *where* it went wrong: did the search hand Claude the wrong passage, or did Claude
misread the right one? Look at the passages before you look at the prompt. Every search's results are
in the conversation as `tool_result` blocks, so print or log them.

All three causes below were reproduced on the café's documents with the code from lessons 10.3 and
10.4. The scores are from real runs.

## Why it happens

**1. An old document is still in the index.** Someone copied last quarter's sheet into the documents
folder "just in case", and it got indexed with the current one. Both have a *Croissant* section, and
the old one ranks first:

```text
0.855 allergens-2026-09.md | Croissant | Contains wheat (gluten), milk and egg. No nuts are used in our kitchen.
0.801 allergens.md | Croissant | Contains wheat (gluten), milk and egg. Since December 2026 our croissants come from a new bakery
that also uses almonds, so they may contain traces of nuts.
```

Whatever the reason the old text scores higher, retrieval has no idea which version is current. Claude answered faithfully from the passage it got first.

**2. A chunk boundary cuts the warning off.** With fixed-size chunks of 200 characters, the croissant
entry is cut mid-word:

```text
'Contains wheat (gluten), milk and egg. Baked in our kitchen.\n\n## Croissant\nContains wheat (gluten), milk and egg. Since December 2026 our croissants come from a new bakery\nthat also uses almonds, so t'
'hey may contain traces of nuts.\n'
```

The first piece has the word "Croissant" and ranks top for the question (0.72), but stops before the
warning. The second has the warning but no item name. Claude reads "contains wheat, milk and egg" and
sees nothing about nuts.

**3. Nothing in the documents answers.** Ask "Do you sell gluten-free bread?" and the search still
returns its three closest passages, because a search always returns *something*:

```text
0.614 Scone | Contains wheat (gluten), milk and egg. Baked in our kitchen.
0.615 Croissant | Contains wheat (gluten), milk and egg. Since December 2026 our croissa
0.597 Flat white | Contains milk. With oat milk instead: contains oats, may contain glute
```

None says anything about bread. A model that tries to be helpful can stretch these into an answer
("our pastries contain gluten, so no"), which sounds plausible and has no source.

## How to fix it

**Keep one current version of each document.** Move old versions out of the indexed folder (the
café's sit in `docs/archive/`, which `load_index` doesn't read), and rebuild the index whenever a
document changes. Put a date or version line in documents that change, as the allergen sheet does,
so a person can check which one an answer came from. With only the current sheet indexed, the top
result for the question is the right one (0.801, lesson 10.3).

**Split along the document's structure.** Section chunks keep "Croissant" and its whole entry
together, which is why the café's index uses them. If you must split by size, overlap helps but
doesn't guarantee a clean piece. With 100 characters of overlap, the top chunk for the same question
was:

```text
0.78 'milk and egg. Since December 2026 our croissants come from a new bakery\nthat also uses almonds, so they may contain traces of nuts.\n'
```

The warning is back, but the start of the entry ("Contains wheat (gluten)") is now cut off. Structure
beats size whenever the documents have it.

**Make "I don't know" the expected answer when nothing fits.** A similarity threshold looks like the
obvious fix: drop passages below some score. The real numbers show why it's weak on its own:

```text
0.619  Do you deliver?                  -> faq.md / Payment
0.614  Do you sell gluten-free bread?   -> allergens.md / Scone
0.559  Is there a dog bowl?             -> allergens.md / Tea
0.739  When do you close on Saturday?   -> faq.md / Opening hours
```

"Do you deliver?" has a real answer (in *Delivery and pick-up*, which came third), yet its best score
is barely above the bread question, which has none. Any cut-off between them throws away a good
answer or keeps a bad one. So the café relies on the rules from lesson 10.5 instead: answer only
from the passages, say which document, and when they don't answer, say "I don't know, please ask the
staff". A threshold can still help as an extra filter, set from your own test questions.

**Check retrieval and the answer separately.** Keep a short list of questions with known right
passages ("croissant nuts" → *allergens.md / Croissant*) and run it after every change to the
documents or the chunking. If the right passage isn't in the top three, fix retrieval; if it is and
the answer is still wrong, fix the prompt. Chapter 17 turns lists like this into automated evals.

**For allergens, always keep the person.** Even with all of this fixed, recipes change faster than
documents. The café's assistant quotes the sheet, names its date, and adds that the staff can confirm.
That fallback is the last layer, not a sign that retrieval failed.

## Recap

- Look at the retrieved passages first: most wrong answers start with the wrong passage, not a misread.
- Old versions in the index can outrank the current one; archive them and re-index after changes.
- Fixed-size chunks can cut an item from its warning; split by structure, or at least overlap.
- A search always returns something, and similarity alone can't tell "no answer" from "answer";
  the prompt must make "I don't know, please ask the staff" the normal reply.
- Test retrieval separately with questions whose right passage you know.

**You now know how to find and fix wrong answers from retrieval.** Next, chapter 11 connects the
café's agent to tools and data through the Model Context Protocol, starting with lesson 11.1.
