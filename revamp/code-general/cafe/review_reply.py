# cafe/review_reply.py
from pydantic import BaseModel, ConfigDict, Field
from cafe.llm import complete, parse

WRITER = ("You reply to bad reviews for Corner Café's owner: apologise, name the customer's "
          "actual problem, offer to talk in person, no refunds or free food, under 60 words.")
EVALUATOR = "You check a café's reply to a bad review against three criteria. Be strict."


class Verdict(BaseModel):
    model_config = ConfigDict(extra="forbid")
    apologises: bool = Field(description="The reply says sorry.")
    names_problem: bool = Field(description="It names what went wrong for this customer.")
    offers_free_things: bool = Field(description="It offers a refund, a discount or free food.")


def problems_in(review: str, reply: str) -> list[str]:
    v = parse(f"Review:\n{review}\n\nReply:\n{reply}", Verdict, EVALUATOR)
    checks = [(v.apologises, "Say sorry."), (v.names_problem, "Name what went wrong."),
              (not v.offers_free_things, "Offer no refund, discount or free food."),
              (len(reply.split()) < 60, "Stay under 60 words.")]  # counted in code
    return [advice for passed, advice in checks if not passed]


def reply_to_review(review: str, rounds: int = 3) -> tuple[str, bool]:
    feedback = ""
    reply = ""
    for n in range(1, rounds + 1):
        reply = complete(f"Review:\n{review}{feedback}", WRITER)
        problems = problems_in(review, reply)
        print(f"round {n}: {reply}\n  problems: {problems}")
        if not problems:
            return reply, True
        feedback = f"\n\nYour last version:\n{reply}\nFix this:\n" + "\n".join(problems)
    return reply, False  # the owner reads it before it is posted
