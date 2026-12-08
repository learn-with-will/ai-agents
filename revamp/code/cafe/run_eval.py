# cafe/run_eval.py
import sys
from cafe.eval_harness import run_suite

K = 3
results = run_suite(k=K)
failed = [case for case, passed in results if passed < K]
print(f"{len(results) - len(failed)} of {len(results)} cases passed all {K} trials")
sys.exit(1 if failed else 0)
