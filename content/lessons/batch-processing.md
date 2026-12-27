---
slug: batch-processing
title: "Batch processing"
topic: cost-and-speed
kind: task
summary: "Send work that nobody is waiting for as a batch at half price: submit many requests, wait, and match each answer to its question."
goal: "Send the café's reviews as a batch to a provider, collect the answers by name, and decide which jobs suit a batch."
requires: [agent-costs, cost-levers]
youtube: TFdr2qdM4rI
youtubeLength: "2:27"
api: ["batches.create", "custom_id"]
aliases: [batch-api-processing]
tags: [cost, batches, reviews, python]
related: [cost-levers, prompt-caching, agent-costs, test-sets]
---
## Why you need it

Every night, the café wants a one-line summary and a label for each of yesterday's reviews. Nobody watches these requests run. At the normal price, the café pays for speed that it doesn't need.

> **Batch API:** a service that takes many independent requests at once, works through them within a day, and charges less.

## What the providers offer

All three hosted providers charge half the normal price and aim to finish within 24 hours. Often it's much faster:

| Provider | Documentation |
|---|---|
| Gemini | [Batch API](https://ai.google.dev/gemini-api/docs/batch-api) |
| OpenAI | [Batch API](https://developers.openai.com/api/docs/guides/batch) |
| Claude | [Message Batches API](https://platform.claude.com/docs/en/build-with-claude/batch-processing) |

Ollama has nothing like it. With a local model, you just run a loop at night.

It works the same way everywhere. You send a list of requests, ask from time to time whether the job is done, and collect the results. Each request has a name of your own, so that you can match the answer to the question. That matters, because at OpenAI and Claude the answers can arrive in any order.

## The reviews as a batch

Three reviews and the instructions:

```python
# cafe/batch_jobs.py
INSTRUCTIONS = ("Summarise this café review in one sentence, then add one label: "
                "positive, mixed or negative.")
REVIEWS = {
    "review-01": "Best flat white in town, and the staff remembered my name.",
    "review-02": "Lovely scones but we waited 20 minutes at lunchtime.",
    "review-03": "Cold latte, and nobody said sorry.",
}
```

Pick your provider:

```python
# cafe/batch_gemini.py
import time
from google import genai
from google.genai import types
from cafe.batch_jobs import INSTRUCTIONS, REVIEWS

client = genai.Client()
ids = list(REVIEWS)
job = client.batches.create(model="gemini-3.5-flash-lite", src=[
    types.InlinedRequest(contents=text, config=types.GenerateContentConfig(
        system_instruction=INSTRUCTIONS), metadata={"id": review_id})
    for review_id, text in REVIEWS.items()])
while job.name and not job.done:
    time.sleep(300)
    job = client.batches.get(name=job.name)
answers = (job.dest and job.dest.inlined_responses) or []
for review_id, answer in zip(ids, answers):  # inline answers keep the order of the requests
    print(review_id, answer.response.text if answer.response else answer.error)
```

```python
# cafe/batch_openai.py
import json
import time
from openai import OpenAI
from cafe.batch_jobs import INSTRUCTIONS, REVIEWS

client = OpenAI()
lines = [json.dumps({"custom_id": review_id, "method": "POST", "url": "/v1/responses", "body": {
    "model": "gpt-6-luna", "instructions": INSTRUCTIONS, "input": text}})
    for review_id, text in REVIEWS.items()]
upload = client.files.create(file=("reviews.jsonl", "\n".join(lines).encode()), purpose="batch")
batch = client.batches.create(input_file_id=upload.id, endpoint="/v1/responses",
                              completion_window="24h")
while batch.status not in ("completed", "failed", "expired", "cancelled"):
    time.sleep(300)
    batch = client.batches.retrieve(batch.id)
if batch.output_file_id:
    for line in client.files.content(batch.output_file_id).text.splitlines():
        result = json.loads(line)  # results can arrive in any order
        items = result["response"]["body"]["output"]
        text = [p["text"] for i in items if i["type"] == "message" for p in i["content"]]
        print(result["custom_id"], *text)
```

```python
# cafe/batch_claude.py
import time
import anthropic
from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
from anthropic.types.messages.batch_create_params import Request
from cafe.batch_jobs import INSTRUCTIONS, REVIEWS

client = anthropic.Anthropic()
batch = client.messages.batches.create(requests=[
    Request(custom_id=review_id, params=MessageCreateParamsNonStreaming(
        model="claude-haiku-5-5", max_tokens=4000, system=INSTRUCTIONS,
        messages=[{"role": "user", "content": text}]))
    for review_id, text in REVIEWS.items()])
while batch.processing_status != "ended":
    time.sleep(300)
    batch = client.messages.batches.retrieve(batch.id)
for item in client.messages.batches.results(batch.id):  # results can arrive in any order
    if item.result.type == "succeeded":
        blocks = item.result.message.content
        print(item.custom_id, "".join(b.text for b in blocks if b.type == "text"))
    else:
        print(item.custom_id, "not done:", item.result.type)
```

- All of them use a small model, because the job is easy and there is a lot of it.
- OpenAI takes the requests as a file with one JSON object per line.
- Asking every five minutes is enough. Instead of waiting in a loop, a real program could check once in the morning.
- A job can finish while single requests in it have failed. Look at each result, and try the failed ones again.

We checked this code against the providers' packages and documentation but didn't start a batch, because that costs money.

## Try it

If you have a key and a few cents to spend, run the script for your provider. With Ollama, write the simple version: go through `REVIEWS`, call `complete(text, INSTRUCTIONS)` from lesson 13.1 for each and print the result.

## What doesn't fit

A batch suits requests that don't depend on each other. An agent's next step depends on the last tool result, so you can't put a whole agent run into one batch. Good candidates are summaries, labels, translations and the judge from lesson 17.4.

Nor does it suit anything that a person is waiting for. "Usually within an hour" isn't a promise.

## Common mistakes

- Matching answers by their position. Use the name you gave each request.
- Taking a finished job as proof that every request worked.
- Putting steps that depend on each other into one batch.
- Using it for a chat.

## Recap

- A batch processes independent requests within a day, at half the price.
- Gemini, OpenAI and Claude all offer it, with different code and the same steps.
- Give each request a name, and match the answers by it.
- Check each result, because single requests can fail.
- Agent loops and live chats don't fit.

Next, lesson 19.5 makes waiting feel shorter.
