---
slug: production-monitoring
title: "Production monitoring"
topic: observability
kind: concept
summary: "Watch an agent in daily use: unfinished tasks, requests, cost and time, calculated from traces, plus a sample of conversations and privacy rules."
goal: "Choose the numbers that show whether an agent is healthy, calculate them from traces, and decide what to store and when to raise an alert."
requires: [traces, agent-that-did-the-wrong-thing]
youtube: Wu5_2RG4im8
youtubeLength: "2:39"
aliases: [production-telemetry]
tags: [observability, monitoring, privacy, alerts]
related: [traces, agent-evals, agent-costs, resilience]
api: ["summary()"]
---
## Why you need it

The order assistant now serves a few hundred customers a day. Lesson 18.2 showed how to look into a single run after a complaint. Most problems never lead to one. A customer who reads "please ask the staff" for the third time just leaves. And if the assistant suddenly needs one more step for each order, you only notice it on the bill.

> **Monitoring:** watching a few numbers over all runs, so that you notice when they change.

## What to watch

| Number | What a change can mean |
|---|---|
| Tasks that weren't finished | more customers don't get help |
| Requests per task | the agent takes detours |
| Tokens per task | costs go up |
| Slowest tasks | customers wait too long |
| Failed tool calls | a tool is broken or used wrongly |

All of them can be calculated from the spans of lesson 18.1:

```python
# cafe/monitoring.py
from collections.abc import Sequence
from opentelemetry.sdk.trace import ReadableSpan


def summary(spans: Sequence[ReadableSpan]) -> dict[str, float]:
    def named(prefix: str) -> list[ReadableSpan]:
        return [s for s in spans if s.name.startswith(prefix)]

    def failed(some: list[ReadableSpan]) -> float:
        return round(sum(s.status.status_code.name == "ERROR" for s in some) / max(len(some), 1), 2)

    tasks, chats, tools = named("invoke_agent"), named("chat "), named("execute_tool")
    tokens = sum(int(str((s.attributes or {}).get(f"gen_ai.usage.{way}_tokens", 0)))
                 for s in chats for way in ("input", "output"))
    seconds = [((s.end_time or 0) - (s.start_time or 0)) / 1e9 for s in tasks]
    return {"tasks": len(tasks), "not finished": failed(tasks), "failed tool calls": failed(tools),
            "requests per task": round(len(chats) / max(len(tasks), 1), 1),
            "tokens per task": round(tokens / max(len(tasks), 1)),
            "slowest task, seconds": round(max(seconds, default=0.0), 1)}
```

A service for monitoring does the same over days and weeks, and draws the charts.

## Try it

```python
# try_monitoring.py
from cafe.limits import Limits
from cafe.monitoring import summary
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

for n, message in enumerate(["Two lattes, please.", "What's on the menu?", "One tea.",
                             "Is the croissant nut-free?", "Three flat whites and a croissant."]):
    take_turn([message], task_id=f"order-{n:04}", limits=Limits(max_steps=3, max_seconds=60))
print(summary(SPANS.get_finished_spans()))
```

With `qwen3:8b`, five customers and a limit of three steps:

```text
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'latte'}) -> 40 latte left.
  [tool] place_order({'item': 'latte', 'quantity': 2}) -> {"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'tea'}) -> 60 tea left.
  [tool] place_order({'item': 'tea', 'quantity': 1}) -> {"id": 2, "item": "tea", "quantity": 1, "total": 2.2}
  [tool] check_stock({'item': 'flat white'}) -> 40 flat white left.
  [tool] check_stock({'item': 'croissant'}) -> 12 croissant left.
  [tool] place_order({'item': 'flat white', 'quantity': 3}) -> {"id": 3, "item": "flat white", "quantity": 3, "total": 10.2}
  [tool] place_order({'item': 'croissant', 'quantity': 1}) -> {"id": 4, "item": "croissant", "quantity": 1, "total": 2.6}
{'tasks': 5, 'not finished': 0.4, 'failed tool calls': 0.0, 'requests per task': 2.4, 'tokens per task': 2962, 'slowest task, seconds': 17.7}
```

Two of five tasks didn't finish. The log shows why. For the lattes and for the tea, the agent used its three steps to read the menu, check the stock and place the order. No step was left for the reply. The order was in the till, but the customer was told that a member of staff would help. The rate alone doesn't tell you this. It tells you where to look, and here a limit of three steps is too low.

## Read some conversations

Numbers tell you that something changed. They don't tell you that the assistant has become rude, or that it keeps offering croissants to vegans. Somebody has to read a sample regularly: a few conversations at random, and every one that wasn't finished. What you find becomes a new test case.

These numbers also can't tell you whether an answer was right. A confident wrong answer counts as a finished task. That is why you need the evals from chapter 17 as well.

## Privacy

To read conversations, you have to store them, and they contain what people wrote. Decide on purpose:

- Store the numbers for every run, and the texts only for a sample.
- Delete the texts after a time that you have set, and let only a few people see them.
- Watch the details in your spans. In lesson 18.1, the tool inputs and results are recorded in full. Leave them out if they can contain personal data.
- Don't put names or email addresses into the ids of tasks. Ids show up everywhere.

The law on personal data differs between countries. Find out which rules apply to you.

## Alerts

One unfinished task isn't news. Twice as many as usual within an hour is. So set alerts on rates over a period and compare them with the same time last week. Send them to somebody who can act. An alert that goes off every day is soon ignored.

The most common reason for a sudden change is a change that you made: new instructions, another model, a new tool. Record the version with every task (lesson 20.6), so you can see what changed when the numbers did.

## Common mistakes

- Watching only for errors. An agent can fail politely.
- Storing every conversation forever.
- Personal data in ids.
- Alerts for single events.
- Taking a finished task for a correct one.

## Recap

- Watch a few numbers over all runs: unfinished tasks, requests, tokens, time and failed tools.
- You can calculate them from the traces you already have.
- Read a sample of conversations, and turn what you find into test cases.
- Decide what you store, for how long, and who may see it.
- Set alerts on rates, and record the version of the agent with every task.

Next, chapter 19 looks at the bill.

Sources, checked 22 December 2026: [OpenTelemetry's names for AI systems](https://github.com/open-telemetry/semantic-conventions-genai) and [OpenAI's guide for running in production](https://developers.openai.com/api/docs/guides/production-best-practices).
