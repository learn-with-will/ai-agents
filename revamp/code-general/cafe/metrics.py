# cafe/metrics.py
from math import comb


def pass_at_k(n: int, c: int, k: int) -> float:
    """Chance that at least one of k trials succeeds, from c successes in n trials."""
    return 1 - comb(n - c, k) / comb(n, k)


def pass_hat_k(n: int, c: int, k: int) -> float:
    """Chance that all k trials succeed (pass^k), from c successes in n trials."""
    return comb(c, k) / comb(n, k)


def summary(passes: list[int], n: int, k: int) -> str:
    at_k = sum(pass_at_k(n, c, k) for c in passes) / len(passes)
    hat_k = sum(pass_hat_k(n, c, k) for c in passes) / len(passes)
    first = sum(c / n for c in passes) / len(passes)
    return f"pass@1 {first:.0%}   pass@{k} {at_k:.0%}   pass^{k} {hat_k:.0%}"
