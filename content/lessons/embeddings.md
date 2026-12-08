---
slug: embeddings
title: "Embeddings"
topic: retrieval
kind: task
summary: "Turn text into embeddings with a free local model, compare them with cosine similarity, and see real scores for the café's FAQ."
goal: "Embed the café's sentences with a local model, compare them with cosine similarity, and explain why queries and documents need the same model."
requires: [retrieval-augmented-generation]
api: ["fastembed.TextEmbedding", "cosine similarity"]
aliases: [vector-embeddings, similarity-metrics]
tags: [rag, embeddings, similarity, python]
related: [retrieval-augmented-generation, chunks-and-indexes, hybrid-search]
---
## Why you need it

> **Key idea:** to search by **meaning**, text has to become numbers a computer can compare.

A customer asks "Can I get my coffee with oat milk?" The FAQ says "Every coffee can be made with
whole milk, skimmed milk or oat milk." The two sentences share only a couple of words, yet they're
clearly about the same thing. Searching for exact words would half-work here and fail completely
for "dairy-free".

Retrieval needs a way to measure how close two texts are in meaning. That's what embeddings give
you, and this lesson computes real ones for the café, on your own computer, for free.

> **Embedding:** a list of numbers that a model produces for a piece of text, arranged so that texts
> with similar meanings get similar lists.

## Numbers for meaning

> **Key idea:** an embedding places text as a **point**, and similar meanings land close together.

An **embedding model** is a model trained for one job: reading a text and returning a fixed-length
list of numbers, called a **vector**. The model used here returns 384 numbers for any text, whether
it's three words or a paragraph. No single number means "milk" or "coffee"; the meaning is in the
whole pattern.

The useful property is the one in the definition: two texts about the same thing get vectors that
point in nearly the same direction. So "close in meaning" becomes "close in numbers", which a
computer can measure exactly.

## Cosine similarity

> **Key idea:** cosine similarity measures how closely two vectors **point** the same way.

**Cosine similarity** compares the directions of two vectors. It's 1 when they point the same way,
and gets smaller as they point apart. You compute it by multiplying the vectors number by number,
adding up the products (the **dot product**), and dividing by the two vectors' lengths.

Many embedding models, including the one here, return vectors of length 1. Then the division does
nothing, and the dot product alone *is* the cosine similarity. Claude's documentation says the same
of the vectors from Voyage AI: they "are normalized to length 1", so dot product and cosine
similarity give the same result. Lesson 10.3 relies on this to compare a question with every chunk
in one step.

## Where embeddings come from

> **Key idea:** Claude doesn't make embeddings; you use a **separate** embedding model.

Claude's documentation is explicit: "Anthropic does not offer its own embedding model." It names
Voyage AI as one provider and walks through its models, while advising you to "assess a variety of
embeddings vendors". A hosted service like that needs an account and is billed by use.

This course uses a free model that runs on your computer instead: **BAAI/bge-small-en-v1.5**,
through the **fastembed** library (version 0.9.1 as of December 2026). fastembed's own model list
gives its licence as MIT, its download as 0.067 GB, and its vectors as 384 numbers long. It's small
and English-only, which suits the café.

```bash
pip install fastembed
```

The first run downloads the model; after that it works offline.

## Try it

`cafe/embed.py` wraps the model in two functions:

```python
# cafe/embed.py
import numpy as np
from fastembed import TextEmbedding

MODEL = TextEmbedding("BAAI/bge-small-en-v1.5")  # downloaded on first use


def embed(texts: list[str]) -> np.ndarray:
    """One row of 384 numbers per text."""
    return np.array(list(MODEL.embed(texts)))


def cosine(a: np.ndarray, b: np.ndarray) -> float:
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))
```

`embed` takes a list of texts and returns one row per text. `@` is NumPy's dot product, and
`np.linalg.norm` is a vector's length. Now compare a customer's question with four sentences from the FAQ:

```python
# try_embeddings.py
from cafe.embed import embed, cosine

question = "Can I get my coffee with oat milk?"
sentences = [
    "Every coffee can be made with whole milk, skimmed milk or oat milk.",
    "Oat milk costs nothing extra.",
    "We take cards and phone payments at the counter.",
    "We are closed on Sundays and public holidays.",
]
q, *rest = embed([question] + sentences)
print(len(q), "numbers per text; first three:", [round(float(x), 3) for x in q[:3]])
for s, v in zip(sentences, rest):
    print(f"{cosine(q, v):.3f}  {s}")
print("length of a vector:", round(float((q @ q) ** 0.5), 3))
```

Its output, from a real run:

```text
384 numbers per text; first three: [0.021, -0.032, 0.004]
0.760  Every coffee can be made with whole milk, skimmed milk or oat milk.
0.703  Oat milk costs nothing extra.
0.445  We take cards and phone payments at the counter.
0.380  We are closed on Sundays and public holidays.
length of a vector: 1.0
```

The two oat-milk sentences come first, the payment and opening-hours sentences last: the order you'd
choose yourself. Notice the scores, though. Unrelated sentences still score 0.4, not 0. The numbers
only make sense *compared with each other* for the same model; 0.7 means nothing on its own.

Then try your own: put "dairy-free" in the question, or "Do you open on Sundays?".

## One model for everything

> **Key idea:** a question and the documents must be embedded by the **same** model.

Every embedding model arranges meanings in its own way. A vector from one model compared with a
vector from another gives a number, but a meaningless one. So the model that embedded the café's
documents must also embed every question, and changing models means embedding all the documents again.

Some models also distinguish the two sides. Voyage AI's take an `input_type` of `"query"` or
`"document"`. fastembed's description of bge-small-en-v1.5 says query and document prefixes are "not
so necessary", so the café's code uses the same `embed` for both.

## Common mistakes

- **Mixing models.** Vectors from two different models can't be compared; re-embed everything when
  you switch.
- **Reading a score as a percentage.** 0.7 isn't "70% relevant". Scores only rank texts against each
  other, for one model.
- **Expecting exact words to win.** An embedding captures meaning, so an item code or a rare word may
  rank lower than you'd think; lesson 10.4 adds keyword search for that.
- **Embedding on every question.** Embed the documents once and store the vectors; only the question
  needs embedding each time.

## Recap

- An embedding is a list of numbers that places a text so similar meanings sit close together.
- Cosine similarity compares the direction of two vectors; with length-1 vectors it equals the dot product.
- Anthropic doesn't offer an embedding model; the course uses the free local bge-small-en-v1.5 via fastembed.
- Similarity scores rank texts against each other; they aren't percentages.
- Queries and documents must be embedded with the same model.

**You now know how to turn the café's text into comparable numbers.** Next, lesson 10.3 splits the
documents into chunks and builds a searchable index.
