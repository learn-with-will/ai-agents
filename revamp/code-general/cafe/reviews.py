# cafe/reviews.py
from concurrent.futures import ThreadPoolExecutor
from pydantic import BaseModel, ConfigDict
from cafe.llm import parse


class YesNo(BaseModel):
    model_config = ConfigDict(extra="forbid")
    yes: bool


CHECKS = {
    "allergy": "Does this café review mention an allergic reaction or an allergen?",
    "staff": "Does this café review complain about a member of staff?",
    "hygiene": "Does this café review mention dirt, hygiene or cleanliness?",
}
PHRASINGS = [
    "Should the café's owner reply to this review today?",
    "Is this review serious enough that the owner should answer it in person today?",
    "Would leaving this review unanswered today harm the café?",
]


def ask_all(questions: list[str], review: str) -> list[bool]:
    """Every question in its own request, all at the same time, answers in order."""
    with ThreadPoolExecutor() as pool:
        return list(pool.map(lambda q: parse(review, YesNo, q, small=True).yes, questions))


def section(review: str) -> dict[str, bool]:
    return dict(zip(CHECKS, ask_all(list(CHECKS.values()), review)))


def needs_reply(review: str) -> bool:
    return sum(ask_all(PHRASINGS, review)) >= 2  # the majority of three
