"""Run a lesson script on the local test server: python live.py <module or file> [args], stdin passed on.

The lessons use Ollama's default port; this sends the same code to port 11435, where a second
server runs with OLLAMA_CONTEXT_LENGTH=16384. Prints each input line after its prompt.
"""
import builtins
import os
import runpy
import sys
import openai

sys.stdout.reconfigure(encoding="utf-8")  # type: ignore[union-attr]
os.environ["CAFE_MODEL"] = "ollama"
URL = os.environ.get("LIVE_URL", "http://127.0.0.1:11435/v1/")
for cls in (openai.OpenAI, openai.AsyncOpenAI):
    original = cls.__init__

    def init(self, *a, _original=original, **k):
        if "11434" in str(k.get("base_url")):
            k["base_url"] = URL
        _original(self, *a, **k)
    cls.__init__ = init  # type: ignore[method-assign]


def echo_input(prompt: str = "") -> str:
    line = sys.stdin.readline().rstrip("\n")
    print(f"{prompt}{line}")
    return line


builtins.input = echo_input
if __name__ == "__main__":
    target, sys.argv = sys.argv[1], sys.argv[1:]
    sys.path.insert(0, ".")
    if target.endswith(".py"):
        runpy.run_path(target, run_name="__main__")
    else:
        runpy.run_module(target, run_name="__main__")
