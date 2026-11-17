---
slug: explicit-instructions
title: "Clarity, Specificity, and Constraints"
topic: prompting-and-structure
kind: technique
summary: "Eliminate model guesswork by writing explicit instructions with clear delimiters, unambiguous terminology, and strict negative constraints."
tags: [prompting, clarity, constraints, delimiters]
related: [agent-system-prompts, few-shot-in-agents, why-structured-output]
---
> **In one line:** Eliminate agent hallucination and goal drift by providing explicit instructions, strict boundaries, and delimited inputs.

## The idea

Vague prompts produce erratic agent behavior. When an instruction can be interpreted in three different ways, an autonomous agent iterating over ten loop turns will inevitably explore all three, wasting tokens and risking execution errors.

Writing clear agent prompts requires three key disciplines:
1. **Explicit Specificity:** Replace general adjectives ("be thorough", "make it fast") with concrete criteria ("inspect up to 5 files", "limit output to 3 bullets").
2. **Structural Delimiters:** Wrap user inputs and untrusted data in clear XML tags or Markdown delimiters so the model separates instructions from raw data payloads.
3. **Negative Constraints:** Explicitly forbid unwanted behaviors rather than hoping the model infers what to avoid.

| Vague Prompting (Unreliable) | Explicit Prompting (Production-Ready) |
|---|---|
| "Look up the user's order and help them." | "Call `lookup_order` with `order_id`. If status is `shipped`, provide the tracking URL. Never offer refunds." |
| "Summarize the customer review." | "Extract exactly 3 positive points and 1 negative point into a markdown table." |
| "Check if the code looks good." | "Verify that all public functions have type annotations and docstrings." |

Ambiguity is the primary driver of runaway tool loops. When an agent is told to "analyze database performance," it may run fifty queries across multiple tables trying to satisfy the instruction. Specifying "analyze query latency on the orders table over the last 60 minutes" bounds the search space immediately.

## See it

Using XML tags to separate developer instructions from runtime data payloads:

```python
def build_triage_prompt(ticket_body: str) -> str:
    return f'''Analyze the customer ticket below.
Extract the primary error code and affected operating system.

<ticket_payload>
{ticket_body}
</ticket_payload>

Rules:
1. Only cite error codes explicitly present inside <ticket_payload>.
2. If no OS is mentioned, output "UNKNOWN".
3. Return your analysis formatted as JSON.
'''
```

## Go deeper

LLMs do not infer unstated business context. If your engineering workflow requires PRs to pass linting before review, you must explicitly state that in the prompt. Do not assume the model knows your team's internal conventions unless you document them in the prompt.

> **Tip:** Whenever an agent fails a production test, resist the temptation to rewrite the entire prompt. Identify the specific ambiguous phrase and replace it with an explicit negative constraint.

## Watch out

- Using double negatives ("Do not fail to avoid...") which confuse transformer attention heads.
- Relying on polite conversational filler ("Please kindly check...") that consumes tokens without adding clarity.

## Remember

- Replace subjective adjectives with quantifiable thresholds and concrete criteria.
- Use XML tags or markdown delimiters to separate operational instructions from untrusted data.
- State negative constraints explicitly to prevent unwanted tool invocations.
