---
slug: hybrid-search
title: "Hybrid Search: Combining Lexical BM25 and Vectors"
topic: rag-and-vectors
kind: technique
summary: "Combine dense semantic vector search with sparse BM25 keyword matching using Reciprocal Rank Fusion for optimal retrieval recall."
tags: [rag, hybrid-search, bm25, rrf]
related: [vector-embeddings, vector-databases, rag-fundamentals]
---
> **In one line:** Hybrid search combines the conceptual strengths of dense vector search with the exact-keyword precision of BM25.

## The idea

Pure vector search has a well-known blind spot: **exact keyword queries**. If a developer searches for an exact error code like `ERR_SOCKET_TIMEOUT_4091` or an exact SKU like `SKU-8192-X`, vector embeddings blur those distinct character strings into general semantic concepts like "network error" or "product code," frequently missing the exact document.

Conversely, traditional lexical search (**BM25**) matches exact alphanumeric strings flawlessly but cannot comprehend synonyms or conceptual intent.

**Hybrid Search** runs both search algorithms concurrently and fuses their rankings using **Reciprocal Rank Fusion (RRF)**:
- Dense Vector Search finds conceptually related excerpts.
- Sparse BM25 Search finds exact token, acronym, and identifier matches.
- RRF combines the ranked lists into a single unified result set.

| Query Type | Best Performer | Why? |
|---|---|---|
| "How do I secure an API?" | Dense Vector Search | Understands conceptual security principles |
| "Exception in thread 'main' 0xC0000005" | Sparse BM25 Search | Matches exact hex error memory addresses |
| "Configuring timeout in Redis 8" | Hybrid Search | Matches exact keyword "Redis 8" + conceptual "timeout" |

## See it

Implementing Reciprocal Rank Fusion (RRF) in Python:

```python
def reciprocal_rank_fusion(vector_results: list, bm25_results: list, k: int = 60) -> list:
    scores = {}
    
    # RRF Formula: Score(d) = sum(1 / (k + rank_i))
    for rank, doc_id in enumerate(vector_results):
        scores[doc_id] = scores.get(doc_id, 0.0) + (1.0 / (k + rank + 1))
        
    for rank, doc_id in enumerate(bm25_results):
        scores[doc_id] = scores.get(doc_id, 0.0) + (1.0 / (k + rank + 1))
        
    # Sort merged documents by fused RRF score
    sorted_docs = sorted(scores.items(), key=lambda item: item[1], reverse=True)
    return [doc_id for doc_id, score in sorted_docs]

# Merge rankings from two independent searchers
v_ranks = ["doc_A", "doc_B", "doc_C"]
b_ranks = ["doc_B", "doc_D", "doc_A"]
print("Fused Rankings:", reciprocal_rank_fusion(v_ranks, b_ranks)) # doc_B ranks first!
```

## Go deeper

Notice the constant $k = 60$ in the RRF formula. This standard parameter prevents high outlier scores from dominating the fused ranking, ensuring that documents appearing near the top of *both* lists are prioritized fairly over documents that appeared only on one list.

> **Tip:** Many modern databases (including Elasticsearch, Qdrant, and PostgreSQL via `pg_trgm` + `pgvector`) provide native hybrid search capabilities out of the box.

## Watch out

- Attempting to add raw cosine distance (0.0 to 1.0) directly to BM25 scores (unbounded floats); use rank-based fusion (RRF) instead of score addition.
- Omitting keyword search in domains dominated by technical jargon, error codes, and product part numbers.

## Remember

- Hybrid search merges dense semantic vectors with sparse BM25 keyword matching.
- Dense vectors capture conceptual meaning; BM25 captures exact identifiers and error codes.
- Reciprocal Rank Fusion (RRF) provides a robust, scale-invariant algorithm for fusing ranked search lists.
