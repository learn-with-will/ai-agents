# cafe/costs.py
from anthropic.types import Usage

# US dollars per million tokens: input, 5-minute cache write, cache read, output.
# From Anthropic's pricing page as of 2026-12-08; check it before you rely on them.
PRICES = {
    "claude-opus-5-5": (4.00, 5.00, 0.20, 20.00),
    "claude-sonnet-5-5": (2.00, 2.50, 0.10, 10.00),
    "claude-haiku-5-5": (0.10, 0.125, 0.01, 0.50),  # prompts up to 100,000 tokens
}


def cost(usage: Usage, model: str) -> float:
    base, write, read, out = PRICES[model]
    return (usage.input_tokens * base
            + (usage.cache_creation_input_tokens or 0) * write
            + (usage.cache_read_input_tokens or 0) * read
            + usage.output_tokens * out) / 1_000_000


def task_cost(usages: list[Usage], model: str) -> float:
    return sum(cost(u, model) for u in usages)
