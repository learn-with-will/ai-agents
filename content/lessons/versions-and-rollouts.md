---
slug: versions-and-rollouts
title: "Versions and rollouts"
topic: deployment
kind: concept
summary: "Change an agent safely: pinned model IDs, versioned prompts, model deprecation dates, evals as a release gate, and a canary rollout you can roll back."
goal: "Explain what makes an agent version, read the model lifecycle, and roll out a new version to a small share of customers with an eval gate and a way back."
requires: [sessions-and-state, agent-evals]
aliases: [versioning-and-rollouts]
tags: [deployment, versions, rollouts, models]
related: [agent-evals, production-monitoring, managed-agents, models-and-effort]
---
## Why you need it

> **Key idea:** a small change to an agent can change its **behaviour** a lot.

The owner wants the order assistant to suggest a pastry with every coffee. It's one new line in the
system prompt. But that line could also make the assistant push pastries on customers who said "just
a tea", or add a croissant nobody asked for. In ordinary software a small edit has a small effect;
with agents, Anthropic's multi-agent post warns, "minor changes cascade into large behavioral
changes".

So the café needs to know exactly which version of the agent each customer talked to, test a change
before everyone sees it, and switch back fast if it goes wrong.

## What makes a version

> **Key idea:** an agent version is **model + prompt + tools + settings**, all pinned.

The order assistant's behaviour comes from four things: the model ID, the system prompt (with its
examples), the tool definitions, and settings such as effort and limits. Change any one, and you
have a new version. Give each combination a name, keep the prompt and tool files under version
control (Git), and write the version name into every log line and saved session (lesson 20.5).

When something goes wrong at 12:15, the first question is "which version was that?". If the logs
can't answer it, nothing else can.

## Pinned model IDs

> **Key idea:** a Claude model ID **never** changes under you; moving to a new model is your decision.

The models overview says: "Every Claude model ID is a pinned snapshot, including the dateless IDs
used from the 4.6 generation on." So `claude-opus-5-5` today and `claude-opus-5-5` next year are the
same model. Anthropic doesn't swap a newer model in behind an ID you already use. That's what lets you
test a model once and trust the result.

What does happen is that models get old. The deprecations page describes four stages:

| Stage | What it means |
|---|---|
| Active | supported and recommended |
| Legacy | no more updates; may be deprecated later |
| Deprecated | still works, has a replacement and a retirement date |
| Retired | requests fail |

On the Claude API a retired model returns a 404 `not_found_error`, the error from lesson 2.5. The
page lists the dates. For example, as of December 2026 Claude Opus 4.5 was deprecated on 23 November
2026 and retires on 22 January 2027, while `claude-opus-5-5` is active, with retirement "Not sooner
than September 22, 2027". Anthropic announces retirements on that page and emails customers using
the model on the Claude API.

The page's advice is the plan: "Test your applications with newer models well before the retirement
date of your current model." Its **Auditing model usage** section shows how to export usage by model
from the Console, to find code still calling an old model.

## Evals as a release gate

> **Key idea:** a new version ships only if it **passes** the same tests as the old one.

Chapter 17 builds an eval: a set of test conversations with expected results, such as the five tricky
orders from project 5.5. Before any new version reaches a customer, run it through that set and
compare it with the current version: success rate, tool calls, cost per task. If the pastry line
makes the assistant add croissants nobody asked for, the eval catches it here, not a customer.

An eval can't cover everything customers will say, though. That's why the next step exists.

## Canary rollouts

> **Key idea:** give the new version to a **few** customers first, then widen or roll back.

A **canary rollout** sends a small share of traffic to the new version while everyone else stays on
the current one. Compare the two groups on what lesson 18.3 monitors (task success, cost per task,
errors, hand-overs). If the canary looks as good or better, widen it; if not, set its share to zero.

The split should be stable: a customer who starts on the new version should stay on it, or one
conversation could jump between versions. Hashing the customer ID does that:

```python
# cafe/versions.py
import hashlib

VERSIONS = {
    "v7": {"model": "claude-opus-5-5", "prompt": "prompts/order-assistant-v7.md"},
    "v8": {"model": "claude-opus-5-5", "prompt": "prompts/order-assistant-v8.md"},
}
STABLE, CANARY = "v7", "v8"
CANARY_SHARE = 0.10  # 10% of customers try the new version


def version_for(customer_id: str) -> str:
    digest = hashlib.sha256(customer_id.encode()).digest()
    slot = int.from_bytes(digest[:4], "big") / 2**32  # a number from 0 to 1, fixed per customer
    return CANARY if slot < CANARY_SHARE else STABLE
```

Run for customer 0042 twice, for customer 0007, then over a thousand made-up IDs, it printed:

```text
v8 v8 v7
{'v7': 890, 'v8': 110}
```

The same customer gets the same version every time, and about a tenth land on the canary. Rolling
back is one line: `CANARY_SHARE = 0`. Rolling forward is `STABLE = "v8"`.

## Running sessions

> **Key idea:** a session that **started** on one version should finish on it.

Agents don't finish in one request. A catering quote waiting for approval (lesson 20.5) might resume
tomorrow, after you've shipped v8. Switching it mid-way means a conversation written for one prompt
continues under another. Store the version in the saved session and resume with that version.

Anthropic faced the same problem. Its multi-agent post describes "rainbow deployments to avoid
disrupting running agents, by gradually shifting traffic from old to new versions while keeping both
running simultaneously." Managed Agents builds this in: agents are "versioned resources", and the
sessions page shows how "to pin a session to a specific agent version" so you can "stage rollouts of
new versions independently".

## Common mistakes

- **Changing the prompt without a version name.** When something breaks, you can't tell which
  conversations had the change.
- **Waiting for a retirement email.** Track the deprecations page and test replacements early.
- **Shipping without the eval.** Run the eval set on every new version before any customer sees it.
- **Splitting traffic randomly per request.** Use a stable split per customer, and keep running
  sessions on the version they started with.
- **No quick way back.** Make rollback a setting, not a deploy.

## Recap

- An agent version is its model ID, prompt, tools and settings; name it and log it everywhere.
- Every Claude model ID is a pinned snapshot; models move through active, legacy, deprecated and retired.
- Test new models well before your current one retires; retired models return 404.
- New versions pass the eval set first, then go to a small, stable share of customers.
- Keep running sessions on the version they started with; rolling back should be one setting.

**You now know how to run, protect and change agents in production.** Next, chapter 21 builds the
course's final agent, starting with lesson 21.1 on research agents.
