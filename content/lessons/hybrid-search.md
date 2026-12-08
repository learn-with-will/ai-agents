---
slug: hybrid-search
title: "Hybrid search"
topic: retrieval
kind: task
summary: "Embeddings miss exact words like 'soy': add BM25 keyword search, merge both rankings with reciprocal rank fusion, and know where reranking fits."
goal: "Build BM25 keyword search in plain Python, merge it with vector search using reciprocal rank fusion, and show a café query each one gets wrong alone."
requires: [chunks-and-indexes]
api: ["BM25", "reciprocal rank fusion", "k = 60"]
tags: [rag, bm25, hybrid-search, reranking]
related: [embeddings, chunks-and-indexes, agentic-retrieval, wrong-answers-from-retrieval]
---
## Why you need it

> **Key idea:** meaning search can **miss** a word that matters exactly.

A customer types just "soy". The FAQ has one line about it: "We don't stock soy or almond milk."
Search by meaning, and the café's index ranks the *Scone* section first. A one-word query gives
the embedding model almost nothing to work with, and "soy" means little to it next to scones.

Anthropic's post on contextual retrieval describes the same weakness with a support example: for the
query "Error code TS-999", an embedding model "might find content about error codes in general, but
could miss the exact 'TS-999' match." Item codes, product names and rare words are where it shows.
The fix is old and simple: also search by the words themselves, and combine the two results.

> **Hybrid search:** running a keyword search and a meaning (vector) search on the same question,
> and merging their rankings.

## BM25

> **Key idea:** BM25 ranks chunks by **shared words**, weighted by how rare each word is.

**BM25** ("Best Matching 25") is the classic ranking formula of keyword search. The post sums it up:
it "uses lexical matching to find precise word or phrase matches", builds on TF-IDF, and refines it
"by considering document length and applying a saturation function to term frequency, which helps
prevent common words from dominating the results."

In plain words, a chunk scores higher when:

- it contains the question's words, especially **rare** ones: "soy" appears in one chunk, "the" in
  almost all, so "soy" counts for far more;
- it contains them more often, but with **diminishing returns**: the tenth "milk" adds little;
- it is **short**: a match in a two-line chunk means more than the same match in a long one.

Two settings tune this, `k1` (how quickly repeats stop counting) and `b` (how much length matters).
Robertson and Zaragoza's 2009 review of BM25 says experiments "suggest that in general values such as
0.5 < b < 0.8 and 1.2 < k1 < 2 are reasonably good in many circumstances". The café uses 0.75 and 1.5.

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

`idf` is the rarity weight: high for a word in few chunks, low for one in many (this common form
of it never goes below zero). Scoring a question applies the three rules above to every chunk:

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

`scores` returns one number per chunk, in the same order as the texts.

## Merging rankings

> **Key idea:** reciprocal rank fusion merges lists by **position**, not by score.

The two searches give scores on different scales: similarities around 0.4 to 0.8, BM25 scores from
0 up to several units. Adding them would let one side drown the other. **Reciprocal rank fusion**
(RRF), from Cormack, Clarke and Büttcher (2009), ignores the scores and uses only each chunk's place
in each list. A chunk's fused score is the sum, over the lists, of 1 / (k + its rank), "where k = 60
was fixed during a pilot investigation". A chunk near the top of either list rises; one near the top
of both rises most.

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

`cafe/search_docs.py` builds both searches over the same section chunks from lesson 10.3, and its
`hybrid_search` fuses them:

```python
# cafe/search_docs.py (hybrid_search)
def hybrid_search(query: str, k: int = 3) -> list[tuple[float, Chunk]]:
    similarity = VECTORS @ embed([query])[0]
    by_meaning = [int(i) for i in np.argsort(-similarity)]
    keyword = KEYWORDS.scores(query)
    by_words = sorted((i for i in range(len(CHUNKS)) if keyword[i] > 0),
                      key=lambda i: -keyword[i])
    best = rrf([by_meaning, by_words])[:k]
    return [(round(float(similarity[i]), 3), CHUNKS[i]) for i in best]
```

The keyword list keeps only chunks that share at least one word with the question. Each result
still carries its similarity score, which lesson 10.6 uses.

## Try it

Compare the three rankings for three short queries:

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

A real run:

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

For "soy" and "skimmed", meaning search puts *Scone* first and keyword search finds the one right
section; hybrid puts it first. For "receipt" it's the other way round: the FAQ says "Receipts", and
this simple keyword search treats that as a different word, so it finds nothing; meaning search
finds *Payment*, and hybrid keeps it. Each search covers the other's blind spot.

## Reranking

> **Key idea:** a **reranker** reads each candidate with the question and reorders them.

With large knowledge bases, a further step is common: take the top results of hybrid search and
pass each one, together with the question, through a **reranking model**, which scores how well that
passage answers that question. Anthropic's post took the top 150 chunks, reranked them, and kept the
top 20. It also notes the cost: reranking "inevitably adds a small amount of latency". Rerankers are
offered as services (the post used Cohere's; Claude's docs mention Voyage AI's). The café's 14 chunks
don't need one.

## Common mistakes

- **Adding raw scores from both searches.** Their scales differ; merge by rank, as RRF does.
- **Expecting keyword search to understand variants.** "receipt" doesn't match "Receipts" here.
  Real search engines reduce words to their stems; this short version doesn't.
- **Dropping meaning search for keywords.** Keywords miss synonyms and paraphrases; keep both.
- **Reranking everything.** A reranker adds a call per query; use it when measurement shows it helps.

## Recap

- Meaning search can miss exact words, such as names, codes and rare terms.
- BM25 scores chunks by shared words, weighted by rarity, repeats and chunk length.
- Reciprocal rank fusion merges rankings by position: the sum of 1 / (60 + rank).
- Hybrid search covers each method's blind spots, as "soy" and "receipt" show.
- A reranker can reorder the top candidates, at the cost of an extra step per query.

**You now know how to find both the right meaning and the right words.** Next, lesson 10.5 hands this
search to the agent as a tool.
