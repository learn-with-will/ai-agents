"""Runs the order assistant's eval (lesson 17.5) against the eval stand-in (standin_eval.py)."""
import standin_eval

standin_eval.install()
from cafe.eval_harness import run_suite  # noqa: E402
from cafe.metrics import summary  # noqa: E402

import sys
use_judge = "--judge" in sys.argv
results = run_suite(k=3, use_judge=use_judge)
print(summary([c for _, c in results], n=3, k=3))
print("requests:", len(standin_eval.LOG))
