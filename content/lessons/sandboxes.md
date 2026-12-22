---
slug: sandboxes
title: "Sandboxes"
topic: guardrails
kind: concept
summary: "Code an agent writes should run where it can't do harm: a sandbox with its own files, little or no network and a short life, hosted by Anthropic or by you."
goal: "Explain what a sandbox limits, compare the code execution tool, Managed Agents environments and your own containers, and choose network settings for each."
requires: [built-in-tools, least-privilege]
aliases: [sandboxing-side-effects]
tags: [security, sandbox, code-execution, managed-agents]
related: [least-privilege, built-in-tools, managed-agents, data-exfiltration]
---
## Why you need it

> **Key idea:** code the agent **writes** is code nobody has reviewed, running on your behalf.

The owner asks: "Which items sold best on rainy days last month?" The most capable way to answer is
to let the agent write a short program that reads the sales file and counts. That's powerful, and
it's also the riskiest thing in this course: the agent writes a program, and something runs it.

If that something is the café's own office computer, a confused or injected agent could delete files,
read the owner's documents or send them somewhere. OWASP's *Top 10 for Agentic Applications 2026* lists
this as ASI05, **Unexpected Code Execution**. The answer is a **sandbox**.

## What a sandbox limits

> **Key idea:** a sandbox decides what code **can reach**, not what it intends.

> **Sandbox:** a separate, restricted place to run code, with its own files and limited access to the
> network and to everything else, thrown away when the work is done.

A sandbox doesn't check whether the agent's code is good. It makes sure the code can't reach much:

| Limit | What it prevents |
|---|---|
| Its own files | reading or deleting the café's files |
| Little or no network | sending data out, calling other systems |
| A short life | leftovers between unrelated jobs |
| Resource limits | one program hogging the machine |

The network limit matters most for this chapter: it's the "way out" from lesson 15.2. Code that can't
reach the internet can't leak what it reads.

## Anthropic's code execution tool

> **Key idea:** the **simplest** sandbox is one Anthropic runs for you.

The code execution tool (lesson 4.4) is a server tool: Claude writes Python or Bash, and it runs on
Anthropic's infrastructure, not yours. Its documentation describes the container: "All operations run
in a secure, sandboxed container. The container has no internet access, so Claude can't download
packages at runtime: only the pre-installed libraries are available."

Three details from the same page shape how you use it, as of December 2026:

- Each request runs "in a new container unless you pass an earlier response's container ID back".
- Container data is "retained up to 30 days".
- You upload files for it (the sales file) through the Files API; it has no access to your computer.

For the rainy-day question, that's a good fit: upload last month's sales, let Claude write and run its
analysis, and read the answer. The café's machine never runs the code.

## Managed Agents environments

> **Key idea:** with Managed Agents, **you** choose the sandbox's network, and the default is open.

Managed Agents (lesson 20.3, beta as of December 2026) give each session a sandbox where the agent's
bash and file tools run. The docs: "each session gets its own isolated sandbox (a fresh Linux
container)." You describe it once as an **environment**, including its network:

| Networking | What the sandbox can reach |
|---|---|
| `limited` | only the hosts you list |
| `unrestricted` | the internet, except a general blocklist |

One sentence in the docs deserves attention: "Set `networking` explicitly in API requests; a create
request that omits it gets `unrestricted`." (The Console's form, by contrast, starts with Limited.)
So write it down every time:

```python
# cafe/sandbox_env.py
import anthropic

client = anthropic.Anthropic()

environment = client.beta.environments.create(
    name="cafe-reports",
    config={
        "type": "cloud",
        "networking": {"type": "limited", "allowed_hosts": ["cornercafe.example"]},
    },
)
print(f"Environment ID: {environment.id}")
```

This code type-checks against the SDK but wasn't run: creating an environment needs an account. The
docs list what unrestricted networking risks, including "Anything in the sandbox can leave it" and
"Fetched content can steer the agent", and end with the line quoted in lesson 16.1: "Model behavior is
not a security control." They also note that the default permission policy for the agent's tools is
`always_allow`, so commands run without approval unless you change it (lesson 16.4).

## Your own containers

> **Key idea:** when you host the sandbox, the **same** limits are your job.

The Claude Agent SDK (lesson 20.2) and self-hosted agents run tools on machines you control. Then the
sandbox is yours to build, typically a container (such as Docker) started for one job:

- mount only the folder the job needs, read-only where possible;
- no network, or only the hosts the job needs;
- no credentials inside except a narrowly scoped one (lesson 16.2);
- remove the container when the job ends.

Managed Agents can also use self-hosted sandboxes; the docs call them "Self-hosted sandboxes" and
compare the options on a separate page.

> **You might think:** "The agent only runs analysis code, so a sandbox is overkill."
>
> **Actually:** the code is written by a model that may have read untrusted content. A sandbox makes
> the question "what could this code do?" have a small answer, whatever the code turns out to be.

## Common mistakes

- **Running agent-written code on your own machine.** Use a sandbox: Anthropic's, or a container you
  start for the job.
- **Leaving network access open.** A sandbox with internet access is a way out for any data it holds.
  Use `limited` and list hosts.
- **Omitting `networking` when creating a Managed Agents environment.** Through the API, that means
  `unrestricted`.
- **Putting secrets in the sandbox.** Anything inside can be read by the code and, with a network,
  sent out.

## Recap

- A sandbox limits what code can reach: its own files, little or no network, a short life.
- Anthropic's code execution tool runs code in a container with no internet access.
- Managed Agents environments run each session in a fresh container; set `networking` to `limited`
  explicitly.
- Self-hosted agents need containers you configure the same way.
- The network limit closes the "way out" from lesson 15.2.

**You now know where agent-written code should run.** Next, lesson 16.4 adds the last guardrail: a
person who says yes before risky actions.
