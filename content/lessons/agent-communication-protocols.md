---
slug: agent-communication-protocols
title: "Agent Communication Protocols and Shared State"
topic: workflows-and-multi-agent
kind: technique
summary: "Structure inter-agent communication topologies: direct message passing, shared blackboard state, and centralized message buses."
tags: [multi-agent, communication, blackboard, protocols]
related: [why-multi-agent, subagent-delegation, multi-agent-failure-modes]
---
> **In one line:** Agents coordinate through structured communication topologies: point-to-point message passing, centralized coordinator hubs, or shared blackboard state.

## The idea

When multiple autonomous agents collaborate, how they communicate determines system reliability. Unstructured, free-form conversational chatter between agents rapidly leads to hallucination cascades, infinite loops, and explosive token consumption.

Three primary communication topologies govern multi-agent coordination:
1. **Hub-and-Spoke (Centralized Lead):** Subagents never communicate with each other directly. All inputs and outputs flow through a central Lead Coordinator who routes requests and synthesizes results.
2. **Shared Blackboard (State Store):** Agents write and read structured state from a shared central database (e.g. Redis, Postgres, or a JSON file) rather than messaging each other directly.
3. **Point-to-Point Messaging:** Agents send direct messages to designated peers. Highly flexible, but requires strict protocol schemas to prevent communication deadlocks.

| Topology | Control Mechanism | Deadlock Risk | Best Used For |
|---|---|---|---|
| **Hub-and-Spoke** | Centralized coordinator | Lowest | Standard research & delegation workflows |
| **Shared Blackboard** | Central database state | Low | Long-running asynchronous workflows |
| **Point-to-Point** | Direct peer messages | High | Negotiating agents, peer review |

## See it

Implementing a shared Blackboard communication pattern:

```python
class Blackboard:
    def __init__(self):
        self.state = {"status": "PENDING", "findings": [], "open_questions": []}

    def post_finding(self, agent_name: str, fact: str):
        self.state["findings"].append({"by": agent_name, "fact": fact})

    def get_context(self) -> str:
        return json.dumps(self.state)

# Multiple worker agents read from and write to the shared blackboard
board = Blackboard()
board.post_finding("AuthWorker", "Vulnerability found in token verification.")
board.post_finding("DBWorker", "No sensitive records exposed in database.")

print("Current Blackboard State:\n", board.get_context())
```

## Go deeper

Beyond topology selection, production multi-agent communication relies on strongly typed message contracts. Each message passed between agents should adhere to an explicit JSON schema containing an action name, correlation ID, timestamp, and typed payload, entirely eliminating ambiguity and preventing colloquial conversational noise from polluting agent context.

Notice the efficiency of the Blackboard pattern: Worker 1 does not need to know that Worker 2 exists. Worker 1 simply deposits its verified findings into the shared state. When the Coordinator is ready, it reads the consolidated state and issues the next directive.

> **Tip:** Enforce strict structured schemas (JSON) for all inter-agent messages. Forbid conversational filler like "Hello colleague, I received your message."

## Watch out

- Allowing agents to talk in unconstrained bidirectional loops without turn limits.
- Omitting unique message IDs and timestamps in asynchronous message queues.

## Remember

- The Hub-and-Spoke coordinator pattern is the safest and most reliable multi-agent topology.
- Blackboard architectures allow agents to coordinate asynchronously through a shared state store.
- Enforce strict JSON message schemas to eliminate conversational bloat between agents.
