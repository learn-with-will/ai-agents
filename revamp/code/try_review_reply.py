# try_review_reply.py
from cafe.review_reply import reply_to_review

reply, passed = reply_to_review("My latte was cold and nobody said sorry. Never again.")
print(passed, reply)
