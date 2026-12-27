---
slug: traces
title: "Traces"
topic: observability
kind: task
summary: "Record every step of an agent's run as a trace with OpenTelemetry: one span for the task, one for each model request and one for each tool call."
goal: "Record an agent's model requests and tool calls as spans without changing its loop, and read the trace of one run."
requires: [the-agent-loop, project-order-assistant, long-term-memory]
youtube: FPJJ5SNIJRc
youtubeLength: "2:39"
api: ["start_as_current_span", "TracedModel", "traced"]
aliases: [why-agents-need-tracing, structured-trace-anatomy]
tags: [observability, tracing, opentelemetry, debugging]
related: [agent-that-did-the-wrong-thing, production-monitoring, agent-evals, agent-costs]
---
## Why you need it

A customer complains that the order assistant charged for teas they never ordered. The reply looked fine: "Sure, three teas it is." What did the assistant really do? Which tools did it call, with which inputs, and what came back? The reply doesn't say, and the conversation is gone.

In earlier lessons you watched `[tool]` lines in your terminal. For an agent that serves customers all day, you need the same information for every run, stored and searchable.

> **Trace:** the record of one task from start to finish, made of timed steps.

> **Span:** one step in a trace, such as a model request or a tool call, with a start, an end and some details.

> **OpenTelemetry:** an open standard, with libraries for many languages, for recording traces and other measurements.

Many monitoring services read OpenTelemetry data, so your code doesn't depend on one of them. The project also defines [names for AI systems](https://github.com/open-telemetry/semantic-conventions-genai). In December 2026 they had the status "Development", so they can still change.

## The tree of an agent

Spans can contain other spans. For an agent, three kinds are enough:

| Span | One for each |
|---|---|
| `invoke_agent order_assistant` | customer message |
| `chat qwen3:8b` | model request |
| `execute_tool check_stock` | tool call |

## Two wrappers

You don't have to change the loop. The model and the tool function each get a wrapper that opens a span, calls the original and closes the span. Install the library with `pip install opentelemetry-sdk`:

```python
# cafe/tracing.py (part 1 of 3)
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
```

For this lesson, the finished spans stay in memory. In a real system, you would use an exporter that sends them to a monitoring service.

```python
# cafe/tracing.py (part 2 of 3)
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
```

```python
# cafe/tracing.py (part 3 of 3)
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
```

`TracedModel` has the same `reply` method as every other model, so it works with all the adapters. `traced` does the same for a tool function. The names that start with `gen_ai.` come from OpenTelemetry's list. `cafe.stop` is our own.

The last piece is a span around the whole task:

```python
# cafe/traced_assistant.py
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Model, Tool
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tool_loop import RunTool, run_loop
from cafe.tools import TOOLS, run_tool
from cafe.tracing import TracedModel, mark_failed, traced, tracer


def take_turn(messages: list[Message], task_id: str, tools: list[Tool] = TOOLS,
              run: RunTool = run_tool, limits: Limits | None = None,
              model: Model | None = None) -> str:
    with tracer.start_as_current_span("invoke_agent order_assistant") as task:
        task.set_attribute("gen_ai.operation.name", "invoke_agent")
        task.set_attribute("gen_ai.agent.name", "order_assistant")
        task.set_attribute("cafe.task.id", task_id)
        answer = run_loop(SYSTEM_PROMPT_WITH_EXAMPLES, tools, traced(run), messages,
                          limits or Limits(max_steps=8, max_seconds=120),
                          TracedModel(model or get_model()))
        if answer.startswith("[stopped"):
            mark_failed(answer)
        return answer
```

Spans that start inside another one become its children. If the loop ends at a limit, the task is marked as failed.

## Try it

A small helper prints the spans as a tree:

```python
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
```

```python
# try_trace.py
from cafe.trace_tree import print_tree
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

print("Café:", take_turn(["Two lattes and a scone, please."], task_id="order-0001"))
print_tree(SPANS.get_finished_spans())
```

With `qwen3:8b`:

```text
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'latte'}) -> 40 latte left.
  [tool] check_stock({'item': 'scone'}) -> 0 scone left.
Café: The scone is currently sold out, but we have croissants, teas, and other pastries available. Would you like to substitute the scone with one of these, or proceed with the lattes only?
invoke_agent order_assistant
  chat qwen3:8b in=707 out=190 stop=tools
  execute_tool get_menu input={} result={"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  chat qwen3:8b in=952 out=152 stop=tools
  execute_tool check_stock input={"item": "latte"} result=40 latte left.
  chat qwen3:8b in=1120 out=128 stop=tools
  execute_tool check_stock input={"item": "scone"} result=0 scone left.
  chat qwen3:8b in=1265 out=318 stop=answer
```

The first four lines are the log from the loop. Below them is the trace: one span for the task, with four requests and three tool calls inside. You can see how many tokens each request read and wrote. The request at the end stopped with an answer, and no order was placed, because the assistant asked about the scone first.

## Ready-made tracing

Agent SDKs record traces on their own. OpenAI's Agents SDK [does so by default](https://openai.github.io/openai-agents-python/tracing/) and sends them to OpenAI unless you switch that off or add your own destination. Google's ADK [supports OpenTelemetry](https://adk.dev/observability/), and so does Anthropic's Python package. Before you use any of them, find out what is recorded and where it goes.

## Common mistakes

- Recording only the model requests. In an agent, the tool calls tell half of the story.
- Leaving out the span for the task. The other spans then don't belong together.
- Recording customer data without having decided to. Inputs and results can contain names and addresses (lesson 18.3).
- Looking at traces only after something went wrong. Read a few good ones, so that you recognize a bad one.

## Recap

- A trace is the record of one task, and spans are its steps.
- For an agent, record the task, each model request and each tool call.
- Two wrappers are enough. The loop doesn't change.
- OpenTelemetry is an open standard that many services can read.
- Decide on purpose what you record.

Next, lesson 18.2 uses a trace to find a mistake.
