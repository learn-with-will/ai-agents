# cafe/limits.py
import time
from dataclasses import dataclass, field
from anthropic.types import Usage


@dataclass
class Limits:
    max_steps: int = 10
    max_seconds: float = 60.0
    max_tokens: int = 200_000  # input + output, summed over the whole run
    started: float = field(default_factory=time.monotonic)
    steps: int = 0
    tokens: int = 0

    def record(self, usage: Usage) -> None:
        self.steps += 1
        self.tokens += usage.input_tokens + usage.output_tokens

    def exceeded(self) -> str | None:
        if self.steps >= self.max_steps:
            return "step limit"
        if time.monotonic() - self.started > self.max_seconds:
            return "time limit"
        if self.tokens >= self.max_tokens:
            return "token limit"
        return None
