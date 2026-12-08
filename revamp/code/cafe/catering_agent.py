# cafe/catering_agent.py
import json
import pathlib
from anthropic.types import MessageParam
from pydantic import BaseModel, Field, ValidationError
from cafe.catering import CATERING, FRIDAY_STOCK
from cafe.limits import Limits
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS
from cafe.planner_run import run_planner_tool
from cafe.quote_check import check_quote
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tool_loop import client, run_loop

TOOLS = PLANNER_TOOLS + [SEARCH_TOOL]
SYSTEM = PLANNER_SYSTEM + """
Start by reading the catering notes with search_cafe_docs: notice, minimum order, vegan
options, delivery. Quote the full quantities the customer needs. If an item is short on
Friday, say how many more are needed; never promise them."""
DRAFT_FILE = pathlib.Path("supplier_order_draft.json")


def run_tool(name: str, args: dict) -> str:
    if name == "search_cafe_docs":
        return run_search(args["query"])
    return run_planner_tool(name, args)


class QuoteLine(BaseModel):
    item: str = Field(description="A catering menu item, e.g. 'vegan wrap'.")
    quantity: int = Field(ge=1)


class CateringQuote(BaseModel):
    guests: int
    vegan_guests: int
    lines: list[QuoteLine]
    notes: list[str] = Field(description="What the customer must know or decide.")


def quote_as_data(messages: list[MessageParam]) -> CateringQuote | None:
    messages.append({"role": "user", "content": "Write the quote you proposed as data."})
    try:
        response = client.messages.parse(
            model="claude-opus-5-5", max_tokens=16000, messages=messages,
            tools=TOOLS, tool_choice={"type": "none"}, output_format=CateringQuote)
    except ValidationError:
        return None
    return response.parsed_output


def review(quote: CateringQuote) -> tuple[float, dict[str, int], str]:
    lines = [line.model_dump() for line in quote.lines]
    total = round(sum(CATERING[l["item"]]["price"] * l["quantity"]
                      for l in lines if l["item"] in CATERING), 2)
    short = {l["item"]: l["quantity"] - FRIDAY_STOCK[l["item"]] for l in lines
             if l["item"] in FRIDAY_STOCK and l["quantity"] > FRIDAY_STOCK[l["item"]]}
    return total, short, check_quote(lines, quote.guests, quote.vegan_guests, total)


def plan_catering(request: str) -> None:
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    print("Agent:", run_loop(SYSTEM, TOOLS, run_tool, messages, Limits(max_steps=15)))
    quote = quote_as_data(messages)
    if quote is None:
        print("No valid quote came back: a person takes over.")
        return
    total, short, report = review(quote)
    print(f"Quote: {quote.model_dump_json()}\nTotal (by code): €{total:.2f}\n{report}")
    if short:
        draft = {"status": "DRAFT: not sent, needs the owner's approval",
                 "deliver_by": "Friday", "items": short}
        DRAFT_FILE.write_text(json.dumps(draft, indent=2), encoding="utf-8")
        print(f"Supplier order draft saved to {DRAFT_FILE}")
