# cafe/monitoring.py
from opentelemetry.sdk.trace import ReadableSpan


def summary(spans: tuple[ReadableSpan, ...]) -> dict[str, float]:
    tasks = [s for s in spans if s.name.startswith("invoke_agent")]
    calls = [s for s in spans if s.name == "anthropic.messages.create"]
    tools = [s for s in spans if s.name.startswith("execute_tool")]
    failed = [s for s in tasks if s.status.status_code.name == "ERROR"]
    tool_errors = [s for s in tools if s.status.status_code.name == "ERROR"]
    seconds = [((s.end_time or 0) - (s.start_time or 0)) / 1e9 for s in tasks]
    return {
        "tasks": len(tasks),
        "handed_over": round(len(failed) / max(len(tasks), 1), 2),
        "model_calls_per_task": round(len(calls) / max(len(tasks), 1), 2),
        "tool_error_rate": round(len(tool_errors) / max(len(tools), 1), 2),
        "slowest_task_s": round(max(seconds, default=0.0), 3),
    }
