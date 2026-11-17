---
slug: rag-fundamentals
title: "RAG Fundamentals: Overcoming Knowledge Boundaries"
topic: rag-and-vectors
kind: concept
summary: "Understand how Retrieval-Augmented Generation (RAG) grounds agent responses in private and up-to-date knowledge bases."
tags: [rag, retrieval, grounding, foundations]
related: [chunking-strategies, rag-as-an-agent-tool, retrieval-failures]
---
> **In one line:** RAG retrieves relevant factual excerpts from external databases and injects them into the prompt to eliminate hallucinations.

## The idea

Large language models have two critical knowledge limitations:
1. **Knowledge Cutoffs:** A model cannot know about events, documentation updates, or market news that occurred after its training data was finalized.
2. **Private Data Silos:** A public foundation model has zero exposure to your company's internal codebases, Jira tickets, or private customer records.

**Retrieval-Augmented Generation (RAG)** bridges this divide. Instead of attempting to fine-tune model weights on private data (which is expensive and difficult to update), RAG keeps the model unchanged and supplies relevant reference documents dynamically inside the prompt context at query time.

| Dimension | Fine-Tuning | Retrieval-Augmented Generation (RAG) |
|---|---|---|
| **Knowledge Currency** | Static (frozen at training time) | Dynamic (live index updated continuously) |
| **Source Attribution** | Cannot cite specific sources | Direct citations to exact source documents |
| **Access Control** | Uniform for all model callers | Granular document-level user ACLs |
| **Cost to Update** | High compute spend per retraining | Low compute spend (insert row into DB) |

## See it

The classic 3-step RAG sequence: Retrieve, Augment, and Generate:

```python
def answer_with_rag(client, user_query: str, vector_store) -> str:
    # 1. RETRIEVE: Fetch top 3 relevant chunks from external database
    relevant_chunks = vector_store.search(user_query, top_k=3)
    
    # 2. AUGMENT: Inject retrieved knowledge into prompt context
    context_block = "\n---\n".join([c.text for c in relevant_chunks])
    augmented_prompt = f'''Use the following reference material to answer the query.
If the answer is not contained in the text, state that you do not know.

<context>
{context_block}
</context>

Question: {user_query}
'''
    # 3. GENERATE: Grounded answer from model
    resp = client.messages.create(
        model="claude-opus-5",
        max_tokens=1024,
        messages=[{"role": "user", "content": augmented_prompt}]
    )
    return resp.content[0].text
```

## Go deeper

RAG fundamentally converts a generation problem into an open-book examination. When provided with exact source paragraphs, the model does not need to guess; it uses its reading comprehension capabilities to extract facts and synthesize explanations, drastically cutting hallucination rates.

> **Tip:** Always instruct the model to state "I do not know" if the context does not contain the answer. This prevents the model from falling back on uncertain training data.

## Watch out

- Assuming RAG eliminates 100% of hallucinations; if the retrieved chunks are conflicting or incomplete, models can still misinterpret them.
- Passing massive 20-page documents instead of concise, relevant chunks, diluting model attention.

## Remember

- RAG connects static foundation models to private, live external knowledge bases.
- It operates via a 3-step cycle: Retrieve relevant facts, Augment the prompt, and Generate.
- RAG provides verifiable source citations and respects granular enterprise access controls.
