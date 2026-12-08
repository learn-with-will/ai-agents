# cafe/trace_tree.py
from opentelemetry.sdk.trace import ReadableSpan

SHOW = ("anthropic.message.stop_reason", "cafe.tool.input", "cafe.tool.output")


def print_tree(spans: tuple[ReadableSpan, ...]) -> None:
    by_parent: dict[int | None, list[ReadableSpan]] = {}
    for s in spans:
        parent = s.parent.span_id if s.parent else None
        by_parent.setdefault(parent, []).append(s)

    def show(span: ReadableSpan, depth: int) -> None:
        attrs = span.attributes or {}
        extra = " ".join(f"{k.split('.')[-1]}={attrs[k]}" for k in SHOW if k in attrs)
        status = "" if span.status.status_code.name == "UNSET" else f" [{span.status.status_code.name}]"
        print(f"{'  ' * depth}{span.name}{status} {extra}".rstrip())
        children = by_parent.get(span.context.span_id, []) if span.context else []
        for child in sorted(children, key=lambda c: c.start_time or 0):
            show(child, depth + 1)

    for root in by_parent.get(None, []):
        show(root, 0)
