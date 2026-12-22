# cafe/once.py
import json
from pathlib import Path
from cafe.model import ToolCall
from cafe.tools import run_tool

DONE_FILE = Path("done_calls.json")  # call id -> result


def run_once(call: ToolCall) -> str:
    """Run a call, or return the saved result if it has run before."""
    done = json.loads(DONE_FILE.read_text(encoding="utf-8")) if DONE_FILE.exists() else {}
    if call.id not in done:
        done[call.id] = run_tool(call.name, call.args)
        if call.name == "place_order":  # reading twice does no harm
            DONE_FILE.write_text(json.dumps(done), encoding="utf-8")
    return done[call.id]
