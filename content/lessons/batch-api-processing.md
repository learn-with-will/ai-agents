---
slug: batch-api-processing
title: "Asynchronous Processing with the Batch API"
topic: cost-and-scale
kind: technique
summary: "Cut costs by 50% on non-interactive agent evaluations and offline background tasks using asynchronous batch processing APIs."
tags: [batch-api, async, cost, scale]
related: [agent-economics, cost-reduction-levers, prompt-caching-mechanics]
---
> **In one line:** Submit non-interactive agent workloads and evaluation suites to the Message Batches API to receive a guaranteed 50% cost discount.

## The idea

Not every agent workload requires real-time synchronous interaction. While interactive customer-facing agents demand sub-second latency, many operational workloads can run asynchronously:
- Running nightly benchmark evaluation suites across 500 test cases.
- Processing bulk document migrations or historical ticket classifications.
- Offline data enrichment and synthetic training data generation.

Frontier providers provide **Message Batches APIs** specifically for asynchronous workloads. You submit a batch of up to 10,000 requests in a single API call. The provider schedules execution across excess data center capacity and returns results within 24 hours.

In exchange for asynchronous turnaround, you receive a flat **50% discount on all input and output tokens**.

| Feature | Standard Synchronous API | Message Batches API |
|---|---|---|
| **Token Cost** | 100% standard rate | 50% flat discount on all tokens |
| **Response Latency** | Immediate (seconds) | Asynchronous (typically minutes to hours) |
| **Rate Limit Impact** | Deducts from real-time TPM / RPM quotas | Separate, dedicated batch throughput quotas |
| **Ideal Workloads** | Real-time chat, interactive coding | Regression evals, bulk data parsing, nightly jobs |

## See it

Submitting an asynchronous batch job using the Anthropic Python SDK:

```python
import anthropic

client = anthropic.Anthropic()

requests = [
    anthropic.types.message_create_params.MessageCreateParamsNonStreaming(
        custom_id=f"eval-case-{i}",
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[{"role": "user", "content": f"Analyze telemetry log #{i}"}]
    )
    for i in range(10)
]

# Submit batch to Anthropic Message Batches API
batch = client.messages.batches.create(requests=requests)
print(f"Batch created successfully. ID: {batch.id} | Status: {batch.processing_status}")

# In background worker: poll status until 'ended', then retrieve results
# results = client.messages.batches.results(batch.id)
```

## Go deeper

Beyond the 50% price discount, the Batch API provides a major operational advantage: **rate limit isolation**. Running a 500-case evaluation suite on the synchronous API frequently exhausts your production organization's Requests Per Minute (RPM) and Tokens Per Minute (TPM) limits, causing HTTP 429 rate limit outages for live users. The Batch API runs against separate dedicated quotas, ensuring developer testing never disrupts production traffic.

> **Tip:** Combine prompt caching with the Batch API. When you submit 5,000 batch requests sharing the same system prompt, you stack the 50% batch discount on top of prompt caching savings.

## Watch out

- Using the Batch API for workloads where downstream processes or users expect answers within seconds.
- Forgetting to handle individual item error statuses within the completed batch payload.

## Remember

- The Message Batches API provides an immediate 50% discount on all input and output tokens.
- Use batch processing for offline evaluations, bulk data ingestion, and nightly backfill jobs.
- Batch requests utilize separate quotas, shielding real-time production traffic from rate limit contention.
