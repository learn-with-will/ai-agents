---
slug: hybrid-search
title: "Hybrid search"
topic: retrieval
kind: task
summary: "A search by meaning can miss exact words such as 'soy': add a keyword search, merge both rankings, and see which queries each gets wrong."
goal: "Build a BM25 keyword search in plain Python, merge it with vector search, and show a café question that each one gets wrong alone."
requires: [chunks-and-indexes]
youtube: CynFSIcS58E
youtubeLength: "2:39"
api: ["BM25", "rrf"]
tags: [rag, bm25, hybrid-search, reranking]
related: [embeddings, chunks-and-indexes, agentic-retrieval, wrong-answers-from-retrieval]
---
## Why you need it

A customer types a single word: "soy". The FAQ has a line about it: "We don't stock soy or almond milk." But the search from
lesson 10.3 puts the section about scones first. One word gives the embedding model very little to go on.

Anthropic's post on [contextual retrieval](https://www.anthropic.com/engineering/contextual-retrieval) describes the same
problem with error codes. A search by meaning finds text about errors in general and may miss the one page that contains the
exact code. Product names, codes and rare words are typical cases.

The remedy is to search for the words as well.

> **Hybrid search:** running a keyword search and a search by meaning for the same question, and merging the two rankings.

## Keyword search with BM25

> **BM25:** a widely used formula that ranks texts by the words they share with a question.

A chunk scores higher when:

- it contains rare words from the question. "Soy" is in one chunk and "the" is in most, so "soy" counts for much more;
- it contains them several times, although each repeat adds less than the one before;
- it is short, because a match in two lines says more than the same match in a long text.

Two numbers tune it: `k1` for repeats and `b` for length. The
[review of BM25](https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf) by two of its researchers names
values between 1.2 and 2 for `k1` and between 0.5 and 0.8 for `b` as reasonable in many cases:

```python
# cafe/bm25.py (part 1 of 3)
import math
import re
from collections import Counter


def words(text: str) -> list[str]:
    return re.findall(r"[a-z0-9]+", text.lower())


class BM25:
    def __init__(self, texts: list[str], k1: float = 1.5, b: float = 0.75):
        self.docs = [Counter(words(t)) for t in texts]
        self.lengths = [sum(d.values()) for d in self.docs]
        self.avg = sum(self.lengths) / len(self.docs)
        self.k1, self.b = k1, b
        n = len(self.docs)
        df = Counter(w for d in self.docs for w in d)  # docs containing each word
        self.idf = {w: math.log(1 + (n - m + 0.5) / (m + 0.5)) for w, m in df.items()}
```

`idf` is the weight for rarity. Scoring applies the three rules to every chunk:

```python
# cafe/bm25.py (part 2 of 3)
    def scores(self, query: str) -> list[float]:
        out = []
        for doc, length in zip(self.docs, self.lengths):
            norm = self.k1 * (1 - self.b + self.b * length / self.avg)
            out.append(sum(self.idf.get(w, 0) * doc[w] * (self.k1 + 1) / (doc[w] + norm)
                           for w in words(query)))
        return out
```

## Merging two rankings

The two searches use different scales. Similarities here lie between 0.3 and 0.9, while BM25 scores start at 0 and can reach
several points. Adding them would let one side decide everything.

> **Reciprocal rank fusion (RRF):** merging several rankings by position, giving each item 1 / (k + rank) points from every
> list.

[The paper that introduced it](https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf) set k to 60, and that is still the usual
choice. An item near the top of either list does well, and one near the top of both does best:

```python
# cafe/bm25.py (part 3 of 3)
def rrf(rankings: list[list[int]], k: int = 60) -> list[int]:
    """Reciprocal rank fusion: each list holds chunk numbers, best first."""
    score: dict[int, float] = {}
    for ranking in rankings:
        for rank, item in enumerate(ranking, start=1):
            score[item] = score.get(item, 0.0) + 1 / (k + rank)
    return sorted(score, key=lambda item: -score[item])
```

Then both searches run over the same chunks:

```python
# cafe/search_docs.py (part 1 of 2)
import numpy as np
from cafe.bm25 import BM25, rrf
from cafe.embed import embed
from cafe.index import DOCS, Chunk, split_sections
from cafe.tools import tool

CHUNKS = [c for f in sorted(DOCS.glob("*.md")) for c in split_sections(f)]
TEXTS = [f"{c.title}\n{c.text}" for c in CHUNKS]
VECTORS = embed(TEXTS)
KEYWORDS = BM25(TEXTS)


def hybrid_search(query: str, k: int = 3) -> list[tuple[float, Chunk]]:
    similarity = VECTORS @ embed([query])[0]
    by_meaning = [int(i) for i in np.argsort(-similarity)]
    keyword = KEYWORDS.scores(query)
    by_words = sorted((i for i in range(len(CHUNKS)) if keyword[i] > 0),
                      key=lambda i: -keyword[i])
    best = rrf([by_meaning, by_words])[:k]
    return [(round(float(similarity[i]), 3), CHUNKS[i]) for i in best]
```

The keyword list contains only chunks that share a word with the question.

## Try it

```python
# try_hybrid.py
import numpy as np
from cafe.embed import embed
from cafe.search_docs import CHUNKS, KEYWORDS, VECTORS, hybrid_search

for q in ["soy", "skimmed", "receipt"]:
    meaning = np.argsort(-(VECTORS @ embed([q])[0]))[:2]
    words = KEYWORDS.scores(q)
    print(q)
    print("  meaning:", [CHUNKS[int(i)].title for i in meaning])
    print("  words:  ", [CHUNKS[i].title for i in range(len(CHUNKS)) if words[i] > 0])
    print("  hybrid: ", [c.title for _, c in hybrid_search(q, k=2)])
```

```text
soy
  meaning: ['Scone', 'Tea']
  words:   ['Milk and oat milk']
  hybrid:  ['Milk and oat milk', 'Scone']
skimmed
  meaning: ['Scone', 'Tea']
  words:   ['Milk and oat milk']
  hybrid:  ['Milk and oat milk', 'Scone']
receipt
  meaning: ['Payment', 'Order ahead and pick-up']
  words:   []
  hybrid:  ['Payment', 'Order ahead and pick-up']
```

For "soy" and "skimmed", the keyword search finds the one right section, and the hybrid search puts it first. For "receipt"
it is the other way round. The FAQ says "Receipts", which this simple keyword search treats as a different word. The search
by meaning finds it anyway.

## Reranking

> **Reranker:** a model that reads a question together with each candidate passage and puts the candidates in a better order.

With a large collection, you can first take the best 100 or so results from the hybrid search and let a reranker sort them.
It is more precise, because it sees question and passage together. It also adds time to every search. The café's 14 chunks
don't need it.

## Common mistakes

- Adding the scores of both searches. Merge by rank.
- Expecting keyword search to know that "receipt" and "receipts" belong together. Real search engines handle word forms, and
  this short version doesn't.
- Replacing the search by meaning with keywords. Then "dairy-free" finds nothing.
- Adding a reranker before measuring that the order is the problem.

## Recap

- A search by meaning can miss exact words, and a keyword search misses other wordings.
- BM25 ranks chunks by shared words, weighted by rarity, repeats and length.
- Reciprocal rank fusion merges rankings by position.
- Hybrid search covers the weak spots of both.
- A reranker can improve the order of the best results, at the cost of time.

Next, lesson 10.5 gives this search to the agent.
