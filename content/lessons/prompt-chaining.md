---
slug: prompt-chaining
title: "Prompt Chaining: Sequential Workflow Pipelines"
topic: workflows-and-multi-agent
kind: pattern
summary: "Chain multiple focused model calls into deterministic sequential pipelines, passing structured artifacts between specialized stages."
tags: [workflows, chaining, pipelines, architecture]
related: [routing-and-classification, orchestrator-workers, evaluator-optimizer]
---
> **In one line:** Prompt chaining decomposes a multi-stage problem into sequential, focused LLM calls where each step validates and transforms data for the next.

## The idea

Attempting to solve an entire complex task in a single monolithic prompt is a classic anti-pattern: "Read this customer email, verify account status, check our return policy, calculate refund amount, format response, and output JSON." Asking one prompt to do everything results in missed requirements and hallucinated rules.

**Prompt Chaining** breaks the task into a deterministic linear pipeline of modular LLM calls:
1. **Step 1 (Extract):** Extract structured entity details (order ID, complaint type).
2. **Step 2 (Validate):** Validate whether the request complies with business policy.
3. **Step 3 (Draft):** Draft the tailored customer response based strictly on Step 2's validation result.

| Architecture | Failure Surface | Testing & Debugging | Cost Control |
|---|---|---|---|
| **Monolithic Prompt** | Entire prompt fails unpredictably | Impossible to isolate errors | High variance |
| **Prompt Chain** | Failures isolated to individual step | Each step unit-testable independently | Highly predictable |

## See it

A 2-stage prompt chain implemented in Python:

```python
def process_refund_chain(client, raw_email: str) -> dict:
    # Stage 1: Extraction & Classification
    stage1_prompt = f"Extract order_id and return_reason as JSON from:\n{raw_email}"
    resp1 = client.messages.create(
        model="claude-haiku-4-5", # Use cheap/fast model for extraction
        max_tokens=300,
        messages=[{"role": "user", "content": stage1_prompt}]
    )
    extracted = json.loads(resp1.content[0].text)
    
    # Programmatic gate between stages
    if not extracted.get("order_id"):
        return {"status": "REJECTED", "message": "Missing order ID."}
        
    # Stage 2: Policy Compliance & Drafting
    stage2_prompt = f"Customer claims: {extracted['return_reason']}. Draft polite return authorization."
    resp2 = client.messages.create(
        model="claude-opus-5", # Use flagship model for customer-facing prose
        max_tokens=800,
        messages=[{"role": "user", "content": stage2_prompt}]
    )
    return {"status": "APPROVED", "reply": resp2.content[0].text}
```

## Go deeper

Prompt chaining allows **heterogeneous model selection**. Notice in the example above: Stage 1 (structured extraction) runs on the lightning-fast, ultra-cheap **Claude Haiku 4.5**. Stage 2 (sensitive customer-facing writing) runs on the flagship **Claude Opus 5**. This cuts pipeline costs by 70% while improving reliability.

> **Tip:** Insert deterministic Python validation gates between chain links. Never pass unvalidated data from Stage 1 directly into Stage 2.

## Watch out

- Chaining 10 prompts together sequentially when latency is critical; sequential chains accumulate round-trip network delays.
- Allowing errors in Step 1 to cascade silently through downstream stages without intermediate assertion checks.

## Remember

- Prompt chaining divides complex multi-step tasks into a sequence of focused LLM calls.
- Programmatic validation gates between stages isolate and prevent cascading failures.
- Assign different models across stages (e.g. Haiku for extraction, Opus for synthesis) to optimize cost.
