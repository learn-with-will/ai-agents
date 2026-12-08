---
slug: chunks-and-indexes
title: "Chunks and indexes"
topic: retrieval
kind: task
summary: "Split the café's documents into chunks (by section, by size, with overlap), store their embeddings in a NumPy index, and know when a vector database helps."
goal: "Split documents into chunks that keep their meaning, build a small vector index in NumPy and search it, and say when a vector database is worth it."
requires: [embeddings]
api: ["split_sections", "VectorIndex.search", "numpy.argsort"]
aliases: [chunking-strategies, vector-databases]
tags: [rag, chunking, vector-search, numpy]
related: [embeddings, hybrid-search, wrong-answers-from-retrieval, agentic-retrieval]
---
## Why you need it

> **Key idea:** you search **pieces** of documents, not whole documents.

Lesson 10.2 compared single sentences. Real documents are longer, and the answer to a question is
usually one paragraph of them. Embed the whole allergen sheet as one vector and it means "allergens
in general": a question about the croissant matches it no better than a question about the scone,
and the prompt then carries the whole sheet for one line of answer.

So documents are split into **chunks** before they're embedded, and the chunks' vectors are kept in
an **index** you can search. How you split decides what can be found, as this lesson and lesson 10.6
show with real runs.

> **Chunk:** a small piece of a document, embedded and retrieved on its own.

## Ways to split

> **Key idea:** a good chunk is about **one** thing and makes sense on its own.

Anthropic's post on contextual retrieval describes the usual practice: break the documents "into
smaller chunks of text, usually no more than a few hundred tokens". There are two common ways to do it:

| Split | How |
|---|---|
| By size | every N characters (or tokens) |
| By structure | by heading, paragraph or section |

Splitting **by size** works on any text, but it cuts wherever the count runs out: mid-sentence, or
between an item's name and its allergens. A common softening is **overlap**: each chunk repeats the
last part of the previous one, so a sentence cut at one edge appears whole in the next chunk.

Splitting **by structure** follows the document's own shape. The café's documents have one `##`
heading per topic, so one section is one chunk, and the heading ("Croissant") stays attached to its
text. That's the café's choice, and it works because the documents were written that way (lesson
10.1). For long sections you'd combine the two: split by section, then by size inside a section
that's too long.

## Splitters

`cafe/index.py` has both splitters. Each chunk keeps its file name and a title, so an answer can say
where it came from:

```python
# cafe/index.py (part 1 of 2)
from dataclasses import dataclass
from pathlib import Path
import numpy as np
from cafe.embed import embed

DOCS = Path(__file__).parent / "docs"


@dataclass
class Chunk:
    source: str  # file name
    title: str   # section heading
    text: str


def split_sections(path: Path) -> list[Chunk]:
    """One chunk per '## ' section, so a heading stays with its text."""
    parts = path.read_text(encoding="utf-8").split("\n## ")[1:]
    return [Chunk(path.name, p.split("\n", 1)[0].strip(), p.split("\n", 1)[1].strip())
            for p in parts]
```

`split("\n## ")` cuts the file at every line that starts with `## `; `[1:]` drops the part before
the first heading (the document's title). In each part, the first line is the heading and the rest is the text.

The size splitter, kept for comparison, ignores headings and cuts every `size` characters, stepping
back by `overlap` each time:

```python
# cafe/index.py (the size splitter)
def split_by_size(path: Path, size: int = 200, overlap: int = 0) -> list[Chunk]:
    """Fixed-size pieces of the raw text, ignoring headings."""
    text, step = path.read_text(encoding="utf-8"), size - overlap
    return [Chunk(path.name, f"chars {i}-{i + size}", text[i:i + size])
            for i in range(0, len(text), step)]
```

## Try it

> **Key idea:** a small index is just a **matrix** of vectors, one row per chunk.

For the café's 14 sections, the index can be a NumPy array: 14 rows of 384 numbers. Searching it is one
multiplication. Because the vectors have length 1 (lesson 10.2), the matrix times the question's
vector gives every chunk's cosine similarity at once:

```python
# cafe/index.py (part 2 of 2)
class VectorIndex:
    def __init__(self, chunks: list[Chunk]):
        self.chunks = chunks
        self.vectors = embed([f"{c.title}\n{c.text}" for c in chunks])

    def search(self, query: str, k: int = 3) -> list[tuple[float, Chunk]]:
        scores = self.vectors @ embed([query])[0]  # vectors have length 1
        best = np.argsort(-scores)[:k]
        return [(round(float(scores[i]), 3), self.chunks[i]) for i in best]


def load_index() -> VectorIndex:
    return VectorIndex([c for f in sorted(DOCS.glob("*.md")) for c in split_sections(f)])
```

Each chunk is embedded with its title in front, so "Croissant" is part of the croissant section's
meaning. `np.argsort(-scores)` lists the rows from highest score to lowest, and `[:k]` keeps the best
`k`. Search the café's documents:

```python
# try_index.py
from cafe.index import load_index

index = load_index()
print(len(index.chunks), "chunks;", index.vectors.shape, "numbers stored")
for score, chunk in index.search("Is the croissant nut-free?"):
    print(score, chunk.source, "/", chunk.title)
```

A real run:

```text
14 chunks; (14, 384) numbers stored
0.801 allergens.md / Croissant
0.584 allergens.md / Scone
0.554 allergens.md / Tea
```

The croissant section comes first, clearly ahead of the rest. That's the passage Claude needs.

## Vector databases

> **Key idea:** past a few thousand chunks, store vectors where they can be **searched** fast.

A NumPy array works while everything fits in memory and comparing against every row is quick. With
many documents, you want the vectors stored next to the text, kept up to date as documents change,
and searched without loading everything first. That's what a **vector database** does: a database
that stores vectors and finds the nearest ones to a query.

**pgvector** is one example: an extension for PostgreSQL, the database the café uses in other courses
of this series. Its README says it supports "exact and approximate nearest neighbor search". By
default it compares against every row, which "provides perfect recall": it never misses the true
best match. Adding an index such as **HNSW** (a layered graph of vectors) switches to approximate
search, which "trades some recall for speed": much faster on large tables, at the cost of
occasionally missing a close match.

For the café's 14 chunks, none of this is needed. Start with the simplest store that works, and
move when you measure that search has become slow.

## Common mistakes

- **One vector per whole document.** It mixes every topic in the document; split into chunks about one thing each.
- **Cutting by size across meaning.** A fixed-size cut can separate an item from its allergens. Split by
  structure where the documents have it, or at least use overlap.
- **Dropping where a chunk came from.** Keep the file and section with each chunk, so answers can cite it.
- **Reaching for a vector database too early.** For a few thousand chunks, an array in memory is
  simpler and searches every row exactly.

## Recap

- Documents are split into chunks, each small and about one thing, before embedding.
- Split by size (with overlap) or by structure; the café splits by section so headings stay with their text.
- A small index is a matrix of length-1 vectors; one multiplication scores every chunk.
- Vector databases such as pgvector store and search vectors at scale; approximate indexes like HNSW trade some recall for speed.
- Keep the source and title of every chunk.

**You now know how to split documents and search them by meaning.** Next, lesson 10.4 adds keyword
search for the words embeddings miss.
