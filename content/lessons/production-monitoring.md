---
slug: production-monitoring
title: "Production monitoring"
topic: observability
kind: concept
summary: "What to watch once an agent runs for real: task success, hand-overs, cost and time per task, tool errors, and a privacy-aware sample of conversations."
goal: "Choose the numbers that show an agent is healthy, compute them from traces, sample conversations for review without over-collecting data, and set useful alerts."
requires: [traces, agent-that-did-the-wrong-thing]
aliases: [production-telemetry]
tags: [observability, monitoring, privacy, alerts]
related: [traces, agent-evals, agent-costs, resilience]
---
## Why you need it

> **Key idea:** one trace explains **one** run; monitoring tells you how all the runs are going.

The order assistant now takes a few hundred orders a day. Lesson 18.2 showed how to debug a run once
someone complains. But most problems never get a complaint: a customer who gets "please ask the
staff" for the fifth time just walks away. A model update that makes the assistant one step slower
on every order shows up only in the bill.

**Monitoring** is watching a handful of numbers across all runs, so you notice when they change. The
traces from lesson 18.1 already hold everything needed; this lesson picks what to compute from them.

## What to watch

> **Key idea:** watch **outcomes** first, then the cost and the path.

| Number | What a change tells you |
|---|---|
| Hand-over rate | more customers aren't being helped |
| Model calls per task | the agent takes more steps |
| Cost per task | the bill moves (chapter 19) |
| Slowest tasks | customers wait too long |
| Tool error rate | a tool, or its use, broke |

The first is the closest to "did it work?". The café's loop ends in one of two ways: an answer, or
the hand-over message (a stop reason other than `end_turn`, or a limit hit). Lesson 18.1's
`take_turn` marks the second with an ERROR status on the task span, so counting those spans gives
the hand-over rate.

Hand-overs aren't the whole truth: a run can end in a confident answer that's wrong, like the five
teas. That's why monitoring goes with evals (chapter 17), which check whether answers are right, and
with the samples below.

## Numbers from traces

> **Key idea:** every number above can be **computed** from spans you already record.

A few lines turn a batch of finished spans into a summary:

```python
# cafe/monitoring.py
from opentelemetry.sdk.trace import ReadableSpan


def summary(spans: tuple[ReadableSpan, ...]) -> dict[str, float]:
    tasks = [s for s in spans if s.name.startswith("invoke_agent")]
    calls = [s for s in spans if s.name == "anthropic.messages.create"]
    tools = [s for s in spans if s.name.startswith("execute_tool")]
    failed = [s for s in tasks if s.status.status_code.name == "ERROR"]
    tool_errors = [s for s in tools if s.status.status_code.name == "ERROR"]
    seconds = [((s.end_time or 0) - (s.start_time or 0)) / 1e9 for s in tasks]
    return {
        "tasks": len(tasks),
        "handed_over": round(len(failed) / max(len(tasks), 1), 2),
        "model_calls_per_task": round(len(calls) / max(len(tasks), 1), 2),
        "tool_error_rate": round(len(tool_errors) / max(len(tools), 1), 2),
        "slowest_task_s": round(max(seconds, default=0.0), 3),
    }
```

The course ran it on three tasks with the stand-in model: a normal order, one where the script sent a
text quantity ("two") that made the tool fail (strict tools would stop that with the real API), and
one that kept checking stock until a step limit of three. Its output:

```text
{'tasks': 3, 'handed_over': 0.33, 'model_calls_per_task': 2.67, 'tool_error_rate': 0.17, 'slowest_task_s': 0.051}
```

One task in three handed over (the step limit), one tool call in six failed. The times are tiny
because the stand-in answers instantly; real ones are seconds. In production your observability
platform does this counting, over days and by model version, but the inputs are these same spans.

## Samples to read

> **Key idea:** numbers say **that** something changed; reading conversations says **what**.

No metric catches "the assistant is getting rude" or "it keeps suggesting croissants for vegan
customers". Someone has to read a sample of real conversations regularly: a few random ones, plus
every hand-over and every run that hit a limit. Good findings become test cases (lesson 18.2) and
eval items (chapter 17).

That needs the conversations' content, which raises a privacy question.

## Privacy

> **Key idea:** record content **on purpose**, not by default.

Anthropic's SDK has two content modes. **Metadata only** is "the default. Spans include identifiers,
timing, status, token counts", but no prompts or replies. **Full content** adds "model prompts and
responses". The docs add a reminder: "Your observability platform stores this content under its own
access and retention settings, so check that they meet your organization's requirements."

For the café, a reasonable setup:

- **Metadata only by default.** That covers every number in the table above.
- **Content for a sample only**, kept for a short time, readable by few people. A customer's name,
  their order and whatever they typed into the chat are personal data; data-protection rules differ
  by country, so check the ones that apply to you.
- **Watch your own attributes too.** Lesson 18.1's `cafe.tool.input` and `cafe.tool.output` are
  content the café chose to record. Drop them, or record only the tool name, if they carry personal
  data.
- **No personal data in IDs.** The SDK's `conversation_id` "is exported in both content modes, so
  don't put personal data or secrets in it." The same goes for the café's `task_id`.

## Alerts

> **Key idea:** alert on **rates** over a window, not on single events.

One hand-over isn't news; a hand-over rate that doubles in an hour is. Set alerts on the numbers
above, over a time window (say, the last hour against the same hour last week), and send them to
someone who can act. An alert that fires every day trains people to ignore it.

A model or prompt change is the most common cause of a sudden shift. Record the model and the prompt
version on every task span, so a change in the numbers can be matched to the change that caused it
(lesson 20.6 covers versions).

## Common mistakes

- **Watching only errors.** An agent can fail politely, with no exception anywhere. Track hand-overs
  and read samples.
- **Recording full content everywhere.** Start with metadata only; record content for a sample, with
  short retention and limited access.
- **Personal data in IDs or custom attributes.** IDs are exported in every mode; keep them meaningless.
- **Alerts on single events.** Alert on rates over a window, or people stop reading the alerts.

## Recap

- Monitoring watches a few numbers across all runs: hand-overs, steps, cost and time per task,
  tool errors.
- All of them can be computed from the spans you already record.
- Read a sample of conversations, including every hand-over, and turn findings into tests.
- The SDK records metadata only by default; record content on purpose, for a sample.
- Alert on rates over a window, and record model and prompt versions so you can explain a change.

**You now know how to keep an eye on an agent in production.** Next, chapter 19 turns to the bill,
starting with lesson 19.1 on what an agent run costs.
