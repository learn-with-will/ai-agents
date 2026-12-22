# try_review_reply.py
from cafe.review_reply import problems_in, reply_to_review

review = "My latte was cold and nobody said sorry. Never again."
print(problems_in(review, "Please come back, your next coffee is on us!"))
print(reply_to_review(review)[1])
