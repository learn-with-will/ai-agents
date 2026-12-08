# try_metrics.py
from cafe.metrics import pass_at_k, pass_hat_k

print(f"75% per trial, 3 trials all pass: {0.75 ** 3:.0%}")
for successes in (4, 3, 2):
    print(f"{successes} of 4 trials passed:  "
          f"pass@3 {pass_at_k(4, successes, 3):.0%}   pass^3 {pass_hat_k(4, successes, 3):.0%}")
