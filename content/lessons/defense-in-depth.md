---
slug: defense-in-depth
title: "Defense in Depth: Layered Agent Guardrails"
topic: safety-and-security
kind: concept
summary: "Implement defense-in-depth security architectures that layer input sanitization, model steering, tool permissions, and output filters."
tags: [safety, security, defense-in-depth, guardrails]
related: [least-privilege-tooling, sandboxing-side-effects, human-in-the-loop]
---
> **In one line:** Defense in depth layers security controls at every boundary: input validation, model constraints, tool permissions, and output screening.

## The idea

A common security blunder in agent engineering is relying solely on the system prompt for safety: `"You are a safe assistant. Never delete user files."` An attacker with clever prompt injection can bypass system instructions with ease. System prompts are soft constraints, not security perimeters.

**Defense in Depth** treats the LLM as an untrusted, probabilistic component operating inside a hardened software envelope.

Security controls must be enforced at four distinct architectural layers:
1. **Layer 1 (Input Guardrails):** Validate, sanitize, and rate-limit incoming user inputs before they ever reach the model.
2. **Layer 2 (Model Steering):** Explicit system instructions, boundary rules, and constrained decoding schemas.
3. **Layer 3 (Tool Permissions & Sandboxing):** Deterministic code enforcement of what tools can do (least privilege, read-only DB connections, sandboxed execution).
4. **Layer 4 (Output Screening):** Programmatic regex and secret scanners (e.g. detect API keys, PII, or forbidden words) before output is emitted to users or external APIs.

| Security Layer | Enforced By | Bypassed by Prompt Injection? |
|---|---|---|
| **System Prompt Rules** | LLM Attention | Yes (probabilistic constraint) |
| **Tool Execution Permissions** | Python / OS Kernel | **No** (deterministic code constraint) |
| **Network Sandboxing** | Linux cgroups / Docker | **No** (infrastructure constraint) |
| **Output Regex Scanners** | Application Middleware | **No** (deterministic code constraint) |

## See it

Implementing defense-in-depth output filtering to catch leaked secrets:

```python
import re

API_KEY_REGEX = r"sk-[a-zA-Z0-9]{32,}"
SSN_REGEX = r"\d{3}-\d{2}-\d{4}"

def output_guardrail_filter(model_output: str) -> str:
    # Deterministic check for leaked API credentials
    if re.search(API_KEY_REGEX, model_output):
        raise SecurityException("CRITICAL: Model attempted to leak an API secret.")
        
    # Redact sensitive Personally Identifiable Information (PII)
    sanitized = re.sub(SSN_REGEX, "[REDACTED_SSN]", model_output)
    return sanitized
```

## Go deeper

The core rule of AI security: **Never grant an agent permission in software that you would not grant to an untrusted intern.** If the agent should not delete database tables, do not rely on the prompt to forbid it; connect the agent to a database user that physically lacks `DROP` and `DELETE` privileges.

> **Tip:** Run security unit tests (red-teaming suites) that deliberately attempt to trick your agent into violating safety boundaries before deploying to production.

## Watch out

- Assuming a prompt-level safety rule is an unbreakable security guarantee.
- Disabling output validation scanners in internal developer tools, creating data leak pathways.

## Remember

- System prompt safety rules are probabilistic and can be subverted by prompt injection.
- Defense in depth enforces deterministic security controls at inputs, tools, and outputs.
- Restrict tool privileges at the database, OS, and network layers rather than in prompt text.
