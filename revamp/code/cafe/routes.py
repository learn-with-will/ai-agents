# cafe/routes.py
from collections.abc import Callable
from cafe.llm import complete
from cafe.router import classify

def to_staff(message: str) -> str:
    return "Thanks for your message. A member of staff will reply today."

def answer_complaint(message: str) -> str:
    return complete(message, system="Reply to a café customer's complaint: apologise, "
                    "name the problem, no promises of refunds, under 80 words.")

def answer_question(message: str) -> str:
    return complete(message, system="Answer questions about Corner Café briefly. If you "
                    "don't know the answer, say a member of staff will reply.")

ROUTES: dict[str, Callable[[str], str]] = {
    "order": to_staff,  # the order assistant takes over here (project 5.5)
    "complaint": answer_complaint, "question": answer_question, "other": to_staff}

def handle(message: str) -> tuple[str, str]:
    label = classify(message)
    return label, ROUTES[label](message)
