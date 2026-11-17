---
slug: retrieval-failures
title: "Diagnosing and Handling Retrieval Failures"
topic: rag-and-vectors
kind: pitfall
summary: "Identify common RAG failure modes—retrieval misses, conflicting chunks, and out-of-context excerpts—and implement defensive mitigations."
tags: [rag, failures, debugging, pitfalls]
related: [rag-fundamentals, chunking-strategies, rag-as-an-agent-tool]
---
> **In one line:** Mitigate RAG failures by detecting empty result sets, resolving conflicting information, and providing explicit fallback rules.

## The idea

Even sophisticated RAG systems experience operational failures. When retrieval breaks down, autonomous agents are prone to hallucinating plausible-sounding answers based on outdated pre-training knowledge.

The four classic RAG failure modes:
1. **The Retrieval Miss (False Negative):** The relevant document exists in the database, but vocabulary mismatch or poor chunking prevented it from reaching the top $K$ results.
2. **Out-of-Context Chunks:** The retriever returns a chunk containing pronouns like "It was deprecated in version 3.2," but the preceding chunk explaining what "It" refers to was omitted.
3. **Conflicting Documentation:** The index contains both outdated 2023 documentation and new 2026 documentation, presenting contradictory instructions.
4. **Context Saturation (Low Signal-to-Noise):** Ingesting 10 weakly related chunks that distract the model from the single relevant sentence.

| Failure Mode | Root Cause | Engineering Mitigation |
|---|---|---|
| **Retrieval Miss** | Semantic gap between query and doc | Hybrid search (BM25 + vectors) & query expansion |
| **Out-of-Context Chunk** | Chunk severed across sentence/topic | Chunk header metadata injection & window overlap |
| **Conflicting Data** | Stale documents in vector index | Metadata recency filtering & automated document deprecation |
| **Context Saturation** | `top_k` set too high | Re-ranking models (Cohere / BGE rerankers) |

## See it

Implementing a defensive fallback prompt that guards against empty retrieval sets:

```python
def generate_grounded_response(client, query: str, retrieved_chunks: list) -> str:
    # Handle empty retrieval defensively
    if not retrieved_chunks:
        return "I could not find any internal documentation regarding that topic."
        
    context_text = "\n---\n".join([f"[{c.source_id}] {c.text}" for c in retrieved_chunks])
    
    prompt = f'''Answer the question based STRICTLY on the provided sources below.
If the sources do not contain the answer, reply: 'Information not found in reference sources.'
Do not extrapolate from pre-training data.

Sources:
{context_text}

Question: {query}
'''
    resp = client.messages.create(
        model="claude-opus-5",
        max_tokens=500,
        messages=[{"role": "user", "content": prompt}]
    )
    return resp.content[0].text
```

## Go deeper

A powerful mitigation for out-of-context chunks is **contextual chunk header injection**: when indexing, prepend the document title, breadcrumb hierarchy, and summary to the text of every chunk before embedding (e.g. `Document: AWS Setup > Section: IAM Policies > Chunk: ...`). This guarantees that semantic search always matches the contextual parent topic.

> **Tip:** Use a re-ranking model (cross-encoder) after initial retrieval. A re-ranker takes the top 25 vector results and precisely scores the top 4 most relevant excerpts.

## Watch out

- Allowing an agent to proceed with execution when retrieval returns zero results without warning the user.
- Indexing deprecated legacy documents alongside active documentation without recency metadata tags.

## Remember

- RAG failures stem from vocabulary mismatch, out-of-context chunks, and contradictory documentation.
- Implement defensive prompt constraints instructing the model to decline answering when facts are absent.
- Use re-rankers and metadata injection to dramatically improve retrieval relevance and precision.
