# cafe/router.py
from collections.abc import Callable
from typing import Literal
from pydantic import BaseModel, ConfigDict
from cafe.llm import complete, parse

SORTER = ("You sort messages sent to Corner Café. order = wants to buy something now; "
          "complaint = unhappy with something that happened; question = asks for "
          "information; other = anything else.")


class Sorted(BaseModel):
    model_config = ConfigDict(extra="forbid")
    label: Literal["order", "complaint", "question", "other"]


def classify(message: str) -> str:
    return parse(message, Sorted, SORTER, small=True).label


def to_staff(message: str) -> str:
    return "Thanks for your message. A member of staff will reply today."


def answer_complaint(message: str) -> str:
    return complete(message, "Reply to a café customer's complaint: apologise, name the "
                    "problem, no promises of refunds, under 60 words.")


ROUTES: dict[str, Callable[[str], str]] = {
    "order": to_staff,  # the order assistant takes over here (project 5.5)
    "question": to_staff,  # the knowledge assistant takes over here (lesson 10.5)
    "complaint": answer_complaint, "other": to_staff}


def handle(message: str) -> tuple[str, str]:
    label = classify(message)
    return label, ROUTES[label](message)
