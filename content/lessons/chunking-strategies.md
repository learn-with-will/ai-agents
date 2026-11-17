---
slug: chunking-strategies
title: "Text Chunking Strategies and Trade-Offs"
topic: rag-and-vectors
kind: technique
summary: "Choose and configure document chunking strategies—fixed-size, sentence-aware, and semantic—to optimize retrieval precision."
tags: [rag, chunking, preprocessing, embeddings]
related: [rag-fundamentals, rag-as-an-agent-tool, vector-embeddings]
---
> **In one line:** Chunking splits long documents into compact, coherent text segments optimized for vector similarity search and context injection.

## The idea

Embedding models and language models cannot ingest an entire 300-page PDF in a single vector search query. If you embed an entire book as a single vector, the specific meaning of individual paragraphs washes out into a generic average. Conversely, if you embed single words, the context is lost.

**Chunking** divides documents into smaller, semantically coherent segments before indexing.

The three primary chunking methodologies are:
1. **Fixed-Size Chunking with Overlap:** Splitting by a set character or token count (e.g. 500 tokens) with a sliding overlap (e.g. 50 tokens) to prevent sentences from being severed mid-thought.
2. **Document-Structure Chunking:** Splitting along Markdown headings (`#`, `##`), HTML tags, or code AST function boundaries.
3. **Semantic Chunking:** Measuring cosine distance between consecutive sentences and splitting whenever a topic shift is detected.

| Strategy | Advantages | Drawbacks | Best Used For |
|---|---|---|---|
| **Fixed-Size + Overlap** | Fast, simple, predictable | Can split thoughts mid-sentence | Raw unstructured text logs |
| **Structure-Aware** | Preserves section context | Chunks vary wildly in size | Markdown docs, API references, Code |
| **Semantic Boundary** | Highly coherent topical units | Computationally expensive | Research papers, narrative essays |

## See it

Implementing a sliding window chunker with token overlap in Python:

```python
def chunk_text_sliding_window(text: str, chunk_size: int = 400, overlap: int = 50) -> list:
    words = text.split()
    chunks = []
    start = 0
    
    while start < len(words):
        end = start + chunk_size
        chunk_words = words[start:end]
        chunks.append(" ".join(chunk_words))
        # Advance by chunk_size minus overlap
        start += (chunk_size - overlap)
        
    return chunks

# Example: 1,000-word document yields 3 overlapping chunks
sample_doc = "Chapter 1: Agent Architecture... " * 100
chunks = chunk_text_sliding_window(sample_doc, chunk_size=300, overlap=50)
print(f"Generated {len(chunks)} chunks.")
```

## Go deeper

The optimal chunk size involves a direct engineering trade-off:
- **Small Chunks (100–300 tokens):** Highly precise vector search, but may lack surrounding contextual details needed to understand the excerpt.
- **Large Chunks (800–1,500 tokens):** Rich contextual background, but search queries may struggle to match specific nuanced facts buried inside the chunk.

> **Tip:** For software documentation and technical manuals, splitting on Markdown H2 and H3 headings (`##`) consistently outperforms naive character-count chunking.

## Watch out

- Chunking without overlap, causing search queries to miss facts that were split across chunk boundaries.
- Discarding document metadata (filename, page number, heading title) during chunking.

## Remember

- Chunking divides large documents into compact segments suitable for semantic embedding.
- Always include an overlap window (10–15%) when using fixed-size chunking.
- Structure-aware chunking based on headings preserves natural topical boundaries.
