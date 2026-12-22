# cafe/tracing.py
import json
from typing import Any
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import SimpleSpanProcessor
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter
from opentelemetry.trace import Status, StatusCode
from cafe.model import Message, Model, Reply, Schema, Tool
from cafe.tool_loop import RunTool

SPANS = InMemorySpanExporter()  # keeps finished spans in memory; use OTLP in production
provider = TracerProvider()
provider.add_span_processor(SimpleSpanProcessor(SPANS))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("cafe")


class TracedModel:
    """Any model, with a span around every request."""

    def __init__(self, model: Model):
        self.model, self.name = model, getattr(model, "name", "model")

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        with tracer.start_as_current_span(f"chat {self.name}") as span:
            span.set_attribute("gen_ai.operation.name", "chat")
            span.set_attribute("gen_ai.request.model", self.name)
            reply = self.model.reply(system, messages, tools, schema)
            span.set_attribute("gen_ai.usage.input_tokens", reply.input_tokens)
            span.set_attribute("gen_ai.usage.output_tokens", reply.output_tokens)
            span.set_attribute("cafe.stop", reply.stop)
            return reply


def traced(run_tool: RunTool) -> RunTool:
    """Any tool function, with a span around every call."""
    def run(name: str, args: dict[str, Any]) -> str:
        with tracer.start_as_current_span(f"execute_tool {name}") as span:
            span.set_attribute("gen_ai.operation.name", "execute_tool")
            span.set_attribute("gen_ai.tool.name", name)
            span.set_attribute("gen_ai.tool.call.arguments", json.dumps(args))
            output = run_tool(name, args)  # an exception marks the span as failed
            span.set_attribute("gen_ai.tool.call.result", output)
            return output
    return run


def mark_failed(reason: str) -> None:
    trace.get_current_span().set_status(Status(StatusCode.ERROR, reason))
