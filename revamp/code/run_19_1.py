"""Lesson 19.1: how an agent's input grows step by step, priced with cafe/costs.py.
The token numbers are EXAMPLE values chosen for the illustration, not measurements."""
from anthropic.types import Usage
from cafe.costs import task_cost

FIXED = 3_000      # system prompt + tool definitions, sent on every request (example)
PER_STEP = 500     # one tool call + its result added to the conversation (example)
OUT = 150          # tokens Claude writes per step (example)


def run(steps: int) -> list[Usage]:
    return [Usage(input_tokens=FIXED + PER_STEP * i, output_tokens=OUT) for i in range(steps)]


for steps in (1, 3, 10, 30):
    usages = run(steps)
    sent = sum(u.input_tokens for u in usages)
    print(f"{steps:>2} steps: {sent:>7,} input tokens sent, "
          f"${task_cost(usages, 'claude-opus-5-5'):.4f} on Opus 5.5, "
          f"${task_cost(usages, 'claude-haiku-5-5'):.4f} on Haiku 5.5")
