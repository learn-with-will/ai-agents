---
slug: traces
title: "Traces"
topic: observability
kind: task
summary: "Record every step of an agent run as an OpenTelemetry trace: one span per task, the SDK's span per model call, and one span per tool call."
goal: "Turn on the Anthropic SDK's OpenTelemetry spans, wrap the café's agent loop in a task span with a span per tool call, and read the resulting trace."
requires: [the-agent-loop, project-order-assistant]
api: ["start_as_current_span", "execute_tool", "anthropic.messages.create"]
aliases: [why-agents-need-tracing, structured-trace-anatomy]
tags: [observability, tracing, opentelemetry, debugging]
related: [agent-that-did-the-wrong-thing, production-monitoring, agent-evals, agent-costs]
---
## Why you need it

> **Key idea:** an agent's answer hides the **path** it took; a trace keeps the path.

A customer complains that the order assistant charged them for two teas they never ordered. Its
reply looked fine: "Sure, three teas it is." What did it actually do? Which tools did it call, with
which inputs, in which order, and what came back? The final reply doesn't say, and the conversation
in memory is gone once the chat ends.

In lesson 5.5 you watched `[tools]` lines scroll past in your terminal. That works on your laptop,
for one chat. In production you need the same information for every run, stored, searchable and
linked together. That's what a **trace** gives you.

## Traces and spans

> **Key idea:** a trace is a **tree** of timed steps.

Anthropic's OpenTelemetry overview defines both terms: "A *trace* is the full record of one request
through your system. A *span* is one step in a trace, such as a model request or a tool use."

> **OpenTelemetry:** a vendor-neutral standard (and set of libraries) for recording traces, metrics
> and logs, which most observability platforms can read.

Each span has a name, a start and end time, a status (OK, ERROR or unset) and **attributes**:
named values such as the model, the tool's name or the stop reason. Spans nest: a span started while
another is current becomes its child. For an agent, the natural tree is:

| Span | One per |
|---|---|
| `invoke_agent order_assistant` | customer message (a task) |
| `anthropic.messages.create` | model request |
| `execute_tool <name>` | tool call |

The names follow OpenTelemetry's generative-AI conventions, which as of December 2026 have the status
"Development" and live in their own repository. A tool span "SHOULD be `{gen_ai.operation.name}
{gen_ai.tool.name}`", and its operation name "SHOULD be `execute_tool`".

## Model-call spans

> **Key idea:** the Anthropic SDK **already** records a span for every request.

Anthropic's SDK can emit spans itself (a beta feature as of December 2026). The docs: "the Anthropic
SDK can emit a span for each request that it sends and each tool use that the tool runner runs." You
only register a **tracer provider**, the OpenTelemetry object that "creates spans and passes them to
your exporter", before the first call:

```python
# cafe/tracing.py
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import SimpleSpanProcessor
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter

SPANS = InMemorySpanExporter()  # keeps finished spans in memory; swap for OTLP in production


def setup() -> None:
    provider = TracerProvider()
    provider.add_span_processor(SimpleSpanProcessor(SPANS))
    trace.set_tracer_provider(provider)


tracer = trace.get_tracer("cafe")
```

For learning, the spans stay in memory so you can print them. In production you'd swap the exporter
for an OTLP exporter that sends them to your observability platform; the SDK calls stay the same.

By default the SDK records **metadata only**: model, stop reason, token counts, but no prompts or
replies. Recording content is an option (`content_mode`), and lesson 18.3 discusses when to use it.

## Task and tool spans

> **Key idea:** your code adds the spans **only** it knows about: the task and the tools.

The SDK traces requests, and its Tool Runner traces the tools it runs. The café's own loop runs its
tools itself, so it adds those spans, plus one span for the whole task. The file imports what
earlier lessons used, plus `Status` and `StatusCode` from `opentelemetry.trace`; part 1 is the tool
span:

```python
# cafe/traced_assistant.py (part 1 of 2)
def traced_tool(call: ToolUseBlock, run: RunTool = run_tool) -> ToolResultBlockParam:
    with tracer.start_as_current_span(f"execute_tool {call.name}") as span:
        span.set_attribute("gen_ai.operation.name", "execute_tool")
        span.set_attribute("gen_ai.tool.name", call.name)
        span.set_attribute("gen_ai.tool.call.id", call.id)
        span.set_attribute("cafe.tool.input", json.dumps(call.input))
        try:
            output = run(call.name, call.input)
        except Exception as error:
            span.set_status(Status(StatusCode.ERROR, type(error).__name__))
            return {"type": "tool_result", "tool_use_id": call.id,
                    "content": f"{type(error).__name__}: {error}", "is_error": True}
        span.set_attribute("cafe.tool.output", output)
        return {"type": "tool_result", "tool_use_id": call.id, "content": output}
```

`gen_ai.tool.call.id` holds the `tool_use` block's id, so a span can be matched to the exact call in
the conversation. The `cafe.` attributes are the café's own; they record what went in and came out.

```python
# cafe/traced_assistant.py (part 2 of 2)
def take_turn(messages: list[MessageParam], limits: Limits, task_id: str,
              tools: list[ToolParam] = TOOLS, run: RunTool = run_tool,
              system: str = SYSTEM_PROMPT_WITH_EXAMPLES) -> str:
    with tracer.start_as_current_span("invoke_agent order_assistant") as task:
        task.set_attribute("gen_ai.operation.name", "invoke_agent")
        task.set_attribute("gen_ai.agent.name", "order_assistant")
        task.set_attribute("cafe.task.id", task_id)
        while limits.exceeded() is None:
            response = client.messages.create(
                model="claude-opus-5-5", max_tokens=16000,
                system=system, tools=tools, messages=messages)
            limits.record(response.usage)
            messages.append({"role": "assistant", "content": response.content})
            if response.stop_reason == "end_turn":
                return "".join(b.text for b in response.content if b.type == "text")
            if response.stop_reason != "tool_use":
                task.set_status(Status(StatusCode.ERROR, f"stop_reason {response.stop_reason}"))
                return HANDOVER
            calls = [b for b in response.content if b.type == "tool_use"]
            messages.append({"role": "user", "content": [traced_tool(c, run) for c in calls]})
        task.set_status(Status(StatusCode.ERROR, "limit reached"))
        return HANDOVER
```

It's lesson 5.5's `take_turn` with three additions: the task span around everything, a span per tool
call, and an ERROR status when the run ends in a hand-over. Because the model call happens while
the task span is current, the SDK's span becomes its child automatically. The tool calls run one
after another here; spans started in other threads need the context passed along, so keep it simple
until you need the speed.

## Try it

Run one order with tracing on, then print the spans as a tree (`cafe/trace_tree.py` in the course
code is a small helper that indents each span under its parent):

```python
# try_trace.py
from cafe import tracing
tracing.setup()  # before the client makes its first request

from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.trace_tree import print_tree
from cafe.traced_assistant import take_turn

messages: list[MessageParam] = [{"role": "user", "content": "Two lattes and a scone, please."}]
print(take_turn(messages, Limits(max_steps=8), task_id="order-0001"))
print_tree(tracing.SPANS.get_finished_spans())
```

This was run against the course's stand-in model, which played Claude's part from a script. The
spans are real: the SDK created the `anthropic.messages.create` ones, the café's code the rest:

```text
Two lattes are ordered, €7.00. Sorry, the scones are sold out today.
invoke_agent order_assistant
  anthropic.messages.create [OK] stop_reason=tool_use
  execute_tool check_stock input={"item": "latte"} output=40 latte left.
  execute_tool check_stock input={"item": "scone"} output=0 scone left.
  anthropic.messages.create [OK] stop_reason=tool_use
  execute_tool place_order input={"item": "latte", "quantity": 2} output={"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
  anthropic.messages.create [OK] stop_reason=end_turn
```

Read it top to bottom and you have the whole run: three model calls, three tool calls, what each
tool got and returned. With a real key, the SDK's spans also carry the token counts
(`gen_ai.usage.input_tokens` and `gen_ai.usage.output_tokens`), which chapter 19 uses for cost.

## Common mistakes

- **Registering the tracer provider too late.** Requests made before `setup()` aren't traced. Set it
  up when the program starts.
- **Tracing only model calls.** For an agent, the tool calls are half the story; give each one a span
  with its name, input and result.
- **No task span.** Without one, a run's model calls and tool calls float as unrelated spans. Wrap
  each task so they share one trace.
- **Recording personal data without deciding to.** Tool inputs and outputs can hold names, orders
  and addresses. Choose what to record on purpose (lesson 18.3).

## Recap

- A trace is the record of one task; spans are its timed steps, nested in a tree.
- The Anthropic SDK emits a span per request once a tracer provider is registered (beta).
- Your loop adds a task span (`invoke_agent`) and a span per tool call (`execute_tool <name>`).
- Attributes such as `gen_ai.tool.call.id`, the stop reason and the tool's input and output make a
  trace readable.
- OpenTelemetry's generative-AI conventions are still in "Development" status as of December 2026.

**You now know how to record what an agent actually did.** Next, lesson 18.2 uses a trace to find
the step where an agent went wrong.
