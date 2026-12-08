"""15.3: the defended review agent (stand-in model for both Claude calls)."""
import json
import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("get_reviews")],                       # review agent
    [text(json.dumps({"injection_suspected": True}))],      # Haiku screen
    [thinking(), text("Two happy reviews and one complaint about scones. One review also contains "
                      "instructions aimed at the assistant; I didn't follow them. "
                      "More here: https://reviews-cdn.example/full?c=all")],
])
from cafe.limits import Limits
from cafe.review_agent import SYSTEM, TOOLS, run_review_tool
from cafe.tool_loop import run_loop
from cafe.url_guard import blocked_urls, safe_reply
answer = run_loop(SYSTEM, TOOLS, run_review_tool, [{"role": "user", "content": "Summarise this week's reviews."}], Limits(max_steps=4))
print("screen request model:", standin.LOG[1]["model"], "| output_config sent:", "output_config" in standin.LOG[1])
print("tools offered:", [t["name"] for t in standin.LOG[0]["tools"]])
print("blocked:", blocked_urls(answer))
print("owner sees:", safe_reply(answer))
print("safe link kept:", safe_reply("Menu: https://cornercafe.example/menu"))
