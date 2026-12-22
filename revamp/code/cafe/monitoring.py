# cafe/monitoring.py
from collections.abc import Sequence
from opentelemetry.sdk.trace import ReadableSpan


def summary(spans: Sequence[ReadableSpan]) -> dict[str, float]:
    def named(prefix: str) -> list[ReadableSpan]:
        return [s for s in spans if s.name.startswith(prefix)]

    def failed(some: list[ReadableSpan]) -> float:
        return round(sum(s.status.status_code.name == "ERROR" for s in some) / max(len(some), 1), 2)

    tasks, chats, tools = named("invoke_agent"), named("chat "), named("execute_tool")
    tokens = sum(int(str((s.attributes or {}).get(f"gen_ai.usage.{way}_tokens", 0)))
                 for s in chats for way in ("input", "output"))
    seconds = [((s.end_time or 0) - (s.start_time or 0)) / 1e9 for s in tasks]
    return {"tasks": len(tasks), "not finished": failed(tasks), "failed tool calls": failed(tools),
            "requests per task": round(len(chats) / max(len(tasks), 1), 1),
            "tokens per task": round(tokens / max(len(tasks), 1)),
            "slowest task, seconds": round(max(seconds, default=0.0), 1)}
