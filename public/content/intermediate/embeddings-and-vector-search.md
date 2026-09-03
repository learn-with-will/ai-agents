---
id: lesson-11
slug: embeddings-and-vector-search
title: "Embeddings and Vector Search"
level: intermediate
order: 11
duration: 20
tags:
  - embeddings
  - vector-search
  - cosine-similarity
  - vector-database
  - voyage
summary: "The retrieval engine under RAG — how embeddings turn text into vectors whose closeness reflects meaning, how cosine similarity and nearest-neighbor search find related passages, what a vector database does, and the practical facts that Anthropic offers no first-party embedding model and recommends providers like Voyage AI."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain what a text **embedding** is and what it captures.
- Measure semantic similarity with **cosine similarity** and run a nearest-neighbor search.
- Say what a **vector database** does and when you need one.
- Get embeddings in practice, knowing Anthropic offers **no first-party** embedding model.

# Why It Matters

Lesson 10 used retrieval as a black box. This lesson opens it. **Embeddings** are the technology that
lets a computer tell that "car" and "automobile" mean nearly the same thing — the foundation of
semantic search, RAG retrieval, deduplication, recommendations, and clustering. Understanding them
turns "the retriever missed" from a mystery into something you can debug and improve.

# Concept Explanation

### Embeddings: meaning as vectors

An **embedding** is a list of numbers (a **vector**, often ~1024 dimensions) that represents a piece of
text's *meaning*. An embedding **model** produces them so that texts with similar meaning land at nearby
points in the vector space — even if they share no words. "How do I reset my password?" and "steps for
account recovery" end up close together; "how do I bake bread?" ends up far away.

### Measuring similarity

To compare two vectors you measure the **angle** between them with **cosine similarity** (1.0 = same
direction/meaning, 0 = unrelated). Many providers return **normalized** vectors (length 1), which makes
cosine similarity equal to the faster **dot product** — handy for large-scale search.

### Vector search

**Vector search** (nearest-neighbor search) embeds your query and finds the stored vectors closest to
it. For a few thousand items you can compute similarity against all of them (exact k-NN); for millions,
**approximate nearest neighbor (ANN)** indexes trade a tiny bit of accuracy for big speed. A **vector
database** (or a vector index in a regular database) stores the vectors and runs this search for you.

### Getting embeddings in practice

Here's a fact people get wrong: **Anthropic does not offer its own embedding model.** Its docs
recommend third-party providers — **Voyage AI** prominently (as of writing) — and you can also use
others (e.g. OpenAI's `text-embedding-3`). A minimal semantic search with Voyage:

```python
import voyageai
import numpy as np

vo = voyageai.Client()   # reads VOYAGE_API_KEY

documents = ["Reset your password from Settings > Security.",
             "Our return policy lasts 30 days.",
             "Office hours are 9am to 5pm."]
doc_vecs = vo.embed(documents, model="voyage-4", input_type="document").embeddings

query = "How do I recover my account login?"
q_vec = vo.embed([query], model="voyage-4", input_type="query").embeddings[0]

# Voyage vectors are normalized, so dot product = cosine similarity.
scores = np.dot(doc_vecs, q_vec)
best = int(np.argmax(scores))
print(documents[best])   # → the password-reset document
```

Two practical rules: use the **same embedding model** for documents and queries (their vectors must
live in the same space), and many providers ask you to tag the text as a `query` vs. a `document` for
best retrieval.

# Key Terminology

- **Embedding** — a numeric vector representing a text's meaning.
- **Vector space** — the multi-dimensional space embeddings live in; distance ≈ dissimilarity.
- **Cosine similarity** — similarity as the angle between vectors (1 = identical direction).
- **Nearest-neighbor / vector search** — finding stored vectors closest to a query vector.
- **ANN (approximate nearest neighbor)** — fast, slightly approximate search for large corpora.
- **Vector database** — storage plus search over embeddings.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Search type | Keyword (exact words) | Semantic (embeddings) | Semantic finds meaning/synonyms; keyword nails exact terms/IDs. Hybrid often wins. |
| Search algorithm | Exact k-NN | ANN index | Exact for thousands of items; ANN for millions where speed matters. |
| Embedding model | General-purpose | Domain-specific | Domain models (code, legal, finance) can improve in-domain retrieval; test on your data. |

# Worked Example

A help-desk search has three articles. A user types "I can't log in." Keyword search fails — the
article says "authentication," not "log in." Semantic search succeeds:

```text
Embed the 3 articles once (documents).
Embed the query "I can't log in".
Cosine similarity → "Troubleshooting authentication errors" scores highest.
Return that article.
```

The match happens because "log in" and "authentication" are *near each other in vector space*, despite
zero shared words. That's the superpower embeddings add over keyword search — and exactly what powers a
RAG retriever.

# Real World Analogy

Embeddings are like **placing every sentence on a giant map of meaning**. Sentences about the same idea
end up in the same neighborhood; unrelated ones are cities apart. To answer a question, you drop a pin
where the question lands and grab whatever's nearby. Cosine similarity is the ruler that measures how
close two pins are. A **vector database** is the map's index that, given a pin, instantly finds the
nearest landmarks without walking the whole map.

# Examples

## Example 1 — Basic: synonyms match

Searching a FAQ for "shipping cost" retrieves the "delivery fees" entry even with no shared words,
because the two phrases embed to nearby vectors.

**Why this works:** embeddings capture meaning, so semantically equivalent phrasings are close in the
vector space.

## Example 2 — Real-world: the RAG retriever

A docs assistant embeds every chunk once at index time, then embeds each incoming question and returns
the top-k nearest chunks to ground the answer. This *is* the retrieval step of RAG from Lesson 10.

**Why this works:** vector search over chunk embeddings is the standard, scalable way to find relevant
passages for grounding.

## Example 3 — Pitfall: mismatched embedding spaces

A developer embeds documents with one model and queries with a different model (or forgets to
re-embed after switching models). The vectors live in different spaces, similarity scores become
meaningless, and retrieval returns junk.

**Why this bites:** similarity is only defined *within one model's space*. Query and documents must use
the same embedding model.

# Common Mistakes

- **Expecting an Anthropic embeddings endpoint.** There isn't one; use a provider like Voyage AI (as of
  writing).
- **Mixing embedding models.** Query and documents must use the same model, or scores are meaningless.
- **Treating similarity as truth.** "Similar" ≠ "correct" or "relevant"; a close match can still be the
  wrong answer.
- **Ignoring keyword search.** Exact IDs, codes, and names are better matched by keywords; combine both.

# Best Practices

- Use the **same embedding model** for indexing and querying; re-index if you change it.
- Tag inputs as **query vs. document** when the provider supports it, and pick dimensions deliberately.
- Consider **hybrid search** (semantic + keyword) for the best of both.
- Verify the current recommended provider/models in the docs **as of writing** and test on your data.

# Summary

- **Embeddings** turn text into vectors where nearby ⇒ similar meaning.
- **Cosine similarity** (or dot product on normalized vectors) measures closeness; **vector search**
  finds the nearest.
- A **vector database** stores embeddings and runs fast (often approximate) search at scale.
- **Anthropic offers no first-party embedding model** — use a provider like Voyage AI, with the same
  model for queries and documents.

# Flash Cards

Q: What is a text embedding?
A: A numeric vector that represents a text's meaning, produced so that texts with similar meaning have vectors that are close together in the vector space.

Q: How do you measure how similar two embeddings are?
A: With cosine similarity (the angle between the vectors); when vectors are normalized to length 1, the dot product gives the same result and is faster.

Q: Does Anthropic provide its own embedding model?
A: No — its docs recommend third-party providers such as Voyage AI (as of writing); you can also use others like OpenAI's text-embedding models.

Q: Why must queries and documents use the same embedding model?
A: Similarity is only meaningful within a single model's vector space; mixing models puts the vectors in different spaces and makes the scores meaningless.

Q: What is a vector database for?
A: Storing embeddings and running fast nearest-neighbor search over them, often with approximate (ANN) indexes so it scales to millions of items.

Q: Why can semantic search beat keyword search?
A: It matches on meaning, so "I can't log in" can retrieve an article about "authentication" even though the two share no words.

# Exercises

### Easy
Write down five short phrases and, by intuition, group the ones you'd expect to embed near each other.
Explain what meaning connects each group.

### Medium
Using any embedding provider, embed a handful of documents and a query, compute cosine similarity, and
print the best match. Confirm a synonym query still finds the right document.

### Challenging
Build a tiny semantic search over ~20 text snippets. Then break it on purpose by embedding the query
with a different model than the documents, and observe the degraded results. Write two sentences
explaining why, and add a hybrid keyword fallback for exact-ID lookups.

# Further Reading

- Anthropic — *Embeddings* (uses Voyage AI): <https://docs.claude.com/en/docs/build-with-claude/embeddings>
- Voyage AI — *Documentation*: <https://docs.voyageai.com/>
- Anthropic Cookbook — *RAG with embeddings*: <https://github.com/anthropics/anthropic-cookbook>
- OpenAI — *Embeddings* (for contrast): <https://platform.openai.com/docs/guides/embeddings>
