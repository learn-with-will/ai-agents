---
slug: memory-taxonomies
title: "Taxonomies of Agent Memory"
topic: context-and-memory
kind: concept
summary: "Understand the three tiers of agent memory: working memory in the context window, episodic memory of past runs, and semantic knowledge stores."
tags: [memory, taxonomy, episodic, semantic]
related: [episodic-memory-stores, semantic-memory-stores, memory-compaction]
---
> **In one line:** Agent memory divides into three distinct tiers: working memory in context, episodic memory of past runs, and semantic memory of facts.

## The idea

Human cognitive psychology distinguishes between working memory, episodic memory, and semantic memory. Modern AI agent architectures mirror this exact taxonomy to manage knowledge across time:

1. **Working Memory (Short-Term):** The active context window of the current API call. Contains the immediate transcript, active scratchpad, and recent observations. Wiped when the process ends.
2. **Episodic Memory (Past Experiences):** A chronological archive of previous execution trajectories, completed tasks, and past failure cases. Allows an agent to recall: "Last time I tried to deploy to us-west, the VPC peering timed out."
3. **Semantic Memory (Knowledge Base):** Structured or vector-indexed facts, user preferences, configuration guidelines, and domain concepts. Independent of specific episodes.

| Memory Tier | Storage Medium | Lifecycle | Cognitive Role |
|---|---|---|---|
| **Working Memory** | In-memory message transcript | Single task run | Active reasoning & tool orchestration |
| **Episodic Memory** | Document store / Log database | Across multiple runs | Learning from past successes and failures |
| **Semantic Memory** | Vector DB / Relational DB | Permanent | Fact retrieval, user profile preferences |

## See it

Conceptualizing the three memory layers in an agent class:

```python
class TriTierAgent:
    def __init__(self, agent_id: str):
        self.agent_id = agent_id
        # 1. Working Memory: Active execution transcript
        self.working_memory = []
        # 2. Episodic Memory: Client to past trajectory store
        self.episodic_store = TrajectoryDatabase()
        # 3. Semantic Memory: Knowledge retrieval client
        self.semantic_store = VectorStoreClient()

    def plan_task(self, goal: str):
        # Ingest user profile from semantic memory
        user_prefs = self.semantic_store.get_preference("coding_style")
        # Ingest past similar executions from episodic memory
        past_trajectories = self.episodic_store.find_similar_runs(goal)
        
        # Populate working memory with combined context
        self.working_memory.append({
            "role": "user",
            "content": f"Goal: {goal}\nStyle: {user_prefs}\nPast learnings: {past_trajectories}"
        })
```

## Go deeper

Most prototypes only implement working memory. As a result, every time you start the script, the agent behaves like an amnesiac, repeating the exact same exploratory mistakes it made yesterday. Adding an episodic memory store transforms an agent from an isolated runner into an evolving assistant that improves with experience.

> **Tip:** Do not store full multi-megabyte transcripts in episodic memory. Store structured post-mortems: task goal, tools used, failure encountered, and final resolution.

## Watch out

- Confusing RAG with episodic memory; RAG retrieves static semantic documents, while episodic memory stores past agent actions.
- Storing unverified hallucinations in semantic memory, poisoning future agent runs.

## Remember

- Working memory lives in the transient context window for the active task.
- Episodic memory records historical task trajectories to learn from past outcomes.
- Semantic memory stores timeless domain facts, user preferences, and business rules.
