# try_costs.py
from cafe.costs import PRICES, cost

FIXED, PER_STEP, WRITTEN = 3_000, 500, 150  # example values, not measurements
for steps in (1, 3, 10, 30):
    read = sum(FIXED + PER_STEP * step for step in range(steps))
    dollars = {m: cost(m, read, WRITTEN * steps) for m in ("gemini-helium", "gpt-6.2-sol", "claude-opus-5-6")}
    print(f"{steps:>2} steps: {read:>7,} tokens read,", ", ".join(f"{m} ${d:.4f}" for m, d in dollars.items()))
