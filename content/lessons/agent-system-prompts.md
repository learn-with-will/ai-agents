---
slug: agent-system-prompts
title: "System Prompts for Autonomous Agents"
topic: prompting-and-structure
kind: technique
summary: "Structure robust system prompts that define agent identity, enforce operational boundaries, and provide clear tool guidance."
tags: [prompting, system-prompt, instructions, boundaries]
related: [explicit-instructions, few-shot-in-agents, steering-thinking-effort]
---
> **In one line:** An agent's system prompt establishes its operational persona, behavioral constraints, tool usage rules, and escalation criteria.

## The idea

In a simple chatbot, a system prompt might be a friendly persona description like "You are a helpful assistant." In an autonomous agent system, the system prompt functions as an architectural specification and operating policy.

An effective agent system prompt must define four distinct sections:
1. **Role and Objective:** What the agent is responsible for achieving.
2. **Operational Rules:** Explicit boundaries on what actions it may or may not take.
3. **Tool Guidance:** Clarification on when to pick one tool over another and how to handle missing data.
4. **Fallback and Escalation:** What to do when an unexpected error occurs or a human confirmation is required.

| Prompt Section | Purpose in Agent Operations | Practical Example |
|---|---|---|
| **Identity & Scope** | Prevents goal drift | "You are an automated triage agent for Git issues." |
| **Negative Constraints** | Blocks destructive behavior | "Never execute git push --force on main." |
| **Tool Policies** | Prevents tool confusion | "Search documentation before executing bash commands." |
| **Termination Criteria** | Ensures clean loop exit | "Emit final answer as soon as tests pass." |

## See it

A modular agent system prompt structured with markdown sections:

```python
SYSTEM_PROMPT = '''You are an automated database maintenance agent.

### Core Objective
Investigate slow database queries, inspect query plans, and recommend missing indexes.

### Operational Boundaries
- You have READ-ONLY access to production telemetry.
- NEVER attempt to execute ALTER TABLE, DROP, or CREATE INDEX directly.
- If query execution time exceeds 5000ms, abort the diagnostic run.

### Tool Guidelines
- Always call `explain_query` before suggesting index optimizations.
- Do not guess schema structures; call `get_table_schema` to verify foreign keys.
'''

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    system=SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Query 402 is timing out."}]
)
```

## Go deeper

Because system prompts are passed in the top-level `system` parameter, they occupy the very beginning of the model's context window. This prefix positioning makes them ideal for prompt caching. Keeping your system prompt identical across all requests allows Anthropic's caching layer to serve subsequent agent turns with sub-millisecond cache hits.

> **Tip:** Write negative constraints in bold or bulleted lists. Language models pay higher attention to delimited blocks than to buried sentences.

## Watch out

- Writing conflicting instructions, such as asking the agent to be both thoroughly comprehensive and extremely brief.
- Leaving tool selection ambiguous when two tools have overlapping capabilities.

## Remember

- An agent system prompt acts as an operating contract defining role, limits, and tool policies.
- Structure system prompts with clear section headings: Objective, Boundaries, and Tool Guidelines.
- Keep system prompts stable across requests to maximize prompt caching efficiency.
