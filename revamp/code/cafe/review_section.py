# cafe/review_section.py
import asyncio
from cafe.review_checks import ask

CHECKS = {
    "allergy": "Does this café review mention an allergic reaction or an allergen?",
    "staff": "Does this café review complain about a member of staff?",
    "hygiene": "Does this café review mention dirt, hygiene or cleanliness?",
}


async def section(review: str) -> dict[str, bool]:
    answers = await asyncio.gather(*(ask(q, review) for q in CHECKS.values()))
    return dict(zip(CHECKS, answers))
