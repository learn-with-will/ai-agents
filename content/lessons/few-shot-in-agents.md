---
slug: few-shot-in-agents
title: "Few-Shot Exemplars for Complex Decision Making"
topic: prompting-and-structure
kind: technique
summary: "Use few-shot input-output exemplars to demonstrate correct tool selection, argument formatting, and edge-case handling."
tags: [prompting, few-shot, in-context-learning, examples]
related: [agent-system-prompts, explicit-instructions, steering-thinking-effort]
---
> **In one line:** Few-shot exemplars teach agents how to handle edge cases and select tools by showing concrete input-output demonstrations.

## The idea

While zero-shot prompting relies entirely on the model's pre-trained weights and abstract instructions, **few-shot prompting** provides one or more concrete input-output demonstrations directly in the prompt context.

In autonomous agents, few-shot exemplars are especially effective for:
- Demonstrating when to invoke a tool versus when to answer directly.
- Illustrating the exact format of complex nested arguments.
- Showing how the agent should react to tool execution failures.
- Enforcing consistent tone and reasoning depth across unpredictable queries.

| Prompting Style | Example Count | Best Used When... |
|---|---|---|
| **Zero-Shot** | 0 examples | Task is simple and instructions are unambiguous |
| **One-Shot** | 1 example | Illustrating an expected output formatting structure |
| **Few-Shot** | 2–5 examples | Teaching subtle tool selection boundaries or edge cases |

By providing concrete examples of input, thought process, and tool invocation, you reduce variance and steer the model toward standard operating procedures without writing lengthy rule manuals. Exemplars also anchor formatting conventions, ensuring the model matches your desired JSON casing and array conventions without extra prompt tokens. In production agents, maintaining an evaluated set of 3 to 5 golden exemplars is one of the highest-leverage prompt engineering optimizations available.

## See it

Supplying few-shot exemplars to guide tool selection in ambiguous user requests:

```python
FEW_SHOT_GUIDE = '''Here are examples of how to handle user queries:

Example 1:
User: "What is the capital of France?"
Thought: This is a static common-knowledge fact. No tool needed.
Response: The capital of France is Paris.

Example 2:
User: "What is the status of server us-east-4?"
Thought: This requires live infrastructure state. Call status tool.
Action: call get_server_status(server_id="us-east-4")

Example 3:
User: "Delete all logs from yesterday."
Thought: Destructive write action requested. Require confirmation.
Response: Deleting logs requires administrator approval. Please confirm with your auth token.
'''
```

## Go deeper

Research demonstrates that the diversity of few-shot examples matters more than the raw quantity. Three examples covering distinct scenarios (a standard case, a tool-assisted case, and an edge-case refusal) provide better grounding than ten variations of the same easy scenario.

> **Tip:** Keep few-shot exemplars concise. Lengthy examples consume prompt token budget and can cause the model to overfit to specific demonstration values.

## Watch out

- Providing inconsistent examples where two demonstrations format data or select tools differently.
- Including real production credentials or sensitive data in prompt exemplars.

## Remember

- Few-shot prompting provides concrete input-output pairs to guide model decision-making.
- Demonstrating tool selection in exemplars dramatically reduces incorrect tool invocations.
- Diverse examples covering standard, tool-assisted, and refusal scenarios yield the highest accuracy.
