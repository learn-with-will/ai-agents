---
slug: embeddings
title: "Embeddings"
topic: retrieval
kind: task
summary: "Turn text into numbers with a free local model, compare meanings with cosine similarity, and read the scores correctly."
goal: "Embed the café's sentences with a local model, compare them with cosine similarity, and explain why both sides need the same model."
requires: [retrieval-augmented-generation]
youtube: fWFI1UjoWJA
youtubeLength: "2:39"
api: ["TextEmbedding", "cosine"]
aliases: [vector-embeddings, similarity-metrics]
tags: [rag, embeddings, similarity, python]
related: [retrieval-augmented-generation, chunks-and-indexes, hybrid-search]
---
## Why you need it

A customer asks "Can I get my coffee with oat milk?" The FAQ says "Every coffee can be made with whole milk, skimmed milk
or oat milk." The two sentences share only a few words, but they are about the same thing. If the customer had written
"dairy-free", a search for that word would find nothing.

To search by meaning, you need a way to compare meanings.

> **Embedding:** a list of numbers that a model produces for a piece of text, so that texts with similar meanings get
> similar lists.

## How it works

An embedding model does one job: it reads a text and returns a list of numbers of a fixed length, called a vector. The
model in this lesson returns 384 numbers, whether the text is three words or a paragraph. No single number stands for
"milk". The meaning is spread over all of them.

> **Cosine similarity:** a number that says how closely two vectors point in the same direction. It is 1 when they point
> the same way, and lower when they don't.

To calculate it, multiply the two lists number by number, add up the results (the dot product), and divide by the lengths
of the two vectors. Many models return vectors of length 1. Then you can skip the division.

## Where embeddings come from

An embedding model is separate from the model that writes answers, and you can combine any two:

| Source | Example |
|---|---|
| [Google](https://ai.google.dev/gemini-api/docs/embeddings) | `gemini-embedding-2` |
| [Ollama](https://docs.ollama.com/capabilities/embeddings) | `embeddinggemma`, on your computer |
| [OpenAI](https://developers.openai.com/api/docs/guides/embeddings) | `text-embedding-3-small` |
| [Voyage AI](https://platform.claude.com/docs/en/build-with-claude/embeddings) | `voyage-4`; Anthropic has no model of its own and describes this one |

This course uses [BAAI/bge-small-en-v1.5](https://huggingface.co/BAAI/bge-small-en-v1.5), a small open model for English.
It runs on your computer through the `fastembed` package, so it costs nothing and works with whichever model you picked in
chapter 2:

```bash
pip install fastembed
```

The first run downloads the model, about 70 MB. After that it works without a connection.

## Try it

Two functions are enough:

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

`embed` returns one row of numbers per text. `@` is NumPy's sign for the dot product. Now compare a question with four
sentences from the FAQ:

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

```text
384 numbers per text; first three: [0.021, -0.032, 0.004]
0.760  Every coffee can be made with whole milk, skimmed milk or oat milk.
0.703  Oat milk costs nothing extra.
0.445  We take cards and phone payments at the counter.
0.380  We are closed on Sundays and public holidays.
length of a vector: 1.0
```

The two sentences about oat milk come first, as you would expect. Look at the other scores, though. Payment has nothing to
do with oat milk and still gets 0.445. A score means something only next to other scores from the same model. Don't read
0.7 as "70 percent relevant".

Now change the question to "Is there anything dairy-free?" and see which sentence wins.

## One model for both sides

Every embedding model arranges meanings in its own way. If you embed the documents with one model and the question with
another, you still get a number, but it means nothing. So use the same model for both. If you change the model, embed all
the documents again.

Some models want to know whether a text is a question or a document. Read the model's page before you use it. The one here
works without that.

## Common mistakes

- Comparing vectors from different models.
- Reading a score as a percentage, or using the same cut-off for two models.
- Expecting exact words to win. A product code or a rare word may rank low, and lesson 10.4 deals with that.
- Embedding the documents again for every question. Do it once and store the result.

## Recap

- An embedding is a list of numbers in which similar meanings are close together.
- Cosine similarity compares two of them. Use it to rank texts, not as a percentage.
- Embedding models are separate from the model that writes answers. The one in this course is free and runs locally.
- Use the same model for the questions and the documents.

Next, lesson 10.3 splits the documents and searches them.
