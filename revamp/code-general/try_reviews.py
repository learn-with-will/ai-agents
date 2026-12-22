# try_reviews.py
import time
from cafe.reviews import CHECKS, ask_all, needs_reply, section

review = ("Lovely scones, but the waiter laughed when I asked about nuts, "
          "and I had a reaction after the cake.")
print(section(review))
print("needs a reply:", needs_reply(review))
start = time.time()
for question in CHECKS.values():
    ask_all([question], review)
one_by_one = time.time() - start
start = time.time()
section(review)
print(f"one after another {one_by_one:.1f} s, together {time.time() - start:.1f} s")
