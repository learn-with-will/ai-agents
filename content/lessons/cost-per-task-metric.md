---
slug: cost-per-task-metric
title: "Measuring Cost per Completed Business Task"
topic: cost-and-scale
kind: technique
summary: "Measure and optimize cost per completed business task rather than per API request to capture multi-turn retry and looping dynamics."
tags: [metrics, cost-per-task, economics, benchmarks]
related: [agent-economics, cost-reduction-levers, model-cascades-and-routing]
---
> **In one line:** Measure cost per completed business task rather than cost per API request to capture the true economics of multi-turn agent loops.

## The idea

A pervasive trap in AI engineering is optimizing the wrong cost metric. Teams frequently benchmark their system on **cost per API request** and conclude: *"Model X is 75% cheaper than Model Y, so switching to Model X will reduce our cloud bills by 75%."*

When applied to autonomous agents, this calculation frequently backfires. Consider two models resolving a customer support ticket:
- **Model Y (Frontier, \$3/MTok):** Understands the user's intent immediately, calls the refund tool with perfect arguments, and resolves the ticket in **1 turn**. Total cost: **\$0.04**.
- **Model X (Cheap, \$0.80/MTok):** Emits a malformed tool call, receives a validation error, retries with incorrect customer IDs, gets stuck in an apology loop, and finally resolves the ticket on **turn 7**. Total cost: **\$0.09**.

Despite having a 75% lower sticker price per token, Model X is more than **twice as expensive per completed business task**.

$$	ext{Cost per Task} = rac{\sum 	ext{All Token Costs across all Trajectory Turns}}{	ext{Completed Task Success Rate}}$$

| Metric | Measurement Scope | Production Hazard |
|---|---|---|
| **Cost per Request** | Single forward pass | Ignores how many turns and retries the agent took |
| **Cost per Million Tokens** | Provider sticker price | Ignores model intelligence, prompt bloat, and looping |
| **Cost per Completed Task** | End-to-end task outcome | The true metric of engineering and business efficiency |

## See it

Calculating and comparing cost per completed task across two models:

```python
def calculate_task_efficiency(name: str, avg_turns: int, tokens_per_turn: int, cost_per_m_tokens: float, success_rate: float) -> dict:
    total_tokens = avg_turns * tokens_per_turn
    raw_cost_per_attempt = (total_tokens / 1_000_000) * cost_per_m_tokens
    # Adjusted cost accounts for failed attempts that had to be rerun or escalated
    effective_cost_per_success = round(raw_cost_per_attempt / success_rate, 4)
    
    return {
        "model": name,
        "raw_attempt_cost": round(raw_cost_per_attempt, 4),
        "effective_cost_per_success": effective_cost_per_success
    }

sonnet_run = calculate_task_efficiency("Sonnet 3.5", avg_turns=2, tokens_per_turn=2500, cost_per_m_tokens=6.0, success_rate=0.92)
budget_run = calculate_task_efficiency("Budget Model", avg_turns=6, tokens_per_turn=3000, cost_per_m_tokens=1.5, success_rate=0.60)

print("Sonnet Task Economics:", sonnet_run)
print("Budget Model Task Economics:", budget_run)
```

## Go deeper

Measuring cost per completed task requires calculating the cost of every turn across the entire lifecycle, multiplying token usage by active provider rates, summing all turns, and dividing by successful task completions. If a low-tier model requires human intervention or frequent full restarts, the blended business cost escalates rapidly.

> **Tip:** Add a `cost_usd` column to your business analytics database alongside every resolved ticket or merged PR to track cost-per-task trends over time.

## Watch out

- Selecting a model solely based on token price benchmarks without testing trajectory length.
- Excluding the cost of failed runs or retry loops from your total economic calculations.

## Remember

- Evaluate agents on cost per completed business task, never on cost per single API request.
- Cheaper models often cost more overall if they require additional loop iterations or fail more often.
- True task cost sums all token expenses across the entire trajectory and divides by the success rate.
