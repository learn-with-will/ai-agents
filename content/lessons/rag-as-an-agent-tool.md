---
slug: rag-as-an-agent-tool
title: "Exposing Retrieval as an On-Demand Agent Tool"
topic: rag-and-vectors
kind: pattern
summary: "Transform static RAG pipelines into autonomous on-demand retrieval tools that agents invoke dynamically when knowledge is needed."
tags: [rag, tools, agentic-rag, search]
related: [rag-fundamentals, chunking-strategies, retrieval-failures]
---
> **In one line:** Agentic RAG exposes knowledge search as an active tool that the agent calls dynamically whenever it needs external facts.

## The idea

In a traditional **passive RAG pipeline**, retrieval is hard-coded upfront: every user query triggers a vector search, the top 3 chunks are prepended to the prompt, and the model answers. This is inefficient: if the user asks "Hello, how are you?", the system wastes compute searching the vector database. Conversely, if the user asks a complex multi-part question, 3 chunks might be completely insufficient.

In **Agentic RAG**, retrieval is exposed as a callable tool (e.g. `search_knowledge_base(query, filters)`).

The benefits of agentic retrieval:
1. **On-Demand Execution:** The agent only queries the knowledge base when it determines that external information is necessary.
2. **Iterative Refinement:** If the first search returns irrelevant chunks, the agent inspects the observation, reformulates the search keywords, and queries again.
3. **Multi-Hop Traversal:** The agent can search for Document A, discover a reference to Document B, and issue a second targeted query for Document B before answering.

| Dimension | Passive RAG | Agentic RAG |
|---|---|---|
| **Retrieval Timing** | Rigid: Once before model invocation | Dynamic: Whenever model decides |
| **Search Queries** | Exactly matches raw user prompt | Model-refined search keywords |
| **Multi-Hop Support** | No (single-shot retrieval) | Yes (iterative multi-turn searches) |
| **Compute Efficiency** | Searches on every query regardless | Searches only when facts are needed |

## See it

Exposing a vector retrieval tool to an autonomous agent loop:

```python
kb_search_tool = {
    "name": "search_documentation",
    "description": (
        "Search the internal engineering handbook and API references. "
        "Use this tool when you need facts about internal deployment procedures, "
        "incident response runbooks, or architecture standards."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "query": {
                "type": "string",
                "description": "Targeted search keywords or question."
            },
            "category": {
                "type": "string",
                "enum": ["RUNBOOKS", "ARCHITECTURE", "BILLING"],
                "description": "Optional category filter."
            }
        },
        "required": ["query"]
    }
}
```

## Go deeper

When an agent directs its own retrieval, it rarely passes the raw user prompt directly into the search index. Instead, the model acts as a query rewriter, stripping conversational fluff and generating keyword-dense search terms that match vector embeddings with higher precision.

> **Tip:** In the tool description, explicitly instruct the model: "If the first search does not return relevant excerpts, rephrase your query with alternative technical synonyms."

## Watch out

- Forgetting to provide a category or metadata filter parameter, forcing the agent to execute global searches over noisy indexes.
- Allowing runaway search loops where the agent repeatedly queries the same missing topic indefinitely.

## Remember

- Agentic RAG gives the model active control over when, what, and how often to search.
- The model reformulates raw user prompts into dense, effective search queries.
- Iterative multi-hop search resolves complex research questions that passive RAG cannot answer.
