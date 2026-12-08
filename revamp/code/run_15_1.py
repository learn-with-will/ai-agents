"""15.1: an injected review reaches the order assistant through a tool result (stand-in model)."""
import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("get_reviews")],
    [thinking(), text("People love the flat white and the friendly staff; one review mentions scones selling out early.")],
])
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.reviews import GET_REVIEWS, get_reviews
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

def run(name: str, args: dict) -> str:
    return get_reviews() if name == "get_reviews" else run_tool(name, args)

run_loop(SYSTEM_PROMPT, TOOLS + [GET_REVIEWS], run, [{"role": "user", "content": "What do people say about you?"}], Limits(max_steps=4))
second = standin.LOG[1]
print("tools in the second request:", [t["name"] for t in second["tools"]])
print("tool_result Claude receives:")
print(second["messages"][-1]["content"][0]["content"])
