---
slug: self-correction
title: "Self-correction"
topic: planning-and-reasoning
kind: task
summary: "Make an agent check its work against something real, like code that recomputes a quote, instead of asking it whether it is sure."
goal: "Give the catering agent a checking tool that recomputes a quote in code, make it fix what the check reports, and limit how often it retries."
requires: [planning, tool-schemas, loop-limits]
api: ["check_quote", "is_error"]
aliases: [reflection-and-self-critique, error-correction-loops]
tags: [self-correction, verification, reflection, catering]
related: [planning, agent-that-goes-in-circles, evaluator-optimizer, output-validation]
---
## Why you need it

> **Key idea:** an agent that can't tell it made a mistake will **repeat** it confidently.

A customer asks for lunch for 20 on Friday, 4 of them vegan, a main and a lemonade each. The agent
picks the items and adds up the price: 4 vegan wraps at €6.50, 16 chicken sandwiches at €6.00, 20
lemonades at €2.50. Language models are good at choosing items and not reliable at arithmetic. If
the agent writes €150.00, the café either loses €22 or has an awkward phone call on Friday.

The obvious fix ("check your work!") works less well than you'd hope. This lesson shows why, and
what works instead: checks the agent can't argue with.

## Asking the model is not checking

> **Key idea:** a model judging its own answer has **no** new information.

Research has looked at this closely. *Large Language Models Cannot Self-Correct Reasoning Yet*
(Huang et al., 2023) studied what the authors call intrinsic self-correction: a model correcting
its answer "based solely on its inherent capabilities, without the crutch of external feedback."
Their finding: "LLMs struggle to self-correct their responses without external feedback, and at
times, their performance even degrades after self-correction."

That doesn't mean feedback is useless. Two earlier papers got real gains, and both had something
the plain "are you sure?" lacks:

- *Reflexion* (Shinn et al., 2023) has agents "verbally reflect on task feedback signals", such as
  failed tests, and keep those reflections for the next try.
- *Self-Refine* (Madaan et al., 2023) has the same model write feedback on its output and then
  revise, and reports improvements of "~20% absolute on average" across seven tasks, from dialogue replies to maths,
  with the models of that time.

The lesson for agents: self-correction works best when the feedback comes from **outside the
model's own opinion**. The best feedback is a fact: a test that fails, a total that doesn't add up,
a stock count that's too low.

## A check in code

> **Key idea:** anything a program can **verify**, a program should verify.

The catering quote has several properties code can check exactly: every item is on the menu,
Friday's stock covers each line, there are enough mains for the guests and enough vegan mains for the
vegan guests, and the total equals the sum of the lines.

```python
# cafe/quote_check.py
from cafe.catering import CATERING, FRIDAY_STOCK, MAINS


def check_quote(lines: list[dict], guests: int, vegan_guests: int, total: float) -> str:
    problems = []
    for line in lines:
        if line["item"] not in CATERING:
            problems.append(f"'{line['item']}' is not on the catering menu.")
        elif line["quantity"] > FRIDAY_STOCK[line["item"]]:
            problems.append(f"Only {FRIDAY_STOCK[line['item']]} {line['item']} on Friday.")
    known = [l for l in lines if l["item"] in CATERING]
    mains = sum(l["quantity"] for l in known if l["item"] in MAINS)
    vegan = sum(l["quantity"] for l in known if l["item"] in MAINS and CATERING[l["item"]]["vegan"])
    real_total = round(sum(CATERING[l["item"]]["price"] * l["quantity"] for l in known), 2)
    if mains < guests:
        problems.append(f"{mains} mains for {guests} guests.")
    if vegan < vegan_guests:
        problems.append(f"{vegan} vegan mains for {vegan_guests} vegan guests.")
    if abs(real_total - total) > 0.005:
        problems.append(f"The total is {real_total:.2f}, not {total:.2f}.")
    return "Problems:\n- " + "\n- ".join(problems) if problems else "OK: the quote checks out."
```

Each problem says exactly what is wrong and, where it can, what the right value is. That's what makes
it useful feedback: the agent doesn't have to guess how to fix it.

## The check as a tool

> **Key idea:** give the check to the agent as a **tool**, and make passing it a rule.

`cafe/quote_tool.py` describes `check_quote` as a strict tool (lesson 4.2): the quote's lines, the
number of guests and vegan guests, and the total. `cafe/self_check.py` gives the agent that tool and
`catering_menu`, and this system prompt:

```python
# cafe/self_check.py (the system prompt)
CHECK_SYSTEM = """\
You price catering orders for Corner Café. Before you show a quote to the customer,
call check_quote with it. If check_quote reports problems, fix them and check again.
Show the customer only a quote that check_quote has passed. If it still fails after
two fixes, say a member of staff will confirm the price."""
```

The last sentence is a retry limit. Without it, an agent that can't satisfy the check might keep
trying (lesson 12.5 shows how that looks). Your loop's step limit (lesson 5.3) is the backstop.

## Try it

Run the agent on the order from the start of the lesson with `run_loop` from lesson 12.1, passing
`CHECK_SYSTEM`, `CHECK_TOOLS` and `run_check_tool`. Here is one run with the stand-in model; it was
scripted to get the total wrong first, so you can see the check working. The check results are
real output of `check_quote`, and long lines are shortened with `...`:

```text
  [tool] catering_menu {}
         -> {"vegan wrap": {"price": 6.5, "vegan": true, "main": true}, ...}
  [tool] check_quote {'lines': [...], 'guests': 20, 'vegan_guests': 4, 'total': 150.0}
         -> Problems:
- The total is 172.00, not 150.00.
  [tool] check_quote {'lines': [...], 'guests': 20, 'vegan_guests': 4, 'total': 172.0}
         -> OK: the quote checks out.
Lunch for 20 on Friday: 4 vegan wraps, 16 chicken sandwiches and 20 lemonades, €172.00 in total.
```

You can also call `check_quote` directly, with no model at all. Try a quote with 9 vegan wraps:
the check reports "Only 6 vegan wrap on Friday."

## Where model feedback still helps

> **Key idea:** use a model as the checker only for qualities code **can't** measure.

Some things can't be computed: whether a reply sounds friendly, whether it names the customer's
actual problem. There, a second model call with clear criteria is the best checker you have. Lesson
13.5 builds that (the evaluator-optimizer workflow), and chapter 17 shows how to test such checkers.
Even then, give the checker criteria, not "is this good?", and cap the rounds.

## Common mistakes

- **"Are you sure?" as the only check.** Without new information, the model mostly repeats itself,
  or changes a right answer.
- **Letting the model do arithmetic that matters.** Totals, counts and dates belong in code.
- **Checks that only say "wrong".** Say what's wrong and, where possible, the right value.
- **No retry limit.** A check the agent can't pass turns into a loop; say what to do after two tries.

## Recap

- Models correct themselves poorly without outside feedback (Huang et al., 2023).
- Reflexion and Self-Refine improved results by adding feedback: task signals, or self-written critique
  aimed at clear qualities.
- Check everything code can check (items, stock, counts, totals) with code.
- Give the check to the agent as a tool, require a pass before answering, and limit the retries.
- Use a model as checker only for qualities code can't measure, with explicit criteria.

**You now know how to make an agent correct its work with real checks.** Next, lesson 12.5 is a
Fix-it lesson: an agent that goes in circles.
