---
slug: streaming-for-agents
title: "Token Streaming and Perceived Latency"
topic: cost-and-scale
kind: pattern
summary: "Implement token streaming to deliver instant user feedback, reduce perceived time-to-first-token, and prevent client connection timeouts."
tags: [streaming, latency, ux, websockets]
related: [agent-economics, cost-reduction-levers, concurrency-and-rate-limits]
---
> **In one line:** Stream agent output tokens incrementally to drop perceived latency from tens of seconds to milliseconds and prevent gateway connection timeouts.

## The idea

A multi-turn agent synthesizing complex research or writing a 500-line code module can spend 30 to 60 seconds generating tokens before emitting its final message. If the server waits for the entire completion before sending any response:
1. The user stares at a dead loading spinner and assumes the application has crashed.
2. Web proxies, load balancers, and Cloudflare gateways hit 30-second HTTP connection timeouts and terminate the request.

**Token Streaming** solves both issues. By streaming tokens incrementally over Server-Sent Events (SSE) or WebSockets, the user observes immediate feedback within 500 milliseconds (Time-to-First-Token, or TTFT). While streaming does not reduce total compute time or API bills, it radically transforms the user experience from unresponsive to interactive.

| Attribute | Buffered Response | Streamed Response |
|---|---|---|
| **Perceived Latency (TTFT)** | 15 – 45 seconds | 300 – 800 milliseconds |
| **HTTP Timeout Vulnerability** | High (gateways drop idle sockets) | Zero (active byte stream keeps socket alive) |
| **Tool Call Handling** | Model emits complete tool block | Stream events yield tool name, then parse partial JSON |
| **Total Computation Cost** | Identical | Identical |

## See it

Streaming messages and handling tool call events in Python with Anthropic:

```python
import anthropic

client = anthropic.Anthropic()

def stream_agent_turn(prompt: str):
    with client.messages.stream(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[{"role": "user", "content": prompt}]
    ) as stream:
        print("Agent: ", end="", flush=True)
        for text in stream.text_stream:
            # Yield token directly to client UI
            print(text, end="", flush=True)
        print()
        
    final_message = stream.get_final_message()
    return final_message

# Example execution showing instant incremental output
# stream_agent_turn("Summarize the benefits of token streaming.")
```

## Go deeper

Streaming agents require special handling when tools are invoked. The Anthropic SDK emits structured stream events: `content_block_start` (indicating whether text or a tool call is starting), `content_block_delta` (streaming JSON argument fragments), and `content_block_stop`. Production harnesses parse partial JSON arguments in real time so that UI components can show tool execution spinners the moment a tool call is decided.

> **Tip:** For web frontends, stream internal agent thinking blocks into a collapsible "Thinking..." drawer, while streaming user-facing answers directly into the primary chat bubble.

## Watch out

- Forgetting to close HTTP stream connections on unexpected exceptions, leaking server file descriptors.
- Modifying UI state on every individual character instead of buffering into 20ms chunks, causing browser UI lag.

## Remember

- Streaming reduces perceived latency (TTFT) from 30+ seconds to sub-second levels.
- Continuous SSE data streams prevent intermediate reverse proxies from dropping idle connections.
- Handle structured stream events to display tool execution state in real time.
