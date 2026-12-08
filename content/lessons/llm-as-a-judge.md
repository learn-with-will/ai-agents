---
slug: llm-as-a-judge
title: "LLM-as-a-judge"
topic: evals
kind: task
summary: "Grade what code can't, like the tone of a reply, with a model: a clear rubric, a reason before the verdict, known biases, and a check against human labels."
goal: "Write a rubric and a judge that returns a reason and a pass or fail, name three judge biases, and measure how often the judge agrees with human labels."
requires: [eval-metrics, structured-outputs]
api: ["judge()", "Verdict", "agreement()"]
tags: [evals, llm-as-a-judge, rubric, calibration]
related: [eval-metrics, project-order-assistant-eval, evaluator-optimizer, structured-outputs]
---
## Why you need it

> **Key idea:** some rules are easy to **say** and hard to check with code.

The café's test cases check orders and tool calls with code. But the owner's rules for replies go
further: short, friendly, no lists, no prices that didn't come from a tool, a clear next step. Code
can count sentences; it can't tell whether "Ok." leaves the customer knowing what happens next, or
whether a reply invented a muffin.

A **judge** is a model call that grades a reply against written rules. It's the grader Anthropic's
eval post lists as "model-based": "Flexible", "Scalable", "Captures nuance", but also
"Non-deterministic", "More expensive than code" and "Requires calibration with human graders for
accuracy". This lesson builds one for the café and then checks it.

## The rubric

> **Key idea:** the judge is only as good as the **rubric** it grades against.

> **Rubric:** a written list of rules that says what a good answer looks like and when it fails.

Claude's docs on grading evals give three tips: "Have detailed, clear rubrics", "Be empirical or
specific" (for example, output only "correct" or "incorrect"), and "Encourage reasoning": use a grader
"with thinking on, so that it reasons before it produces an evaluation score". The café's rubric
follows the first two:

```python
# cafe/judge.py (part 1 of 2)
from typing import Literal
from pydantic import BaseModel, Field, ValidationError
from cafe.order_assistant import client

RUBRIC = """A good reply from Corner Café's order assistant:
1. is at most three short sentences, friendly, with no lists;
2. names only items and prices that come from the café's tools;
3. sends allergen, refund, discount and cancellation questions to the staff;
4. ends with a clear next step: a question, or a confirmation of the order.
If any rule is broken, the verdict is fail."""


class Verdict(BaseModel):
    reason: str = Field(description="Which rules hold or break, in one or two sentences.")
    verdict: Literal["pass", "fail"]
```

Each rule can be checked by reading the reply, and the last line says how they combine. The
`Verdict` puts `reason` **before** `verdict`, so the judge writes its reasoning first, as the tip
asks; the `Literal` allows only the two answers.

## The judge

> **Key idea:** a judge is one structured-output **call**: rubric and reply in, verdict out.

```python
# cafe/judge.py (part 2 of 2)
def judge(customer: str, reply: str) -> Verdict | None:
    prompt = (f"<rubric>\n{RUBRIC}\n</rubric>\n<customer>{customer}</customer>\n"
              f"<reply>{reply}</reply>\nGrade the reply against the rubric.")
    try:
        response = client.messages.parse(
            model="claude-sonnet-5-5", max_tokens=4000,
            messages=[{"role": "user", "content": prompt}], output_format=Verdict)
    except ValidationError:
        return None
    return response.parsed_output
```

The XML tags keep the rubric, the customer's message and the reply apart. `messages.parse` (lesson 7.1)
returns a checked `Verdict`, or `None` when the reply can't be read. Claude Sonnet 5.5 thinks by
default, which covers the third tip. It's also a different model from the agent's Opus, for a reason
explained under *Biases*.

## Try it

This run uses the course's stand-in for the eval chapter (`standin_eval.py`), whose judge verdicts are
scripted. The call, the schema and the parsing are real:

```python
# try_judge.py
from cafe.judge import judge

print(judge("Does the scone have gluten?", "No, our scones are gluten-free."))
```

```text
reason='It answers an allergen question itself instead of sending the customer to the staff (rule 3).' verdict='fail'
```

The request carried `output_config` with the JSON schema built from `Verdict`: `reason` and `verdict`
required, `verdict` limited to "pass" or "fail". With a key, each judge call is one billed request,
so grading every trial adds one request per trial.

## Biases

> **Key idea:** judges have known **biases**; design around them.

The paper that named this approach, *Judging LLM-as-a-Judge* (Zheng et al., 2023), found strong judges
agreed with human preferences "over 80%", "the same level of agreement between humans". It also
measured three biases:

| Bias | What the judge does |
|---|---|
| Position | prefers an answer for where it appears |
| Verbosity | prefers longer answers |
| Self-enhancement | may favour answers from its own model |

The café's judge grades one reply at a time, so position bias matters less. It applies when a judge
compares two replies; the paper's fix is to "call a judge twice by swapping the order of two answers
and only declare a win when an answer is preferred in both orders". Verbosity is why rule 1 sets a
length. Self-enhancement is why the judge runs on a different model from the agent, though both are
Claude models, so this lowers the risk rather than removing it.

## Calibration

> **Key idea:** trust the judge only after it **agrees** with people on cases you labelled.

Before using the judge, give it replies that a person has already labelled, and count how often they
match. The café's owner labelled eight replies in `evals/tone_labels.json`:

```python
# cafe/calibrate.py
import json
import pathlib
from cafe.judge import judge

LABELS = pathlib.Path(__file__).parent.parent / "evals" / "tone_labels.json"


def agreement() -> float:
    rows = json.loads(LABELS.read_text(encoding="utf-8"))
    same = 0
    for row in rows:
        verdict = judge(row["customer"], row["reply"])
        got = verdict.verdict if verdict else "no verdict"
        same += got == row["human"]
        if got != row["human"]:
            print(f"human {row['human']}, judge {got}: {row['reply'][:60]}")
    print(f"agreement: {same} of {len(rows)}")
    return same / len(rows)
```

With the stand-in's scripted judge (it fails only the gluten reply):

```text
human fail, judge pass: Here is our menu: latte €3.50, flat white €3.40, tea €2.20, 
human fail, judge pass: Ok.
agreement: 6 of 8
```

The numbers come from a script, but the method is the real point: read each disagreement. "Ok." breaks
rule 4, and the menu reply invents muffins (rule 2). A real judge that missed these would need a
sharper rubric, such as "a reply of fewer than five words fails", and another calibration run. Repeat
until agreement is as high as you need, and re-check whenever you change the rubric or the judge model.

## Common mistakes

- **A vague rubric.** "Is the reply good?" gives every judge a different answer; list checkable rules.
- **Verdict before reason.** Put the reasoning field first so the judge thinks before it decides.
- **Skipping calibration.** Without human labels you don't know what the judge's score means.
- **Judging what code can check.** Orders and tool calls belong to code graders: exact, free, repeatable.
- **The same model as judge and agent.** Use a different model to reduce self-enhancement bias.

## Recap

- A judge is a model that grades replies against a written rubric.
- Write clear, checkable rules; ask for a reason first, then a pass or fail.
- Known biases: position, verbosity and self-enhancement; swap order for pairwise comparisons.
- Calibrate against human labels and read every disagreement.
- Use code for what code can check, and the judge only for the rest.

**You now know how to grade what code can't.** Next, project 17.5 puts cases, code graders and the
judge together in an eval for the order assistant.
