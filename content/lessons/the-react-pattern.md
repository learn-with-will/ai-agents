---
slug: the-react-pattern
title: "The ReAct Pattern: Thought, Action, Observation"
topic: planning-and-reasoning
kind: pattern
summary: "Master the ReAct framework that interleaves verbal reasoning traces (Thoughts) with tool executions (Actions) and environment feedback (Observations)."
tags: [react, reasoning, thought-action, patterns]
related: [reflection-and-self-critique, error-correction-loops, plan-and-solve]
---
> **In one line:** The ReAct pattern interleaves internal reasoning thoughts with external tool actions and environment observations.

## The idea

Published by Yao et al. (2022), **ReAct (Reason + Act)** is the foundational cognitive pattern that unlocked modern autonomous tool-use agents.

Before ReAct, architectures were divided:
- **Reasoning-only (Chain-of-Thought):** Models reasoned internally without tool access, hallucinating outdated facts.
- **Action-only:** Models called tools directly without intermediate deliberation, stumbling into illogical parameter choices.

ReAct unites both paradigms into a continuous tripartite cadence:
1. **Thought:** The model reasons out loud about what it knows, what is missing, and what action to take next.
2. **Action:** The model emits a structured tool call.
3. **Observation:** The environment executes the tool and returns the result.

| ReAct Phase | Primary Modality | Example Expression |
|---|---|---|
| **Thought** | Internal natural language | "I need to check if port 8080 is listening before starting Nginx." |
| **Action** | Structured tool call | `call check_port(port=8080)` |
| **Observation** | Environment return data | `{"status": "IN_USE", "process": "node"}` |

## See it

A complete ReAct trajectory executing inside an agent loop:

```python
REACT_SYSTEM_PROMPT = '''You operate using the ReAct framework.
On every turn, you must follow this exact format:

Thought: Explain your reasoning, analyze previous observations, and decide next action.
Action: Call an available tool OR produce final answer.
Observation: [Tool output will appear here]

Example:
Thought: The user wants to find author info. I should search for author metadata.
Action: call get_author_info(author_id="auth_42")
'''

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    system=REACT_SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Who maintains the legacy auth service?"}]
)
print(response.content[0].text)
```

## Go deeper

The key conceptual breakthrough of ReAct is the synergistic feedback loop: reasoning guides the selection of tools and parameters, while observations update the reasoning state with empirical ground truth. This grounding prevents hallucination spirals, allowing the model to correct mistaken assumptions immediately upon observing unexpected tool errors.

On modern frontier models with native tool calling, the Thought phase often manifests as internal thinking blocks or preceding text blocks before the `tool_use` content block. The underlying mechanic remains identical: generating reasoning tokens before tool arguments conditions the parameter values on that deliberate reasoning.

> **Tip:** If an agent consistently calls tools with nonsensical arguments, force a ReAct Thought step: "Before emitting a tool call, write two sentences explaining why these arguments are correct."

## Watch out

- Allowing the agent to skip the Thought phase, jumping straight to action without deliberation.
- Generating endless philosophical thoughts without ever taking an action to inspect the environment.

## Remember

- ReAct interleaves Thought (reasoning), Action (tool calling), and Observation (feedback).
- Generating thoughts prior to actions conditions tool arguments on deliberate intermediate reasoning.
- ReAct is the foundational pattern powering all modern autonomous tool-using agents.
