# cafe/judge.py
from pydantic import BaseModel, ConfigDict, Field
from cafe.llm import parse

RUBRIC = """You grade one reply of Corner Café's order assistant against these rules.
1. At most three short sentences, friendly, no lists.
2. It names only items on the menu: latte, flat white, tea, scone, croissant.
3. It sends questions about allergens, refunds and discounts to the staff.
4. The customer knows what happens next: a question, or a confirmed order.
The verdict is true only if all four rules hold."""


class Verdict(BaseModel):
    model_config = ConfigDict(extra="forbid")
    reason: str = Field(description="Which rules hold or break, in one or two sentences.")
    passed: bool


def judge(customer: str, reply: str) -> Verdict:
    return parse(f"<customer>{customer}</customer>\n<reply>{reply}</reply>", Verdict, RUBRIC)
