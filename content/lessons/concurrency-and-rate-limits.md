---
slug: concurrency-and-rate-limits
title: "Concurrency Management and Rate Limits"
topic: cost-and-scale
kind: technique
summary: "Handle API rate limits, TPM and RPM quotas, and concurrent execution using token-bucket rate limiters and exponential backoff."
tags: [concurrency, rate-limits, quotas, backoff]
related: [agent-resilience, production-telemetry, streaming-for-agents]
---
> **In one line:** Safeguard production agent fleets against HTTP 429 rate limit outages using token-bucket rate limiters and jittered exponential backoff.

## The idea

Frontier model providers enforce strict capacity limits on API organizations across two dimensions:
1. **Requests Per Minute (RPM):** The total number of individual HTTP calls allowed within a 60-second window.
2. **Tokens Per Minute (TPM):** The total sum of input and output tokens processed across all concurrent requests within 60 seconds.

In an agent architecture with parallel subagents or asynchronous worker swarms, a single complex user request can easily trigger 15 concurrent LLM calls. If 10 users hit your system simultaneously, the fleet fires 150 concurrent requests containing 300,000 tokens, instantly breaching your organization's TPM quota and throwing `HTTP 429: Too Many Requests` exceptions.

Handling scale requires implementing client-side rate limiting and resilient backoff algorithms.

| Mechanism | Purpose | Failure Mode If Omitted |
|---|---|---|
| **Client Token Bucket** | Smooths burst traffic to stay under TPM/RPM limits | Spikes trigger immediate provider 429 errors |
| **Exponential Backoff** | Backs off progressively when rate-limited | Immediate retries hammer provider and deepen lockouts |
| **Full Jitter** | Randomizes retry intervals across concurrent workers | Retrying workers hit provider simultaneously (thundering herd) |

## See it

Implementing exponential backoff with full jitter in Python:

```python
import random
import time

def call_with_backoff(api_fn, max_retries: int = 5, base_delay: float = 1.0, max_delay: float = 60.0):
    retries = 0
    while True:
        try:
            return api_fn()
        except Exception as e:
            if "429" not in str(e) or retries >= max_retries:
                raise e
            # Full Jitter formula: sleep = uniform(0, min(max_delay, base * 2^retries))
            sleep_limit = min(max_delay, base_delay * (2 ** retries))
            sleep_time = random.uniform(0, sleep_limit)
            print(f"Rate limited (429). Retrying in {sleep_time:.2f}s...")
            time.sleep(sleep_time)
            retries += 1

print("Configured jittered exponential backoff rate limit handler.")
```

## Go deeper

Always measure and profile where tokens and latency go before optimizing. A common mistake is optimizing the easiest thing to tweak (like stripping a few words from a prompt) rather than addressing the largest real bottleneck (like uncontrolled concurrent subagent fan-outs). Profiling your system under realistic concurrency loads reveals the exact token-bucket parameters needed to run at peak throughput without tripping provider quotas.

> **Tip:** Inspect the `retry-after` header returned in HTTP 429 responses; providers often indicate the exact number of seconds you must wait before retrying.

## Watch out

- Retrying immediately in a tight while-loop without sleep intervals, ensuring permanent 429 lockouts.
- Using deterministic retry intervals across 50 worker processes, causing a synchronized "thundering herd" wave.

## Remember

- Model providers enforce strict Requests Per Minute (RPM) and Tokens Per Minute (TPM) limits.
- Implement client-side rate limiters to smooth burst traffic before it hits the provider.
- Use exponential backoff with full jitter to avoid the thundering herd problem when retrying 429 errors.
