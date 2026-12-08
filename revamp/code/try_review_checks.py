# try_review_checks.py
import asyncio
from cafe.review_section import section
from cafe.review_vote import needs_reply

review = ("Lovely scones, but the waiter laughed when I asked about nuts, "
          "and I had a reaction after the cake.")
print(asyncio.run(section(review)))
print("needs a reply:", asyncio.run(needs_reply(review)))
