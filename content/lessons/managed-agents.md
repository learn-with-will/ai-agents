---
slug: managed-agents
title: "Managed agents"
topic: deployment
kind: task
summary: "Let a provider run the loop and the sandbox: hosted agents from OpenAI, Google and Anthropic, what they cost, and what to check first."
goal: "Explain what a hosted agent takes off your hands, start one at a provider, and decide whether a job needs it."
requires: [agent-platforms, agent-frameworks]
youtube: LA-2rrNNftg
youtubeLength: "2:41"
api: ["agents.sessions.create", "environment"]
tags: [deployment, hosted-agents, sessions, schedules]
related: [agent-platforms, agent-frameworks, sessions-and-state, agent-costs]
---
## Why you need it

The owner wants a sales report every evening at 22:00. With the solutions so far, a computer of yours has to be on, with your code and its packages installed. If the office computer is off, there is no report.

A provider can run the whole agent for you: the loop, the tools for files and programs, and a sandbox to work in.

> **Hosted agent:** an agent whose loop and sandbox run on a provider's servers. You start it through an API.

## Three services

All three were new and still changing when we checked them on 22 December 2026:

| Service | Status |
|---|---|
| [OpenAI Agents API](https://developers.openai.com/api/docs/guides/agents-api/overview) | beta |
| [Gemini managed agents](https://ai.google.dev/gemini-api/docs/agents) | public preview |
| [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) | beta |

They use the same few ideas:

- the **agent**: model, instructions and tools;
- the **environment**: the sandbox where it works, with its files and network access;
- the **session**: one run, which can go on over several messages;
- **events**: what the agent reports while it works.

## A report from each

Each version gives the agent the day's sales and asks for a report. The agent writes a small program to add up the numbers and runs it in its sandbox:

```python
# cafe/hosted_gemini.py
from google import genai
from cafe.sales_tools import SALES

client = genai.Client(http_options={"api_version": "v1beta"})
reply = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Write a short sales report from sales.csv.",
    environment={"type": "remote", "sources": [{
        "type": "inline", "target": "sales.csv",
        "content": (SALES / "2026-12-07.csv").read_text(encoding="utf-8")}]},
)
print(reply.output_text)
```

```python
# cafe/hosted_openai.py
from openai import OpenAI
from cafe.sales_tools import SALES

sales = (SALES / "2026-12-07.csv").read_text(encoding="utf-8")
with OpenAI().beta.agents.sessions.create(
        agent={"model": "gpt-6.2-sol",
               "instructions": "You write Corner Café's sales reports. Calculate with code."},
        environment={"type": "openai_hosted"},
        input=f"Write a short sales report from this file:\n{sales}",
        stream=True) as events:
    for event in events:
        print(event.type)
```

```python
# cafe/hosted_claude.py
import anthropic
from cafe.sales_tools import SALES

client = anthropic.Anthropic()
agent = client.beta.agents.create(  # create once, then reuse its id
    name="Sales reports", model="claude-opus-5-6",
    system="You write Corner Café's sales reports. Calculate with code.",
    tools=[{"type": "agent_toolset_20260401"}])
place = client.beta.environments.create(
    name="reports", config={"type": "cloud", "networking": {"type": "limited"}})
session = client.beta.sessions.create(agent=agent.id, environment_id=place.id)
sales = (SALES / "2026-12-07.csv").read_text(encoding="utf-8")
with client.beta.sessions.events.stream(session.id) as events:
    client.beta.sessions.events.send(session.id, events=[{"type": "user.message", "content": [
        {"type": "text", "text": f"Write a short sales report from this file:\n{sales}"}]}])
    for event in events:
        if event.type == "agent.message":
            print("".join(b.text for b in event.content if b.type == "text"))
        elif event.type == "session.status_idle":
            break
```

- Google's version starts a ready-made agent named Antigravity with a file in its sandbox.
- OpenAI's version creates a session with an agent and a sandbox in one call.
- Claude's version creates the agent and the environment separately, so you can use them again. Create them once, not for every report.

We checked this code against the providers' packages but didn't run it, because every session costs money.

## A schedule

All three services can start an agent at set times, under names such as triggers, automations or scheduled deployments. That replaces the scheduled job on your own server. Give such a job a spending limit if the service allows one. It runs whether or not anybody is watching.

## What it costs

You pay for the tokens, as always, and an agent that works on its own can use many. Google's page mentions 100,000 to 3 million tokens for a typical run. On top of that:

| Service | Extra |
|---|---|
| OpenAI | the sandbox, by size and time |
| Gemini | nothing for the sandbox during the preview |
| Claude | the time in which the session is running |

Look at the current prices before you start. All of this can change when a service leaves its test phase.

## What to check first

- **Data.** The conversation and the files are stored at the provider. Find out for how long, and how you delete them.
- **Network.** Some sandboxes can reach the whole internet unless you change that (lesson 16.3).
- **Tools.** Switch off what the job doesn't need.
- **Way back.** An agent that was built for one of these services doesn't move to another. Keep the instructions, tools and test cases in your own files.

## Do you need one?

For the café's report, probably not. The numbers come from a file, and code can add them up. A small script on any server can do that and call a model once for the wording. A hosted agent pays off when the job is open-ended, takes long and needs a place to work with files and programs.

## Try it

Write the simple version of the report: read the file, count the portions per item in Python, and use `complete` from lesson 13.1 to turn the numbers into three friendly sentences. Compare it with what you would need for a hosted agent.

## Common mistakes

- Using a hosted agent for a job that a script can do.
- Creating a new agent for every run.
- Forgetting the network setting.
- Building something important on a preview without a plan B.
- A schedule without a spending limit.

## Recap

- A hosted agent runs its loop and its sandbox at the provider.
- OpenAI, Google and Anthropic offer one, all of them in a test phase in December 2026.
- They share four ideas: agent, environment, session and events.
- You pay for tokens and in some cases for the sandbox or the running time.
- Check data, network and tools first, and keep the parts that matter in your own files.

Next, lesson 20.4 prepares the café's own agents for the lunch rush.
