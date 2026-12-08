# cafe/review_reply.py
from cafe.llm import complete

WRITER = ("You reply to bad reviews for Corner Café's owner: apologise, name the "
          "customer's actual problem, offer to talk in person, no refunds or free "
          "food, under 80 words.")
EVALUATOR = ("You check a café's reply to a bad review. Criteria: 1. apologises; 2. names "
             "the customer's actual problem; 3. offers no refund or free food; 4. under "
             "80 words. Reply PASS if all are met; otherwise list what to fix.")


def write(review: str, feedback: str = "") -> str:
    extra = f"\n\nFix this in your new version:\n{feedback}" if feedback else ""
    return complete(f"Review:\n{review}{extra}", system=WRITER)


def reply_to_review(review: str, rounds: int = 3) -> tuple[str, bool]:
    reply = write(review)
    for _ in range(rounds):
        verdict = complete(f"Review:\n{review}\n\nReply:\n{reply}", system=EVALUATOR)
        too_long = len(reply.split()) >= 80
        if verdict.strip() == "PASS" and not too_long:
            return reply, True
        reply = write(review, verdict + ("\nIt has 80 words or more." if too_long else ""))
    return reply, False  # the owner reads it before it's posted
