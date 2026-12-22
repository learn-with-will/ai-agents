# cafe/run_eval.py
import sys
from cafe.eval_harness import run_suite
from cafe.metrics import summary

K = 3
passed = run_suite(K)
print(summary(passed, n=K, k=K))
print(f"{passed.count(K)} of {len(passed)} cases passed all {K} trials")
sys.exit(0 if passed.count(K) == len(passed) else 1)
