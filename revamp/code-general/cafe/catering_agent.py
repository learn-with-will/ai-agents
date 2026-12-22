# cafe/catering_agent.py
import json
from pathlib import Path
from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field, ValidationError
from cafe.catering import CATERING, FRIDAY_STOCK
from cafe.limits import Limits
from cafe.llm import parse
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool
from cafe.quote_check import check_quote
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tool_loop import run_loop

TOOLS = PLANNER_TOOLS + [SEARCH_TOOL]
SYSTEM = PLANNER_SYSTEM + """
Read the catering notes with search_cafe_docs first: notice, minimum order, vegan
options, delivery. Every guest needs one main; vegan guests need a vegan main. Quote the
full quantities. If an item is short on Friday, say how many more are needed."""
DRAFT_FILE = Path("supplier_order_draft.json")


def run_tool(name: str, args: dict[str, Any]) -> str:
    return run_search(args["query"]) if name == "search_cafe_docs" else run_planner_tool(name, args)


class QuoteLine(BaseModel):
    model_config = ConfigDict(extra="forbid")
    item: Literal["vegan wrap", "chicken sandwich", "cheese sandwich", "fruit cup", "lemonade"]
    quantity: int = Field(ge=1, description="Portions the customer needs.")


class CateringQuote(BaseModel):
    model_config = ConfigDict(extra="forbid")
    guests: int = Field(description="All guests, vegan guests included.")
    vegan_guests: int
    lines: list[QuoteLine]
    notes: list[str] = Field(description="What the customer must know or decide.")


def review(quote: CateringQuote) -> tuple[float, dict[str, int], str]:
    lines = [line.model_dump() for line in quote.lines]
    known = [line for line in lines if line["item"] in CATERING]
    total = round(sum(CATERING[l["item"]]["price"] * l["quantity"] for l in known), 2)
    short = {l["item"]: l["quantity"] - FRIDAY_STOCK[l["item"]] for l in known
             if l["quantity"] > FRIDAY_STOCK[l["item"]]}
    return total, short, check_quote(lines, quote.guests, quote.vegan_guests, total)


def plan_catering(request: str) -> None:
    answer = run_loop(SYSTEM, TOOLS, run_tool, [request], Limits(max_steps=20, max_seconds=300))
    print("Agent:", answer)
    try:
        quote = parse(f"Customer's request:\n{request}\n\nProposed answer:\n{answer}", CateringQuote,
                      "Write the proposed catering quote as data. Don't change it.")
    except (ValidationError, RuntimeError) as problem:
        print("No valid quote came back, a person takes over:", problem)
        return
    total, short, report = review(quote)
    print(f"Quote: {quote.model_dump_json()}\nTotal (by code): €{total:.2f}\n{report}")
    if short:
        draft = {"status": "DRAFT, not sent: the owner has to approve it", "items": short}
        DRAFT_FILE.write_text(json.dumps(draft, indent=2), encoding="utf-8")
        print(f"Supplier order draft saved to {DRAFT_FILE}")
