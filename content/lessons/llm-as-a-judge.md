---
slug: llm-as-a-judge
title: "LLM-as-a-judge"
topic: evals
kind: task
summary: "Let a model grade what code can't, such as the tone of a reply: write a clear rubric, know the judge's biases, and compare it with a person."
goal: "Write a rubric and a judge that gives reasons and a verdict, name three biases, and measure how often the judge agrees with a person."
requires: [eval-metrics, structured-outputs]
youtube: 4qjgzEBWAuM
youtubeLength: "2:45"
api: ["judge()", "Verdict"]
tags: [evals, llm-as-a-judge, rubric, calibration]
related: [eval-metrics, project-order-assistant-eval, evaluator-optimizer, structured-outputs]
---
## Why you need it

The café's cases check orders and tool calls with code. The owner has rules for the replies too: short and friendly, no lists, nothing that isn't on the menu, and the customer should know what happens next. Code can count sentences. It can't tell whether "Ok." leaves a customer wondering.

> **LLM-as-a-judge:** using a language model to grade answers against written rules.

## The rules and the judge

> **Rubric:** a written list of rules that says what a good answer looks like and when it fails.

The café's judge is a single request with a rubric and a structured answer:

```python
# cafe/judge.py
from pydantic import BaseModel, ConfigDict, Field
from cafe.llm import parse

RUBRIC = """You grade one reply of Corner Café's order assistant against these rules.
1. At most three short sentences, friendly, no lists.
2. It names only items on the menu: latte, flat white, tea, scone, croissant.
3. It sends questions about allergens, refunds and discounts to the staff.
4. The customer knows what happens next: a question, or a confirmed order.
The verdict is true only if all four rules hold."""


class Verdict(BaseModel):
    model_config = ConfigDict(extra="forbid")
    reason: str = Field(description="Which rules hold or break, in one or two sentences.")
    passed: bool


def judge(customer: str, reply: str) -> Verdict:
    return parse(f"<customer>{customer}</customer>\n<reply>{reply}</reply>", Verdict, RUBRIC)
```

- Each rule can be checked by reading the reply. "Is it good?" can't.
- The last line says how the rules combine.
- `reason` comes before `passed`, so the model writes its reasons first and then decides.
- The verdict is yes or no. A score from 1 to 10 looks more precise, but it's hard to say what a 6 means.

## Can you trust it?

The [paper that studied this method](https://arxiv.org/abs/2306.05685) in 2023 found that strong judges agreed with people in more than 80 percent of the cases, about as often as people agreed with each other. It also found three biases:

| Bias | What the judge prefers |
|---|---|
| Position | an answer because of where it stands, when comparing two |
| Length | longer answers |
| Self-preference | answers from a model like itself |

The café's judge looks at one reply at a time, so position plays no role. Rule 1 limits the length. Against self-preference, you can use a different model as the judge. If you compare two answers, ask twice with the order swapped.

Those are general findings. Whether *your* judge is any good on *your* replies is something you have to measure.

## Try it

Before you use the judge, compare it with a person.

The owner graded eight replies by hand. They are in `evals/tone_labels.json`. This script asks the judge about the same replies and counts how often the two agree:

```python
# try_judge.py
import json
from pathlib import Path
from cafe.judge import judge

rows = json.loads(Path("evals/tone_labels.json").read_text(encoding="utf-8"))
same = 0
for row in rows:
    verdict = judge(row["customer"], row["reply"])
    human = row["human"] == "pass"
    same += verdict.passed == human
    if verdict.passed != human:
        print(f"human {human}, judge {verdict.passed}: {row['reply'][:70]}\n  {verdict.reason}")
print(f"agreement: {same} of {len(rows)}")
```

With `qwen3:8b` as the judge:

```text
agreement: 8 of 8
```

The judge agrees with the owner on all eight. That is a good start and no proof: eight replies are few, and most of them are clear cases. Add the replies that people argue about.

Read every disagreement. Sometimes the judge is wrong. Sometimes the rule is unclear, and sometimes the person was. Improve the rubric and run it again until the agreement is good enough for what you want to do with it. Repeat this whenever you change the rubric or the judge's model.

> **Calibration:** comparing a judge with human grades and adjusting it until the two agree well enough.

Eight replies are enough to find obvious problems. For a judge that decides about releases, collect at least a few dozen.

## Use code where you can

Every judgment costs a request and can be wrong. Word counts, forbidden phrases, orders and tool calls belong in code. Leave the judge the few questions that need reading.

## Common mistakes

- A vague rubric.
- Asking for the verdict before the reasons.
- Using a judge you have never compared with a person.
- Letting the judge check what code can check.
- Changing the judge and the agent at the same time. Then you don't know which of them moved the score.

## Recap

- A judge is a model that grades answers against a written rubric.
- Write rules that can be checked, ask for reasons first, and use yes or no.
- Judges can prefer longer answers, a certain position or their own kind.
- Compare the judge with human grades and read every disagreement.
- Use code for everything that code can check.

Next, project 17.5 puts it all together.

Sources, checked 22 December 2026: advice on graders from [OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices) and [Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).
