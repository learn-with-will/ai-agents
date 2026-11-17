---
slug: loop-limits-and-guardrails
title: "Iteration Limits, Timeouts, and Runaway Breakers"
topic: tools-and-loop
kind: pitfall
summary: "Protect against infinite loops and runaway API bills by enforcing hard step counters, wall-clock timeouts, and token budgets."
tags: [agent-loop, guardrails, safety, cost]
related: [building-the-while-loop, parallel-tool-calls, sdk-tool-runner]
---
> **In one line:** Guard against infinite loops and runaway expenses by enforcing maximum iteration counts, token spend ceilings, and wall-clock timeouts.

## The idea

An unconstrained agent while loop is an operational hazard. If a tool fails repeatedly or the model enters a circular reasoning trap, an agent will continue looping until it exhausts your API balance or crashes your hosting infrastructure.

Production agent loops must be constrained by three independent circuit breakers:
1. **Iteration Limit (Step Count):** A hard cap on loop iterations (typically 10–25 steps depending on task scope).
2. **Wall-Clock Timeout:** An absolute time ceiling (e.g. 60–120 seconds) enforced by the runtime.
3. **Cumulative Token Budget:** Tracking aggregate input and output tokens consumed across all turns, halting if spend exceeds a defined dollar threshold.

| Guardrail Circuit Breaker | Failure Mode Protected | Recommended Production Value |
|---|---|---|
| **Max Steps** | Circular reasoning, stuck loops | 10–20 iterations |
| **Timeout Deadline** | Network hung connections, slow tools | 60–180 seconds |
| **Max Token Budget** | Context explosion, cost runaway | 50,000–100,000 tokens |
| **Tool Repetition Breaker** | Identical tool call repeated in a loop | Alert after 3 identical calls |

## See it

Implementing a hardened agent loop with triple circuit breakers:

```python
import time

def run_guarded_loop(client, goal: str, tools: list, max_steps=10, timeout_sec=60):
    messages = [{"role": "user", "content": goal}]
    start_time = time.time()
    
    for step in range(max_steps):
        if time.time() - start_time > timeout_sec:
            raise TimeoutError("Agent exceeded wall-clock execution deadline.")
            
        resp = client.messages.create(
            model="claude-opus-5",
            max_tokens=2048,
            tools=tools,
            messages=messages
        )
        if resp.stop_reason == "end_turn":
            return resp.content[0].text
            
        execute_and_append_tools(resp, messages)
        
    raise RuntimeError("Agent reached maximum step limit without resolving task.")
```

## Go deeper

Another common runaway mode is **tool flapping**: the agent calls Tool A, Tool A returns an error, the agent calls Tool B, Tool B fails, and the agent calls Tool A again with the exact same arguments. Detect this by hashing tool names and inputs, raising an alert if an identical call appears more than twice in the transcript.

> **Tip:** Log every circuit breaker trip as a high-priority telemetry event. Frequent iteration limit timeouts indicate ambiguous system prompts or missing tool capabilities.

## Watch out

- Relying solely on model self-termination without programmatic step caps.
- Setting token budget caps so low that complex multi-turn research tasks cannot legitimately complete.

## Remember

- Every autonomous agent loop must enforce hard iteration caps, timeouts, and token budgets.
- Check cumulative token consumption on every turn to prevent runaway API billing.
- Detect tool flapping early by monitoring for duplicate tool invocations with identical parameters.
