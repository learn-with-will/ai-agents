---
slug: subagent-delegation
title: "Subagent Spawning and Context Isolation"
topic: workflows-and-multi-agent
kind: technique
summary: "Implement the Lead-and-Subagent pattern, spawning focused child agents with fresh context windows to execute deep technical subtasks."
tags: [multi-agent, subagents, delegation, context-isolation]
related: [why-multi-agent, agent-communication-protocols, multi-agent-failure-modes]
---
> **In one line:** A coordinator agent delegates tasks to subagents, granting each child a clean, fresh context window and targeted tools.

## The idea

The **Lead-and-Subagent pattern** is the workhorse architecture of production multi-agent systems. In this pattern:
1. The **Lead Agent** communicates with the user, maintains overall task state, and acts as the orchestrator.
2. When a complex subtask arises (e.g. "Find all references to `UserService` across 400 source files"), the Lead does not execute the 50 search steps in its own context window.
3. Instead, the Lead invokes a tool like `spawn_subagent(task_prompt, subagent_type)`.
4. The system instantiates a **fresh child agent** with an empty context window, equips it with specialized tools, and lets it run its own internal execution loop.
5. Once the subagent finishes, it returns a concise summary of its findings back to the Lead as a `tool_result`, and its ephemeral context window is discarded.

| Metric | Monolithic Execution | Lead-and-Subagent Pattern |
|---|---|---|
| **Lead Context Size** | Grows to 80,000+ tokens | Stays lean (~3,000 tokens) |
| **Tool Selection Precision** | Degrades across 30 tools | Sharp (each subagent has 3–4 tools) |
| **Memory Leakage** | Failed tool attempts pollute context | Failed intermediate steps discarded with child |

## See it

Implementing a subagent delegation tool in Python:

```python
def spawn_research_subagent(client, topic: str) -> str:
    '''Spawns an isolated child agent to investigate a specific subtopic.'''
    subagent_system = "You are a focused research worker. Investigate the topic and return a 2-paragraph summary."
    subagent_messages = [{"role": "user", "content": f"Investigate: {topic}"}]
    
    # Child agent runs its own private while loop with specialized tools
    for _ in range(5):
        resp = client.messages.create(
            model="claude-sonnet-5",
            max_tokens=800,
            system=subagent_system,
            tools=[web_search_tool, read_page_tool],
            messages=subagent_messages
        )
        if resp.stop_reason == "end_turn":
            return resp.content[0].text
        execute_subagent_tools(resp, subagent_messages)
        
    return "Subagent reached iteration limit."
```

## Go deeper

Subagents provide **firewall isolation** against prompt injection. If a subagent browses an untrusted, malicious external website, any prompt injection payload encountered is quarantined inside the subagent's temporary context. The subagent only returns synthesized factual text to the Lead, neutralizing the threat.

> **Tip:** Pass only the exact instructions and required parameters to the child agent. Do not pass the Lead's full conversational history to the child.

## Watch out

- Allowing subagents to spawn further child subagents indefinitely, creating runaway process trees.
- Forgetting to enforce iteration caps and timeouts on child agents.

## Remember

- The Lead-and-Subagent pattern delegates heavy operational loops to isolated child agents.
- Child agents protect the coordinator's context window from token bloat and failed attempts.
- Discard the child's raw transcript upon completion, returning only a consolidated summary.
