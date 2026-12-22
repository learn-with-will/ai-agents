# try_metrics.py
from cafe.metrics import pass_at_k, pass_hat_k

for successes in (4, 3, 2):
    print(f"{successes} of 4 trials passed:  pass@3 {pass_at_k(4, successes, 3):.0%}   "
          f"pass^3 {pass_hat_k(4, successes, 3):.0%}")
