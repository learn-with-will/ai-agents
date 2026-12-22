# cafe/cited.py
from pydantic import BaseModel, ConfigDict, Field
from cafe.llm import parse


class Claim(BaseModel):
    model_config = ConfigDict(extra="forbid")
    statement: str = Field(description="One fact, in your own words.")
    source: str = Field(description="The source's name, exactly as given.")
    quote: str = Field(description="The words in the source that show it, copied exactly.")


class CitedAnswer(BaseModel):
    model_config = ConfigDict(extra="forbid")
    claims: list[Claim]
    not_found: list[str] = Field(description="Parts of the question the sources don't answer.")


def answer_with_sources(question: str, sources: dict[str, str]) -> CitedAnswer:
    text = "\n\n".join(f'<source name="{name}">\n{body}\n</source>' for name, body in sources.items())
    return parse(f"{text}\n\nQuestion: {question}", CitedAnswer,
                 "Answer only from the sources. Every claim needs an exact quote.")


def check_quotes(answer: CitedAnswer, sources: dict[str, str]) -> tuple[list[Claim], list[str]]:
    """The claims whose quote is really in the source, and what is wrong with the others."""
    good, problems = [], []
    for claim in answer.claims:
        body = " ".join(sources.get(claim.source, "").split()).lower()
        if claim.quote and " ".join(claim.quote.split()).lower() in body:
            good.append(claim)
        else:
            problems.append(f"no such quote in {claim.source!r}: {claim.quote!r}")
    return good, problems
