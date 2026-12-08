# cafe/review_vote.py
import asyncio
from cafe.review_checks import ask

PHRASINGS = [
    "Should the café's owner reply to this review today?",
    "Is this review serious enough that the owner should answer it personally today?",
    "Would leaving this review unanswered today harm the café?",
]


async def needs_reply(review: str) -> bool:
    votes = await asyncio.gather(*(ask(p, review) for p in PHRASINGS))
    return sum(votes) >= 2  # the majority of three
