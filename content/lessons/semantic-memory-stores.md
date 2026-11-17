---
slug: semantic-memory-stores
title: "Semantic Memory and User Profiles"
topic: context-and-memory
kind: technique
summary: "Implement persistent semantic memory stores to maintain user preferences, entity relationships, and cross-session domain knowledge."
tags: [memory, semantic, profiles, preferences]
related: [memory-taxonomies, episodic-memory-stores, memory-compaction]
---
> **In one line:** Semantic memory stores structured facts, user preferences, and entity profiles that persist across all conversations.

## The idea

While episodic memory tracks events tied to specific moments in time, **semantic memory** stores generalized, timeless knowledge. In commercial agent applications, semantic memory most commonly takes the form of:
- **User Profiles:** Preferences, role, programming language, communication style.
- **Organizational Context:** Coding standards, deployment environments, cluster endpoints.
- **Entity Knowledge Graphs:** Extracted relationships between entities (e.g. "Ada is the tech lead for Project Falcon").

Semantic memory is typically stored in a relational database, key-value store, or vector database. The agent interacts with it either automatically (by prepending user preferences into the system prompt) or via dedicated memory tools (`remember_fact`, `recall_fact`).

| Memory Category | Typical Key-Value Facts | How It Informs Behavior |
|---|---|---|
| **Coding Style** | `{"indent": 2, "lang": "TypeScript"}` | Generates TS code with 2-space tabs |
| **Infrastructure** | `{"default_cluster": "k8s-prod-us"}` | Queries the correct Kubernetes cluster |
| **Permissions** | `{"role": "auditor", "can_write": false}` | Restricts destructive tool availability |

## See it

Implementing a semantic memory tool for explicit fact persistence:

```python
class SemanticMemoryStore:
    def __init__(self):
        self.store = {}

    def set_fact(self, key: str, value: str):
        self.store[key.lower()] = value

    def get_fact(self, key: str) -> str:
        return self.store.get(key.lower(), "Fact not found.")

memory = SemanticMemoryStore()

# Tool definition given to the agent
memory_tool = {
    "name": "store_user_preference",
    "description": "Save a permanent user preference or domain fact for future sessions.",
    "input_schema": {
        "type": "object",
        "properties": {
            "key": {"type": "string", "description": "e.g. 'preferred_language'"},
            "value": {"type": "string", "description": "e.g. 'TypeScript'"}
        },
        "required": ["key", "value"]
    }
}
```

## Go deeper

Automatic entity extraction is a popular pattern: in the background after a session ends, a smaller model scans the transcript for personal facts or explicit preferences ("I prefer pytest over unittest"), updating the user's semantic profile without requiring explicit tool invocations from the main agent.

> **Tip:** Include timestamps and confidence scores on stored semantic facts. User preferences change over time, and outdated facts should be candidates for eviction.

## Watch out

- Storing transient conversational state ("I'm eating an apple right now") in long-term semantic memory.
- Allowing prompt injection attacks in untrusted inputs to overwrite critical user security preferences.

## Remember

- Semantic memory stores timeless facts, user preferences, and domain relationships across sessions.
- Facts can be injected statically into the system prompt or queried dynamically using tools.
- Implement background extraction to capture preferences naturally without interrupting user dialogue.
