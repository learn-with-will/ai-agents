---
slug: sdk-and-environment
title: "SDK Installation and Environment Setup"
topic: foundations
kind: tool
summary: "Install the official Anthropic SDKs for Python and TypeScript and manage API credentials securely through environment variables."
tags: [foundations, sdk, setup, security]
related: [first-messages-call, anatomy-of-a-response, roles-and-multi-turn]
---
> **In one line:** Install the official Anthropic SDK and supply credentials through the ANTHROPIC_API_KEY environment variable.

## The idea

All modern agent systems interact with frontier models via managed API endpoints. The official Anthropic SDK provides typed client bindings, automated retry logic with jitter, streaming helpers, and schema parsing utilities for both Python and TypeScript runtimes.

Authentication relies on API keys provided via environment variables. The SDK automatically reads `ANTHROPIC_API_KEY` from the host environment, preventing secrets from leaking into source code repositories, client-side bundles, or CI logs.

| Package Ecosystem | Installation Command | Client Import |
|---|---|---|
| **Python 3.10+** | `pip install anthropic` | `from anthropic import Anthropic` |
| **Node.js / TS** | `npm install @anthropic-ai/sdk` | `import Anthropic from '@anthropic-ai/sdk';` |

When setting up your development environment, store keys in a local `.env` file that is strictly excluded from version control via `.gitignore`. In team environments, use a secret manager (such as AWS Secrets Manager, Doppler, or HashiCorp Vault) to inject credentials into your deployment environments dynamically.

## See it

Set your environment secret and instantiate the client in Python or TypeScript:

```bash
# Configure environment credentials in shell
export ANTHROPIC_API_KEY="sk-ant-api03-xxxx..."
```

```python
# Python: The client automatically loads ANTHROPIC_API_KEY
import os
from anthropic import Anthropic

client = Anthropic()  # Reads os.environ.get("ANTHROPIC_API_KEY")

# Verify connection with a minimal request
response = client.messages.create(
    model="claude-opus-5",
    max_tokens=50,
    messages=[{"role": "user", "content": "Ping"}]
)
print("Connected successfully:", response.content[0].text)
```

## Go deeper

When developing in serverless or containerized environments (such as Docker, AWS Lambda, or Kubernetes), inject credentials using secrets managers rather than hardcoding `.env` files into container images. 

The Anthropic client supports custom configuration options including HTTP proxies, custom base URLs for internal gateways, connection timeouts, and max retry counts:

```python
client = Anthropic(
    timeout=30.0,      # 30-second request timeout
    max_retries=3,     # Exponential backoff on 429 and 5xx errors
)
```

> **Note:** Never commit API keys to version control. Add `.env` and `*.pem` patterns to your repository `.gitignore` immediately upon project setup.

## Watch out

- Hardcoding API keys into client code or committing `.env` files to public git repositories.
- Failing to configure client-side request timeouts, leading to frozen agent threads during network partitions.

## Remember

- Install the official Anthropic SDK via `pip install anthropic` or `npm install @anthropic-ai/sdk`.
- Store credentials in the `ANTHROPIC_API_KEY` environment variable; the SDK detects it automatically.
- Configure client timeouts and retry bounds to maintain system resilience under production load.
