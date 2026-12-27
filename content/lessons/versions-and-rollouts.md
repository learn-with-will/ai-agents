---
slug: versions-and-rollouts
title: "Versions and rollouts"
topic: deployment
kind: concept
summary: "Change an agent safely: name every version, watch for retired models, test with evals, and give a new version to a few customers first."
goal: "Say what makes a version of an agent, find out when a model will be retired, and release a change to a few customers with a way back."
requires: [sessions-and-state, agent-evals]
youtube: ejwE1ODz8hA
youtubeLength: "2:40"
aliases: [versioning-and-rollouts]
tags: [deployment, versions, rollouts, models]
related: [agent-evals, production-monitoring, managed-agents, model-choice]
api: ["version_for()"]
---
## Why you need it

The owner wants the assistant to offer a pastry with every coffee. That is one new sentence in the instructions. It could also make the assistant push pastries on people who said "just a tea". With agents, a small change can have large effects, and you can't see them by reading the change.

So you need to know which version a customer talked to, test a change before everybody gets it, and be able to go back.

## What makes a version

An agent's behavior comes from four things:

- the model and its settings;
- the instructions, including the examples;
- the tools and their descriptions;
- your code around them, such as limits and checks.

If any of them changes, you have a new version. Give it a name, keep all four under version control, and record the name with every trace and every saved session.

## Models change too

Lesson 2.4 recommended fixed model versions. Even those don't last. Providers retire old models, and then requests to them fail. They announce the dates in advance:

| Provider | Where to look |
|---|---|
| Gemini | [Deprecations](https://ai.google.dev/gemini-api/docs/deprecations) |
| OpenAI | [Deprecations](https://developers.openai.com/api/docs/deprecations) |
| Claude | [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |

Put a reminder in your calendar to look at the page of your provider, for example every three months.

This course is an example of how fast this goes. Its earlier version named a provider's current models in a table. Two of the four names were out of date within weeks. That is why the model names now stand in a few dated tables and in one file of code.

A model on your own computer doesn't change until you download another one. Your tests are still needed when you do.

## Test first

Run the evals from chapter 17 on the new version and compare it with the current one: the success rate, the failed cases, the steps and the cost. A new model isn't better at everything. It may solve harder tasks and ignore a rule that the old one followed.

## Then a few customers

> **Canary release:** giving a new version to a small share of users first, and to everyone only if it does well.

```python
# cafe/versions.py
import hashlib

VERSIONS = {
    "v7": {"model": "gpt-6.2-sol", "prompt": "prompts/order-assistant-v7.md"},
    "v8": {"model": "gpt-6.2-sol", "prompt": "prompts/order-assistant-v8.md"},
}
STABLE, CANARY = "v7", "v8"
CANARY_SHARE = 0.10  # one customer in ten gets the new version


def version_for(customer_id: str) -> str:
    digest = hashlib.sha256(customer_id.encode()).digest()
    slot = int.from_bytes(digest[:4], "big") / 2**32  # from 0 to 1, fixed for each customer
    return CANARY if slot < CANARY_SHARE else STABLE
```

`version_for` turns the customer's number into a value between 0 and 1. The same customer always gets the same version, so a conversation doesn't change in the middle.

Compare both groups with the numbers from lesson 18.3. If the new version does as well or better, raise its share in steps. If not, set the share to 0. That is your way back, and it takes one line.

## Try it

```python
# try_versions.py
from collections import Counter
from cafe.versions import version_for

customers = [f"cust-{n:04}" for n in range(1000)]
print(Counter(version_for(c) for c in customers))
print({version_for("cust-0042") for _ in range(100)})
```

```text
Counter({'v7': 886, 'v8': 114})
{'v8'}
```

About one in ten of a thousand made-up customers gets the new version. Customer 42 is one of them, on every one of a hundred calls.

With 114 customers, small differences between the groups can be chance. Wait until enough people have used the new version before you decide.

## Open conversations

Sessions that started with the old version should end with it. Record the version in the session and load the matching instructions and tools when it continues. Otherwise the model suddenly has other tools than the conversation shows, and newer models may reject their earlier reasoning (lesson 8.3).

## Common mistakes

- Changing the instructions directly in the running system.
- Changing the model and the instructions at the same time.
- Not recording the version with each run.
- Hearing about a retired model from an error message.
- Deleting the old version too early.

## Recap

- A version is the model, the instructions, the tools and the code together.
- Models get retired, so check your provider's page regularly.
- Test a new version with your evals, and then give it to a few customers.
- Assign versions by customer, so that nobody switches in the middle.
- Record the version everywhere, and keep the way back open.

Next, chapter 21 builds the last agent of this course.
