---
slug: production-telemetry
title: "Production Telemetry and Health Dashboards"
topic: evals-and-observability
kind: technique
summary: "Aggregate runtime metrics across millions of agent runs using correlation IDs, token counters, latency percentiles, and error rate monitors."
tags: [observability, telemetry, metrics, production]
related: [structured-trace-anatomy, debugging-agent-failures, concurrency-and-rate-limits]
---
> **In one line:** Monitor production agent fleets using aggregated telemetry: track token burn rates, latency percentiles, tool failure spikes, and completion rates in real time.

## The idea

Individual traces help you debug a single failed run; **aggregated telemetry** tells you whether your entire production fleet is healthy, degrading, or burning through budget.

Operating autonomous agents at scale requires tracking four core telemetry pillars:
1. **Financial Metrics (Burn Rate):** Input, output, and cached tokens consumed per minute, hour, and day, broken down by model family and customer tier.
2. **Latency Percentiles (p50, p90, p99):** Time-to-First-Token (TTFT), total loop execution duration, and per-tool execution latency.
3. **Operational Error Rates:** 429 rate limit triggers, API connection timeouts, JSON schema parse errors, and tool execution exceptions.
4. **Task Success Ratios:** Percentage of user sessions ending with explicit user approval, positive thumbs-up feedback, or successful task resolution.

| Health Signal | Normal Baseline | Alarm Threshold | Likely Root Cause |
|---|---|---|---|
| **Average Turns per Task** | 3.2 turns | > 8.0 turns | Agents trapped in retry loops or analysis paralysis |
| **Tool Error Rate** | < 2% | > 10% | Third-party API outage or breaking schema change |
| **Cache Hit Ratio** | > 80% | < 30% | Dynamic timestamps placed ahead of static prompt prefixes |
| **p95 Latency** | 4.5 seconds | > 25 seconds | Provider queuing or runaway token generation |

## See it

Emitting structured telemetry metrics using standard dimensional tags:

```python
import time

def emit_telemetry_event(telemetry_client, run_id: str, metrics: dict):
    # Emitting metrics to Prometheus / Datadog with dimensional tags
    telemetry_client.record_histogram(
        name="agent.task.duration_seconds",
        value=metrics["duration_seconds"],
        tags={"model": metrics["model"], "status": metrics["status"]}
    )
    telemetry_client.record_counter(
        name="agent.tokens.total",
        value=metrics["input_tokens"] + metrics["output_tokens"],
        tags={"model": metrics["model"], "type": "total_tokens"}
    )
    telemetry_client.record_counter(
        name="agent.tools.errors",
        value=metrics["tool_errors"],
        tags={"model": metrics["model"]}
    )

print("Telemetry event logger initialized for production fleet monitoring.")
```

## Go deeper

Production telemetry relies on correlation IDs. Every incoming user interaction generates a `correlation_id` that is propagated through HTTP headers into background job queues, subagents, and third-party webhooks. When an alert fires indicating a sudden spike in p99 latency, engineers filter traces by `correlation_id` to immediately see whether the latency stems from model generation or backend database deadlocks.

> **Tip:** Set automated alerting thresholds on **tokens per completed task**; a sudden 50% increase is the earliest leading indicator that an agent has begun looping.

## Watch out

- Alerting only on HTTP 500 status codes; agents often fail silently while returning HTTP 200 with text apologies.
- Failing to track prompt cache hit ratios, leading to unexpected 10x spikes in monthly API bills.

## Remember

- Aggregated telemetry monitors fleet health across financial burn, latency percentiles, and error rates.
- Correlate events across distributed agent services using unified correlation IDs.
- Watch average turns per task and cache hit ratios as leading indicators of agent degradation.
