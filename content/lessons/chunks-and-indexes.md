---
slug: chunks-and-indexes
title: "Chunks and indexes"
topic: retrieval
kind: task
summary: "Split the café's documents into chunks, store their embeddings in a small index, search it, and know when a vector database helps."
goal: "Split documents into chunks that keep their meaning, build and search a small vector index, and say when a vector database is worth it."
requires: [embeddings]
youtube: Pppwy_hMLRw
youtubeLength: "2:36"
api: ["split_sections", "VectorIndex"]
aliases: [chunking-strategies, vector-databases]
tags: [rag, chunking, vector-search, numpy]
related: [embeddings, hybrid-search, wrong-answers-from-retrieval, agentic-retrieval]
---
## Why you need it

The answer to a question is usually one paragraph of a document. If you embed the whole allergen sheet as one vector, it
means something like "allergens in general". A question about the croissant matches it no better than one about the scone,
and the prompt then carries the whole sheet for one line of answer.

So you search in smaller pieces.

> **Chunk:** a small piece of a document that is embedded and found on its own.

## How to split

There are two basic ways:

| Split | How |
|---|---|
| By structure | at headings, paragraphs or sections |
| By size | every so many characters or tokens |

Splitting by structure follows the document. The café's files have one heading per topic, so each section becomes a chunk,
and "Croissant" stays with its text. This works because the files were written that way.

Splitting by size works with any text, but it cuts wherever the count runs out, even in the middle of a sentence. To soften
that, chunks often overlap: each one repeats the end of the one before. For long sections, you can combine the two and split
by size inside a section.

There is no size that is right for every document. A good chunk is about one thing and makes sense on its own. Lesson 10.6
shows what happens when it doesn't.

## Both splitters

Each chunk keeps its file name and heading, so an answer can say where it came from:

```python
# cafe/index.py (part 1 of 3)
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

`split("\n## ")` cuts the file at every heading, and `[1:]` drops the part before the first one. The second splitter is
there for comparison:

```python
# cafe/index.py (part 2 of 3)
def split_by_size(path: Path, size: int = 200, overlap: int = 0) -> list[Chunk]:
    """Fixed-size pieces of the raw text, ignoring headings."""
    text, step = path.read_text(encoding="utf-8"), size - overlap
    return [Chunk(path.name, f"chars {i}-{i + size}", text[i:i + size])
            for i in range(0, len(text), step)]
```

## A small index

> **Vector index:** the stored embeddings of all chunks, arranged so that you can find the ones closest to a question.

The café has 14 sections, so the index can be a table in memory with 14 rows of 384 numbers:

```python
# cafe/index.py (part 3 of 3)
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

The vectors have length 1, so one multiplication gives the similarity of every chunk to the question. `argsort` then sorts
the rows, best first. Each chunk is embedded together with its heading, because the text below "Croissant" doesn't always
repeat the word.

## Try it

```python
# try_index.py
from cafe.index import load_index

index = load_index()
print(len(index.chunks), "chunks;", index.vectors.shape, "numbers stored")
for score, chunk in index.search("Is the croissant nut-free?"):
    print(score, chunk.source, "/", chunk.title)
```

```text
14 chunks; (14, 384) numbers stored
0.801 allergens.md / Croissant
0.584 allergens.md / Scone
0.554 allergens.md / Tea
```

The right section comes first, well ahead of the others. Try a question about opening hours, and one that the documents
don't answer. The search returns three chunks for that one too.

## Vector databases

Comparing a question with every row is fast for thousands of chunks. With millions, or when documents change all the time,
you want a database.

> **Vector database:** a database that stores embeddings and quickly finds the nearest ones.

One example is [pgvector](https://github.com/pgvector/pgvector), an extension for PostgreSQL. By default it compares with
every row, which always finds the closest match. You can add an index that is much faster on large tables and may miss a
match now and then. Its documentation calls this trading some recall for speed. The hosted providers also offer
[file search](https://developers.openai.com/api/docs/guides/tools-file-search), which splits, stores and searches your
documents for you (lesson 4.4).

Start with the simplest store that works. Move when you have measured that the search is too slow.

## Common mistakes

- One vector for a whole document.
- Cutting an item apart from its heading or its warning.
- Forgetting where a chunk came from. Keep the file and the heading.
- Setting up a vector database for a few hundred chunks.
- Changing a document without updating the index.

## Recap

- Documents are split into chunks before they are embedded.
- Split by structure if the document has one. Otherwise split by size, with some overlap.
- A small index is a table of vectors, and one multiplication compares a question with all of them.
- A vector database helps with large or changing collections.
- Keep the source of every chunk.

Next, lesson 10.4 finds words that a search by meaning misses.
