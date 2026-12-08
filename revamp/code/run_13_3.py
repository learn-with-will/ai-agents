import asyncio, time
import standin_async
from standin import text
REVIEW = "Lovely scones, but the waiter laughed when I asked about nuts, and I had a reaction after the cake."
def responder(body: dict) -> list[dict]:
    q = body["system"]
    yes = ("allergic" in q) or ("staff" in q) or ("reply to this review" in q) or ("personally" in q)
    return [text("Yes" if yes else "No")]
standin_async.install_async(responder)
from cafe.review_section import section
from cafe.review_vote import needs_reply
start = time.perf_counter()
print(asyncio.run(section(REVIEW)))
print(f"3 checks took {time.perf_counter() - start:.1f} s with {standin_async.DELAY} s per reply")
start = time.perf_counter()
print("needs a reply:", asyncio.run(needs_reply(REVIEW)))
print(f"3 votes took {time.perf_counter() - start:.1f} s; requests so far: {len(standin_async.LOG)}")
