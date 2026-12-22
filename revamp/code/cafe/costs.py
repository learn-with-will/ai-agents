# cafe/costs.py
from cafe.model import Reply

# US dollars per million tokens (read, written), checked on 22 December 2026.
PRICES = {
    "gemini-helium": (1.50, 7.50), "gemini-3.5-flash-lite": (0.30, 2.50),
    "gpt-6.2-sol": (2.00, 10.00), "gpt-6-luna": (0.10, 0.50),
    "claude-opus-5-6": (4.00, 20.00), "claude-haiku-5-5": (0.10, 0.50),
    "qwen3:8b": (0.0, 0.0),  # runs on your own computer
}


def cost(model: str, tokens_read: int, tokens_written: int) -> float:
    read, written = PRICES[model]
    return (tokens_read * read + tokens_written * written) / 1_000_000


def run_cost(model: str, replies: list[Reply]) -> float:
    return sum(cost(model, r.input_tokens, r.output_tokens) for r in replies)
