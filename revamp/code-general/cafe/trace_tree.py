# cafe/trace_tree.py
from collections.abc import Sequence
from opentelemetry.sdk.trace import ReadableSpan

SHOW = {"gen_ai.usage.input_tokens": "in", "gen_ai.usage.output_tokens": "out", "cafe.stop": "stop",
        "gen_ai.tool.call.arguments": "input", "gen_ai.tool.call.result": "result"}


def print_tree(spans: Sequence[ReadableSpan]) -> None:
    def show(span: ReadableSpan, depth: int) -> None:
        values = span.attributes or {}
        extra = " ".join(f"{label}={values[key]}" for key, label in SHOW.items() if key in values)
        failed = " [ERROR]" if span.status.status_code.name == "ERROR" else ""
        print(f"{'  ' * depth}{span.name}{failed} {extra}".rstrip())
        for child in sorted(spans, key=lambda s: s.start_time or 0):
            if child.parent and span.context and child.parent.span_id == span.context.span_id:
                show(child, depth + 1)

    for root in spans:
        if root.parent is None:
            show(root, 0)
