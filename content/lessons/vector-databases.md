---
slug: vector-databases
title: "Vector Databases and Indexing Algorithms"
topic: rag-and-vectors
kind: tool
summary: "Explore vector databases and Approximate Nearest Neighbor (ANN) indexing algorithms like HNSW and IVF for sub-second retrieval."
tags: [vector-db, hnsw, indexing, databases]
related: [vector-embeddings, similarity-metrics, hybrid-search]
---
> **In one line:** Vector databases use Approximate Nearest Neighbor algorithms like HNSW to search millions of high-dimensional vectors in milliseconds.

## The idea

A naive vector search compares the query vector against every single vector stored in the database—an exact $O(N)$ brute-force calculation known as k-Nearest Neighbors (kNN). While viable for 500 documents, brute-force search becomes unacceptably slow when scaling to 1,000,000 chunks.

**Vector databases** solve this using **Approximate Nearest Neighbor (ANN)** indexing algorithms. Instead of checking every vector, ANN structures vectors into navigable graph or cluster topologies, trading 1% recall accuracy for a 1,000x speedup.

The dominant indexing architectures are:
1. **HNSW (Hierarchical Navigable Small World):** Builds a multi-layered geometric graph. Search navigates upper sparse layers for rapid coarse routing before descending into dense lower layers. Gold standard for query speed and recall.
2. **IVF (Inverted File Index):** Clusters vectors into Voronoi cells using k-means. At query time, only vectors inside the nearest cluster centroids are evaluated.

| Database Class | Representative Engines | Best Used When... |
|---|---|---|
| **Relational Extension** | PostgreSQL with `pgvector` | You already run Postgres and want unified transactions |
| **Dedicated Vector DB** | Qdrant, Pinecone, Weaviate | You need extreme scale (> 10M vectors) and low latency |
| **Embedded In-Memory** | Chroma, FAISS, SQLite-vec | Local prototyping, desktop apps, edge devices |

## See it

Querying a PostgreSQL vector store using `pgvector` in Python:

```python
import psycopg

# Connect to Postgres database with pgvector extension
conn = psycopg.connect("postgresql://user:pass@localhost:5432/rag_db")

def search_pgvector(conn, query_embedding: list, top_k=3):
    with conn.cursor() as cur:
        # The '<=>' operator computes cosine distance using an HNSW index
        cur.execute('''
            SELECT id, content, 1 - (embedding <=> %s::vector) AS similarity
            FROM documentation_chunks
            ORDER BY embedding <=> %s::vector
            LIMIT %s;
        ''', (query_embedding, query_embedding, top_k))
        return cur.fetchall()
```

## Go deeper

For 90% of engineering teams, adding the open-source **`pgvector`** extension to existing PostgreSQL clusters is the recommended architecture. It allows joining vector similarity search directly with standard SQL relational tables, transaction boundaries, and row-level security policies in a single query.

> **Tip:** Always create an HNSW index on your vector column (`CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops)`). Without an index, Postgres defaults to a slow sequential table scan.

## Watch out

- Storing vectors in memory without persistence, causing total index loss on application server restarts.
- Setting HNSW `m` and `ef_construction` parameters too high, leading to excessive RAM consumption during builds.

## Remember

- Vector databases use ANN algorithms like HNSW to achieve sub-second search over millions of vectors.
- `pgvector` allows combining semantic vector search with traditional relational SQL queries.
- Build indexes (HNSW or IVF) on vector columns to avoid expensive sequential scans in production.
