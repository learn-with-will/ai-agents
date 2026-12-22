# cafe/llm.py
from typing import TypeVar
from pydantic import BaseModel
from cafe.config import get_model

T = TypeVar("T", bound=BaseModel)


def complete(prompt: str, system: str = "Be brief.", small: bool = False) -> str:
    """One request: a prompt in, the finished text out."""
    reply = get_model(small).reply(system, [prompt], [])
    if reply.stop != "answer":
        raise RuntimeError(f"no finished answer: {reply.stop}")
    return reply.text.strip()


def parse(prompt: str, kind: type[T], system: str = "Be brief.", small: bool = False) -> T:
    """One request: a prompt in, an object of your Pydantic class out."""
    reply = get_model(small).reply(system, [prompt], [], schema=kind.model_json_schema())
    if reply.stop != "answer":
        raise RuntimeError(f"no finished answer: {reply.stop}")
    return kind.model_validate_json(reply.text)
