---
slug: agent-economics
title: "The Unit Economics of Autonomous Agents"
topic: cost-and-scale
kind: concept
summary: "Understand the cost breakdown of agent architectures where loop iterations and expensive output tokens compound operational expenses."
tags: [economics, cost, tokens, pricing]
related: [cost-reduction-levers, cost-per-task-metric, prompt-caching-mechanics]
---
> **In one line:** Agent costs scale quadratically with trajectory length because accumulated turn history is re-sent on every iteration, and output tokens cost up to 5x more than input tokens.

## The idea

Building a proof-of-concept agent is inexpensive; running millions of autonomous tasks in production can bankrupt an unprepared startup. The economics of agent systems differ fundamentally from traditional web servers and single-turn LLM prompts.

Two economic realities govern agent systems:
1. **Asymmetric Token Pricing:** Across all frontier model providers, **output tokens are 3x to 5x more expensive** than input tokens. Every verbose explanation or redundant reasoning block costs significantly more than ingested data.
2. **Quadratic History Accumulation:** In an unmanaged agent loop, turn 1 sends 1,000 tokens. Turn 2 sends turn 1's history plus new observations (2,500 tokens). By turn 10, the prompt context holds 20,000 tokens. You pay for the entire accumulated history on *every single turn*.

$$	ext{Total Cost} = \sum_{t=1}^{N} \left( 	ext{InputTokens}_t 	imes P_{	ext{in}} + 	ext{OutputTokens}_t 	imes P_{	ext{out}} ight)$$

| Model Tier | Representative Model | Input Price / MTok | Output Price / MTok | Best Used For |
|---|---|---|---|---|
| **Frontier Reasoning** | Claude 3.5 Sonnet / Opus | \$3.00 - \$15.00 | \$15.00 - \$75.00 | Complex planning, architecture, code synthesis |
| **Fast Utility** | Claude 3.5 Haiku | \$0.80 | \$4.00 | Triage, tool parameter validation, filtering |

## See it

Calculating the compounding cost of a 5-turn agent trajectory:

```python
def calculate_trajectory_cost(turns: int, base_system_tokens: int, turn_input_tokens: int, turn_output_tokens: int, input_rate_per_m: float, output_rate_per_m: float) -> float:
    total_cost = 0.0
    accumulated_input = base_system_tokens
    
    for _ in range(turns):
        accumulated_input += turn_input_tokens
        turn_cost = (accumulated_input / 1_000_000) * input_rate_per_m + (turn_output_tokens / 1_000_000) * output_rate_per_m
        total_cost += turn_cost
        accumulated_input += turn_output_tokens
        
    return round(total_cost, 4)

# 5-turn task on Sonnet 3.5 ($3/M in, $15/M out)
cost = calculate_trajectory_cost(5, 2000, 1500, 300, 3.0, 15.0)
print(f"Total task cost across 5 compounding turns: ${cost}")
```

## Go deeper

Because output tokens carry a massive price premium, prompt engineering for cost optimization focuses heavily on constraining generation length. Instructing models to be concise, requiring structured JSON without conversational pleasantries, and utilizing tools that accept compact references rather than full file dumps directly protects your profit margins.

> **Tip:** Treat token consumption as an engineering budget. Set hard dollar caps per user session to prevent rogue looping agents from draining enterprise accounts.

## Watch out

- Focusing only on input token prices while ignoring that verbose output tokens drive 60-80% of your bill.
- Allowing agents to run with unbounded turn limits in production.

## Remember

- Output tokens are 3x to 5x more expensive than input tokens across all major model providers.
- Context accumulates quadratically over multi-turn loops unless actively pruned or cached.
- Model economics require strict prompt constraints and hard session cost caps.
