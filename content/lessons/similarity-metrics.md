---
slug: similarity-metrics
title: "Cosine Similarity and Distance Metrics"
topic: rag-and-vectors
kind: technique
summary: "Calculate geometric similarity between vectors using cosine similarity, dot product, and Euclidean distance."
tags: [embeddings, math, cosine-similarity, vectors]
related: [vector-embeddings, vector-databases, hybrid-search]
---
> **In one line:** Cosine similarity measures the angle between two vectors, evaluating semantic likeness independent of document length.

## The idea

Once text chunks and user queries are transformed into numerical vectors, a database must compute mathematical similarity to rank the closest matches.

Three primary distance metrics exist in vector search:
1. **Cosine Similarity:** Measures the cosine of the angle between two vectors. It ranges from -1.0 (opposite) to +1.0 (identical direction). Crucially, it normalizes for vector length, meaning a short sentence and a long paragraph discussing the same topic will score high similarity.
2. **Dot Product:** Multiplies corresponding vector coordinates and sums them. When vectors are unit-normalized ($|v| = 1$), dot product is mathematically identical to cosine similarity but runs significantly faster on modern SIMD hardware.
3. **Euclidean Distance ($L2$):** Measures the straight-line distance between two vector points. Smaller distances indicate closer similarity.

| Distance Metric | Formula Focus | Normalized Vector Behavior | Primary Production Use |
|---|---|---|---|
| **Cosine Similarity** | Angular orientation ($\cos 	heta$) | Range: 0.0 to 1.0 (for text) | Standard text search |
| **Dot Product (IP)** | Magnitude and direction | Identical to Cosine | High-performance search engines |
| **Euclidean ($L2$)** | Direct coordinate distance | Inversely related to Dot Product | Spatial clustering, image embeddings |

## See it

Computing cosine similarity between vectors with Python's NumPy:

```python
import numpy as np

def cosine_similarity(v1: list, v2: list) -> float:
    a = np.array(v1)
    b = np.array(v2)
    # Cosine formula: (a · b) / (||a|| * ||b||)
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

# Vectors for: "Deploying Docker containers", "Container deployment", "Pasta recipe"
v_query = [0.92, 0.15, -0.05]
v_match = [0.89, 0.18, -0.02]
v_diff  = [-0.10, 0.85, 0.42]

print("Match Similarity:", cosine_similarity(v_query, v_match)) # ~0.99 (High)
print("Unrelated Similarity:", cosine_similarity(v_query, v_diff))  # ~0.08 (Low)
```

## Go deeper

Modern vector databases (such as pgvector, Pinecone, or Qdrant) allow you to specify the index distance metric upon table creation (e.g. `vector_cosine_ops` or `vector_ip_ops`). If your embedding model outputs unit-normalized vectors (which Voyage AI and OpenAI do by default), always select **Inner Product / Dot Product** to achieve maximum query throughput.

> **Tip:** Establish a similarity threshold (e.g. cosine score > 0.72) in your agent. If the top match falls below the threshold, treat it as a retrieval miss rather than injecting irrelevant noise.

## Watch out

- Using Euclidean distance on non-normalized vectors where document length differences distort semantic proximity.
- Comparing cosine similarity scores between different embedding models; thresholds do not translate across models.

## Remember

- Cosine similarity evaluates the angle between vectors, normalizing for text length differences.
- Dot product on unit-normalized vectors equals cosine similarity and computes faster.
- Filter out matches below an established similarity score threshold to avoid polluting agent context.
