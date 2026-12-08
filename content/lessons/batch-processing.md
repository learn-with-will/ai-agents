---
slug: batch-processing
title: "Batch processing"
topic: cost-and-speed
kind: task
summary: "Send work nobody is waiting for as a Message Batch at half price: build the requests, poll until it ends, and match each result by its custom_id."
goal: "Summarize the café's reviews overnight with the Message Batches API, collect the results by custom_id, and handle results that errored or expired."
requires: [agent-costs, cost-levers]
api: ["messages.batches.create", "messages.batches.results", "custom_id"]
aliases: [batch-api-processing]
tags: [cost, batches, async, python]
related: [cost-levers, prompt-caching, agent-costs, test-sets]
---
## Why you need it

> **Key idea:** if nobody is **waiting** for the answer, it shouldn't cost full price.

Every night the café wants a one-line summary and a label (positive, mixed, negative) for each of
yesterday's online reviews, ready for the owner in the morning. Nobody watches these requests run.
Sending them one by one, at the normal price, pays for speed nobody needs.

The **Message Batches API** is built for this. The docs: "The Batch API allows asynchronous
processing of large volumes of requests with a 50 percent discount on both input and output
tokens." Anthropic's cost guide calls it "the second-largest free lever after caching for unattended
agent work".

## How a batch works

> **Key idea:** you send many requests **together** and collect the answers later.

> **Message Batch:** a group of ordinary Messages requests sent together and processed
> asynchronously, at half the usual token price.

Three steps, from the batch processing page: you create a batch with your requests, then "poll for
the status of the batch and retrieve results when processing has ended for all requests." The limits
and timings, as of December 2026:

| Fact | Value |
|---|---|
| Size of one batch | up to 100,000 requests or 256 MB |
| Typical time | "most batches completing within 1 hour" |
| Latest | results after 24 hours at most |
| Results kept | 29 days |

Each request in a batch is a normal Messages request (model, system prompt, messages and so on) plus
a **`custom_id`** you choose, 1 to 64 characters. That id is how you match an answer to its question,
because the docs warn: "Batch results can be returned in any order".

## Sending the reviews

> **Key idea:** one request per review, each with the review's own id as **`custom_id`**.

```python
# cafe/review_batch.py (part 1 of 2)
import time
from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
from anthropic.types.messages.batch_create_params import Request
from cafe.order_assistant import client

INSTRUCTIONS = ("Summarize this Corner Café review in one sentence, then add one label: "
                "positive, mixed or negative.")


def submit(reviews: dict[str, str]) -> str:
    batch = client.messages.batches.create(requests=[
        Request(custom_id=review_id, params=MessageCreateParamsNonStreaming(
            model="claude-haiku-5-5", max_tokens=4000, system=INSTRUCTIONS,
            messages=[{"role": "user", "content": text}]))
        for review_id, text in reviews.items()])
    return batch.id
```

The reviews already have ids, so they become the `custom_id`s. The model is Claude Haiku 5.5:
high-volume work with outputs that are easy to check is where the cost guide suggests trying it
first (lesson 19.3). `max_tokens` leaves room for thinking, which counts toward it.

## Collecting the results

> **Key idea:** wait for **`ended`**, then read results by id, not by position.

A new batch has `processing_status` `"in_progress"`; when every request is done it becomes `"ended"`.
Then each request has one of four result types. From the docs:

| Result | Meaning |
|---|---|
| `succeeded` | the answer is there |
| `errored` | failed, not billed |
| `canceled` | you canceled it first, not billed |
| `expired` | not reached within 24 hours, not billed |

```python
# cafe/review_batch.py (part 2 of 2)
def collect(batch_id: str, wait_seconds: float = 300) -> dict[str, str]:
    while client.messages.batches.retrieve(batch_id).processing_status != "ended":
        time.sleep(wait_seconds)
    summaries: dict[str, str] = {}
    for item in client.messages.batches.results(batch_id):
        if item.result.type == "succeeded":
            blocks = item.result.message.content
            summaries[item.custom_id] = "".join(b.text for b in blocks if b.type == "text")
        else:  # errored, canceled or expired: not billed, try again tomorrow
            summaries[item.custom_id] = f"[{item.result.type}]"
    return summaries
```

`results()` streams the batch's result file, one result per line. Polling every five minutes is
plenty for a job that runs overnight; a scheduled job (lesson 20.3) could instead check once in the
morning.

## Try it

Submit three of yesterday's reviews and collect them:

```python
# try_reviews.py
from cafe.review_batch import collect, submit

REVIEWS = {
    "review-2026-12-07-01": "Best flat white in town, and the staff remembered my name.",
    "review-2026-12-07-02": "Lovely scones but we waited 20 minutes at lunchtime.",
    "review-2026-12-07-03": "Cold latte, and nobody said sorry.",
}
summaries = collect(submit(REVIEWS), wait_seconds=300)
for review_id in REVIEWS:  # match by custom_id, never by position
    print(f"{review_id}: {summaries[review_id]}")
```

The course ran this code against its stand-in, which plays the Batches API. The SDK's calls are
real: it created the batch, checked its status, then fetched the results. The stand-in returned the
results in reverse order on purpose, and the summaries are scripted:

```text
review-2026-12-07-01: A regular praises the flat white and friendly staff. positive
review-2026-12-07-02: Good scones, but a 20-minute wait at lunch. mixed
review-2026-12-07-03: A cold latte and no apology. negative
results arrived in this order: ['review-2026-12-07-03', 'review-2026-12-07-02', 'review-2026-12-07-01']
```

The last line comes from an extra check in the course's runner. The summaries still print in the
reviews' order, because the code looks each one up by its id.

## What batches don't suit

> **Key idea:** a batch suits **independent** requests; an agent loop isn't one.

Every request in a batch must be complete on its own. An agent's next step depends on the last
step's tool result, so you can't put a whole agent run in one batch. What fits are many separate
jobs: summaries, labels, eval runs (chapter 17) and overnight checks.

The cost guide also lists what doesn't combine with batches: "fast mode, message threads, or Claude
Managed Agents sessions". Prompt caching does combine, but "cache hits are provided on a best-effort
basis", because batch requests can run concurrently and in any order.

## Common mistakes

- **Matching results by position.** Results come back in any order; always use `custom_id`.
- **Batching what a person is waiting for.** Most batches finish within an hour, but you're promised
  only 24 hours. Keep interactive work on the normal API.
- **Ignoring non-succeeded results.** `errored` and `expired` requests aren't billed, but they're
  also not done; retry them.
- **Putting dependent steps in one batch.** Each request must stand alone; an agent loop can't.

## Recap

- The Message Batches API processes independent requests asynchronously at 50% off input and output.
- Each request carries a `custom_id` (1 to 64 characters) for matching its result.
- Poll until `processing_status` is `ended`, then read results; most finish within an hour, all within 24.
- Results are `succeeded`, `errored`, `canceled` or `expired`; only `succeeded` ones are billed.
- Batches suit separate jobs like the café's review summaries, not agent loops.

**You now know how to pay half for work nobody is waiting for.** Next, lesson 19.5 goes the other
way: making the waiting shorter for people who are watching.
