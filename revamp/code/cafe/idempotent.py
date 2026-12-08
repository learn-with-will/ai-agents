# cafe/idempotent.py
import json
import pathlib
from anthropic.types import ToolUseBlock
from cafe import shop
from cafe.tools import run_tool

DONE_FILE = pathlib.Path("done_calls.json")  # tool_use id -> result


def run_tool_once(call: ToolUseBlock) -> str:
    done = json.loads(DONE_FILE.read_text()) if DONE_FILE.exists() else {}
    if call.id in done:  # the same call again, after a retry or a restart
        return done[call.id]
    result = run_tool(call.name, call.input)
    if call.name == "place_order":
        done[call.id] = result
        DONE_FILE.write_text(json.dumps(done))
    return result


def orders_placed() -> str:
    return json.dumps([(o["item"], o["quantity"]) for o in shop.ORDERS])
