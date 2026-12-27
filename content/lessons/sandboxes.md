---
slug: sandboxes
title: "Sandboxes"
topic: guardrails
kind: concept
summary: "Code that an agent writes should run where it can't do harm: what a sandbox limits, how to start one yourself, and what providers offer."
goal: "Explain what a sandbox limits, compare a container of your own with a provider's sandbox, and choose the network access for each."
requires: [built-in-tools, least-privilege]
youtube: ms3QSNWWJcU
youtubeLength: "2:36"
aliases: [sandboxing-side-effects]
tags: [security, sandbox, code-execution, containers]
related: [least-privilege, built-in-tools, managed-agents, data-exfiltration]
api: ["docker run", "--network none"]
---
## Why you need it

The owner asks: "Which items sold best on rainy days last month?" An agent could answer by writing a short program that reads the sales files and counts. That is powerful. It also means that a program nobody has read runs in the café's name.

If it runs on the office computer, a confused or attacked agent could delete files, read documents or send them somewhere.

> **Sandbox:** a separate, restricted place to run code, with its own files and little or no access to anything else.

## What a sandbox limits

It doesn't judge the code. It makes sure the code can't reach much:

| Limit | What it prevents |
|---|---|
| Its own files | reading or deleting yours |
| Little or no network | sending data out |
| A short life | leftovers for the next job |
| Limited memory and time | one program blocking the machine |

The network matters most. It is the way out from lesson 15.2.

## A container on your own computer

A container runs a program apart from the rest of the system. With [Docker](https://docs.docker.com/reference/cli/docker/container/run/), one command starts one for a single job:

```bash
docker run --rm --network none --memory 512m --read-only \
  --mount type=bind,src="$PWD/sales",dst=/sales,readonly \
  --mount type=bind,src="$PWD/job",dst=/job,readonly \
  python:3.13-slim python /job/analysis.py
```

- `--rm` deletes the container when the job ends.
- `--network none` cuts it off from the network.
- `--memory` limits the memory, and `--read-only` keeps the program from changing the container's own files.
- The two mounts share only the sales files and the program, and neither can be changed.

We checked these options in Docker's documentation and didn't run the command for this lesson. Containers share the kernel of your system, so for code from people you don't trust, look for stronger isolation, such as a virtual machine.

## A sandbox from the provider

All three hosted providers can run code that their model writes, on their own servers (lesson 4.4):

| Provider | Tool |
|---|---|
| Gemini | [code execution](https://ai.google.dev/gemini-api/docs/code-execution) |
| OpenAI | [code interpreter](https://developers.openai.com/api/docs/guides/tools-code-interpreter) |
| Claude | [code execution tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) |

Your computer never runs the program. In return, the files you want analyzed have to go to the provider. Anthropic states that its container has no internet access. For the others, read what the page says at the time you use it.

Hosted agent services (lesson 20.3) also come with sandboxes, and there the network can be open. Google's docs say that outgoing access is
[unrestricted by default](https://ai.google.dev/gemini-api/docs/agents) in its preview, and Anthropic's docs say the same about environments created without a network setting. So set it yourself, every time.

> **You might think:** "The agent only runs harmless calculations."
>
> **Actually:** it runs whatever it writes, and what it writes depends on what it has read. In a sandbox, "what could this code do?" has a short answer.

## Which one to use

| Situation | Choice |
|---|---|
| Data may leave your computer, and you want little work | the provider's sandbox |
| Data must stay with you | a container without a network |
| Only a few fixed questions | no generated code, just a tool for each |

The last row is easy to forget. If the owner always asks the same three questions, write three functions. Then no unknown code runs at all.

## Common mistakes

- Running generated code directly on your computer.
- Leaving the network open.
- Sharing the whole disk when one folder is enough.
- Putting keys or passwords into the sandbox. The code can read them.

## Recap

- Code that a model writes should run in a sandbox.
- A sandbox limits files, network, time and memory. It doesn't check the code.
- You can start a container yourself or use a provider's sandbox.
- Always set the network access yourself.
- For fixed questions, ordinary tools are safer than generated code.

Next, lesson 16.4 puts a person in front of risky actions.
