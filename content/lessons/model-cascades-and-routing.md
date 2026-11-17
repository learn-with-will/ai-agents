---
slug: model-cascades-and-routing
title: "Model Cascades and Dynamic Task Routing"
topic: cost-and-scale
kind: pattern
summary: "Route simple classification and extraction tasks to lightweight models while reserving frontier reasoning models for complex planning steps."
tags: [routing, model-cascade, haiku, opus]
related: [cost-reduction-levers, cost-per-task-metric, batch-api-processing]
---
> **In one line:** Route tasks dynamically across model tiers, using fast models for triage and formatting, and escalating to frontier models only when needed.

## The idea

A common anti-pattern in agent architecture is using a single frontier model (like Claude 3.5 Sonnet or Opus) for every single turn in the system. Running an expensive reasoning model just to classify an email as "Spam / Not Spam" or extract a date from a string is economically wasteful.

The **Model Cascade and Routing pattern** matches the computational complexity of each turn to the most cost-effective model:
1. **Classifier Router (Upfront Triage):** A lightweight model (e.g. Claude 3.5 Haiku) inspects the incoming user request and routes it: simple queries go to direct templates or fast models; complex queries go to multi-turn agent planners.
2. **Escalation Cascade (Fallback on Failure):** The agent first attempts the step using a fast, economical model. If the output fails schema validation, raises an exception, or scores low on self-confidence, the runtime escalates the prompt to a frontier reasoning model.

```text
Incoming Request ──> [Haiku Router: Complexity Check]
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
      [Simple Query]                        [Complex Goal]
   Haiku resolves directly                Sonnet planner invoked
     Cost: $0.001 / task                   Cost: $0.05 / task
```

## See it

Implementing a model escalation cascade with schema validation fallback:

```python
def execute_with_cascade(client, prompt: str, validator_fn) -> str:
    # Tier 1: Fast & inexpensive model (Haiku)
    try:
        haiku_resp = client.messages.create(
            model="claude-3-5-haiku-20241022",
            max_tokens=500,
            messages=[{"role": "user", "content": prompt}]
        ).content[0].text
        
        if validator_fn(haiku_resp):
            return haiku_resp  # Success at 1/5th the cost!
    except Exception:
        pass  # Fall through to tier 2
        
    # Tier 2: Frontier reasoning model (Sonnet) when fast model fails validation
    sonnet_resp = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1000,
        messages=[{"role": "user", "content": prompt}]
    ).content[0].text
    return sonnet_resp

print("Model cascade routing pattern configured with automatic escalation.")
```

## Go deeper

In multi-agent systems, model routing can be applied per subagent role. For example, a Lead Orchestrator and Code Architect run on Sonnet 3.5, while peripheral workers like File Searchers, Log Greppers, and Syntax Checkers run on Haiku 3.5. This hybrid architecture delivers the reasoning quality of frontier models at a fraction of the monolithic cost.

> **Tip:** Keep routing heuristics deterministic where possible (e.g. keyword matching or regex checks) to route requests with zero LLM overhead.

## Watch out

- Cascading on tasks where the fast model succeeds only 10% of the time, adding unnecessary latency to 90% of requests.
- Using complex routing prompts that consume more tokens than the task itself.

## Remember

- Match the model tier to the cognitive difficulty of each specific step or subagent role.
- Use lightweight models (Haiku) for triage, extraction, and validation, reserving Sonnet/Opus for deep reasoning.
- Implement escalation cascades that fall back to frontier models only when lightweight models fail validation.
