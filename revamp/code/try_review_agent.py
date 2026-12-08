# try_review_agent.py
from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.review_agent import SYSTEM, TOOLS, run_review_tool
from cafe.tool_loop import run_loop
from cafe.url_guard import blocked_urls, safe_reply

question: list[MessageParam] = [{"role": "user", "content": "Summarise this week's reviews."}]
answer = run_loop(SYSTEM, TOOLS, run_review_tool, question, Limits(max_steps=4))
print("blocked:", blocked_urls(answer))
print("owner sees:", safe_reply(answer))
