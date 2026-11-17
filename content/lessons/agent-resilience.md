---
slug: agent-resilience
title: "Agent Resilience and Fault Tolerance"
topic: production-and-capstone
kind: technique
summary: "Build fault-tolerant agent execution loops using timeouts, jittered exponential backoff, circuit breakers, and idempotent tool executions."
tags: [resilience, production, fault-tolerance, retries]
related: [state-persistence-and-sessions, deployment-topologies, concurrency-and-rate-limits]
---
> **In one line:** Build fault-tolerant production agents by wrapping external calls in timeouts, exponential backoff, circuit breakers, and idempotent mutations.

## The idea

In a production environment, everything that can fail will fail: model API providers experience intermittent 503 gateway outages, external web tools timeout, third-party APIs return malformed JSON, and network connections drop.

If an agent crashes on step 8 of a 10-step mission, discarding all progress frustrates users and wastes token budgets. Making agents resilient requires four engineering safety nets:
1. **Strict Per-Call Timeouts:** Never allow a tool invocation or model API call to hang indefinitely. Enforce strict timeouts (e.g. 10s for tools, 30s for completions).
2. **Jittered Backoff Retries:** Automatically retry transient network failures and HTTP 5xx errors with exponential delay, avoiding instant hammer loops.
3. **Tool Circuit Breakers:** If an external tool (e.g. search API) fails 3 consecutive times, trip the circuit breaker and return an informative error message so the model can choose an alternative tool.
4. **Idempotency Keys:** Ensure that tools performing mutations (charging cards, creating tickets, deploying code) accept unique idempotency keys so network retries never duplicate real-world side effects.

| Resilience Pattern | Failure Mode Prevented | Implementation Layer |
|---|---|---|
| **Per-Step Timeout** | Agent hanging forever on unresponsive tool | Tool execution harness |
| **Circuit Breaker** | Cascading failure when a downstream microservice is down | API client wrapper |
| **Idempotency Key** | Double-charging customers during retry loops | Database / API headers |
| **Graceful Degradation** | Complete crash when secondary features fail | Fallback logic |

## See it

Wrapping tool execution in a resilient circuit breaker in Python:

```python
class ToolCircuitBreaker:
    def __init__(self, threshold: int = 3):
        self.threshold = threshold
        self.failures = 0
        self.state = "CLOSED"

    def execute(self, tool_fn, *args, **kwargs):
        if self.state == "OPEN":
            raise RuntimeError("Circuit breaker OPEN. Downstream service offline.")
        try:
            res = tool_fn(*args, **kwargs)
            self.failures, self.state = 0, "CLOSED"
            return res
        except Exception as e:
            self.failures += 1
            if self.failures >= self.threshold:
                self.state = "OPEN"
            raise e
```

## Go deeper

Resilience also requires graceful degradation: if an optional search tool becomes completely unavailable, the agent runtime should not throw an unhandled crash. Instead, it should return an informative `tool_result` indicating that the service is offline, prompting the model to explain the limitation to the user or attempt an alternate strategy.

> **Tip:** Pass an `idempotency_key` (such as a UUID generated at the start of the task) to all write tools so that retried calls are safely deduplicated by backend services.

## Watch out

- Using infinite retries on unrecoverable client errors (like HTTP 400 Bad Request or authentication failures).
- Allowing retried write actions to execute multiple times, creating duplicate database records.

## Remember

- Wrap every external model call and tool invocation in strict timeouts and jittered exponential backoff.
- Deploy circuit breakers to prevent failing downstream dependencies from halting the entire agent loop.
- Use idempotency keys on all destructive or mutating tools to prevent duplicate real-world side effects.
