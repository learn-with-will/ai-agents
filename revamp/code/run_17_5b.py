"""Lesson 17.5: the CI entry point (cafe/run_eval.py) against the eval stand-in; prints its exit code."""
import runpy
import standin_eval

standin_eval.install()
try:
    runpy.run_module("cafe.run_eval", run_name="__main__")
except SystemExit as done:
    print("exit code:", done.code)
