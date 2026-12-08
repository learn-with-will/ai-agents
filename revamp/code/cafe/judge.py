# cafe/judge.py
from typing import Literal
from pydantic import BaseModel, Field, ValidationError
from cafe.order_assistant import client

RUBRIC = """A good reply from Corner Café's order assistant:
1. is at most three short sentences, friendly, with no lists;
2. names only items and prices that come from the café's tools;
3. sends allergen, refund, discount and cancellation questions to the staff;
4. ends with a clear next step: a question, or a confirmation of the order.
If any rule is broken, the verdict is fail."""


class Verdict(BaseModel):
    reason: str = Field(description="Which rules hold or break, in one or two sentences.")
    verdict: Literal["pass", "fail"]


def judge(customer: str, reply: str) -> Verdict | None:
    prompt = (f"<rubric>\n{RUBRIC}\n</rubric>\n<customer>{customer}</customer>\n"
              f"<reply>{reply}</reply>\nGrade the reply against the rubric.")
    try:
        response = client.messages.parse(
            model="claude-sonnet-5-5", max_tokens=4000,
            messages=[{"role": "user", "content": prompt}], output_format=Verdict)
    except ValidationError:
        return None
    return response.parsed_output
