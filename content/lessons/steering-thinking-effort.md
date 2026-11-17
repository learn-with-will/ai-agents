---
slug: steering-thinking-effort
title: "Steering Reasoning with Thinking Effort"
topic: prompting-and-structure
kind: api
summary: "Configure adaptive thinking and effort parameters to scale model reasoning capacity dynamically for complex agent tasks."
tags: [prompting, thinking, reasoning, effort]
related: [agent-system-prompts, explicit-instructions, why-structured-output]
---
> **In one line:** Control model reasoning depth on frontier thinking models using adaptive thinking and the output_config.effort parameter.

## The idea

Frontier models (such as Claude 3.7 Sonnet and Claude Opus 5) feature **extended thinking** capabilities, allowing the model to generate internal chain-of-thought tokens before committing to an action or tool call.

On current thinking models, legacy sampling hyperparameters like `temperature` and `top_p`—as well as fixed assistant message prefilling—have been retired. Instead, developers steer model deliberation through **adaptive thinking** and the **`output_config.effort`** parameter. Setting a higher effort level instructs the model to spend more compute exploring edge cases, planning execution paths, and self-critiquing proposed tool inputs.

| Effort Level | Relative Token Overhead | Best Used For |
|---|---|---|
| **Low** (`"low"`) | Minimal thinking tokens | Simple classification, fast routing, straightforward tool calls |
| **Medium** (`"medium"`) | Balanced deliberation | Multi-step tool planning, code review, data extraction |
| **High** (`"high"`) | Deep exploration | Complex architecture design, intricate bug root-cause analysis |

## See it

Configuring adaptive thinking effort in the Messages API:

```python
from anthropic import Anthropic

client = Anthropic()

# Configure deep thinking effort for complex planning
response = client.messages.create(
    model="claude-opus-5",
    max_tokens=4096,
    thinking={"type": "adaptive"},
    output_config={"effort": "high"},
    messages=[
        {"role": "user", "content": "Design a fault-tolerant multi-region failover plan."}
    ]
)

# Thinking tokens appear in a dedicated ThinkingBlock
for block in response.content:
    if block.type == "thinking":
        print("Internal Deliberation:", block.thinking[:200], "...")
    elif block.type == "text":
        print("Final Output:", block.text)
```

## Go deeper

Thinking tokens are billed as output tokens, so higher effort increases both request latency and cost. However, for difficult agent tasks involving multi-step dependency graphs or fragile API schemas, high effort drastically reduces downstream errors, lowering total cost-per-completed-task.

> **Note:** Thinking blocks are visible in the API response but must not be modified or injected by client code. Always preserve original thinking blocks when resending multi-turn history.

## Watch out

- Attempting to pass retired `temperature` or `prefill` parameters when extended thinking is enabled.
- Setting `max_tokens` lower than the thinking budget, causing the request to fail before generating text.

## Remember

- Current thinking models replace temperature tuning with adaptive thinking and `output_config.effort`.
- Higher effort scales internal reasoning tokens for complex planning and error recovery.
- Thinking tokens count as output tokens; balance deliberation depth against latency requirements.
