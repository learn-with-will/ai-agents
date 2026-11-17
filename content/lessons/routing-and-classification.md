---
slug: routing-and-classification
title: "Intelligent Routing and Request Classification"
topic: workflows-and-multi-agent
kind: pattern
summary: "Route incoming requests to specialized prompts, specialized models, or deterministic tools using fast intent classification."
tags: [workflows, routing, classification, architecture]
related: [prompt-chaining, orchestrator-workers, evaluator-optimizer]
---
> **In one line:** Routing classifies incoming inputs and directs them to specialized downstream prompts, models, or workflows.

## The idea

A single general-purpose agent prompt loaded with 30 tools and a 4,000-word instruction manual performs worse than several small, specialized prompts. The model's attention is divided across too many competing instructions.

The **Routing Pattern** places a fast, focused **Router** at the front door of your system:
1. **Analyze:** Ingest the raw user request.
2. **Classify:** Determine the specific intent category (e.g. `billing_issue`, `bug_report`, `feature_request`).
3. **Dispatch:** Route the payload to a specialized sub-workflow equipped with *only* the specific tools and prompt instructions required for that category.

| Architectural Pattern | Tool Count per Prompt | System Prompt Length | Classification Accuracy |
|---|---|---|---|
| **Monolithic Agent** | 25 tools | 3,500 words | 72% tool selection accuracy |
| **Routed System** | 3–5 tools per route | 400 words per route | 96% tool selection accuracy |

## See it

Implementing an intent router with constrained JSON output:

```python
ROUTER_PROMPT = '''Classify the incoming customer ticket into exactly one route:
- BILLING: Invoices, credit cards, subscription upgrades.
- TECHNICAL: API errors, bug reports, system timeouts.
- GENERAL: Sales inquiries, partnership requests.

Respond with JSON: {"route": "BILLING" | "TECHNICAL" | "GENERAL"}
'''

def route_and_dispatch(client, user_query: str) -> str:
    # Fast classification with lightweight model
    route_resp = client.messages.create(
        model="claude-haiku-4-5",
        max_tokens=100,
        system=ROUTER_PROMPT,
        messages=[{"role": "user", "content": user_query}]
    )
    decision = json.loads(route_resp.content[0].text)["route"]
    
    # Dispatch to dedicated specialized handler
    if decision == "BILLING":
        return run_billing_specialist(client, user_query)
    elif decision == "TECHNICAL":
        return run_tech_debug_specialist(client, user_query)
    else:
        return run_general_support(client, user_query)
```

## Go deeper

Routers do not just route to different prompts; they can route to completely different **models**. A simple factual FAQ query can be routed to a small, instantaneous model, while a complex code refactoring request routes to Claude Opus 5. This dynamic model tiering maximizes intelligence while slashing operating expense.

> **Tip:** If a request is ambiguous or touches multiple categories, have the router return a secondary fallback route or escalate to a clarifying user question.

## Watch out

- Using a slow, heavy model for the router; routing must be instantaneous (< 500ms) to avoid adding user-perceived lag.
- Creating 50 micro-routes that are nearly indistinguishable; keep route categories coarse and distinct (3–7 routes).

## Remember

- Routing classifies incoming queries and dispatches them to specialized handlers.
- Smaller, specialized prompts with 3–5 tools radically outperform monolithic prompts with 30 tools.
- Use fast, economical models for the routing classifier to keep latency low.
