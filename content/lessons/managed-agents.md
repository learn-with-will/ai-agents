---
slug: managed-agents
title: "Managed Agents"
topic: deployment
kind: task
summary: "Let Anthropic run the loop and the sandbox: an agent, an environment, a session and its events, and a scheduled deployment for the nightly report."
goal: "Create a Managed Agents agent and environment, run a session and read its events, and schedule the café's nightly report with a deployment."
requires: [agent-platforms, claude-agent-sdk]
api: ["beta.agents.create", "beta.sessions", "beta.deployments.create"]
tags: [deployment, managed-agents, sessions, schedules]
related: [agent-platforms, claude-agent-sdk, sessions-and-state, agent-costs]
---
## Why you need it

> **Key idea:** some agents should run with **no** computer of yours switched on.

The owner wants a sales report every evening at 22:00. With the Agent SDK (lesson 20.2), some
computer has to be on at 22:00 to run it, with the SDK installed, the files in place and the logs
kept. If the café's back-office PC is off, there's no report.

**Claude Managed Agents** takes that job away. Its overview describes it as a "pre-built,
configurable agent harness that runs in managed infrastructure": you get "a fully managed
environment where Claude can read files, run commands, browse the web, and run code securely".
Anthropic runs the loop; each run happens in a sandbox Anthropic hosts (or one you host yourself).

As of December 2026 it is in **beta**: every endpoint needs the `managed-agents-2026-04-01` beta
header, which the SDK sets for you, and the docs note that "Anthropic might refine behaviors between
releases". The code below is **type-checked against `anthropic` 2.18, not run**: sessions are billed
for tokens and for runtime, so this course doesn't start any.

## Four pieces

> **Key idea:** an **agent** is defined once; every run is a new **session**.

The overview names four concepts:

| Concept | What it holds |
|---|---|
| Agent | model, system prompt, tools, MCP servers, skills |
| Environment | where sessions run: a cloud sandbox or your own |
| Session | one running instance doing one task |
| Events | messages between your app and the session |

The agent and the environment are created **once** and reused by their IDs. The docs' guidance is
to "Create the agent once and reference it by ID across sessions"; creating a new agent for every
run is a common mistake.

## The agent and its environment

> **Key idea:** the agent's built-in tools come as one **toolset** you can trim.

```python
# cafe/managed.py
import anthropic

client = anthropic.Anthropic()

agent = client.beta.agents.create(
    name="Corner Café nightly report",
    model="claude-opus-5-5",
    system="You write Corner Café's nightly sales report from the files you are given.",
    tools=[{"type": "agent_toolset_20260401",
            "configs": [{"name": "web_search", "enabled": False},
                        {"name": "web_fetch", "enabled": False}]}],
)
environment = client.beta.environments.create(
    name="cafe-reports",
    config={"type": "cloud", "networking": {"type": "limited"}},
)
print(agent.id, environment.id)  # create once; keep the IDs
```

`agent_toolset_20260401` is the built-in toolset: per the overview, Bash, file operations (read,
write, edit, glob, grep) and web search and fetch. The report needs no web, so those two are switched
off, the same least-privilege idea as lesson 16.2. The environment is a cloud sandbox with
`limited` networking, the setting the quickstart uses.

The report also needs the day's sales file in the sandbox. Managed Agents mounts files you upload
with the Files API into a session; the Files page of the Managed Agents docs shows how.

## A session and its events

> **Key idea:** you **stream** a session's events and stop when it goes idle.

```python
# cafe/managed_run.py
import anthropic

client = anthropic.Anthropic()
AGENT_ID, ENVIRONMENT_ID = "agent_...", "env_..."  # from cafe/managed.py

session = client.beta.sessions.create(agent=AGENT_ID, environment_id=ENVIRONMENT_ID,
                                      title="Report for 7 December")
with client.beta.sessions.events.stream(session.id) as stream:
    client.beta.sessions.events.send(session.id, events=[{
        "type": "user.message",
        "content": [{"type": "text", "text": "Write yesterday's sales report."}]}])
    for event in stream:
        if event.type == "agent.message":
            for block in event.content:
                if block.type == "text":
                    print(block.text, end="")
        elif event.type == "agent.tool_use":
            print(f"\n[tool] {event.name}")
        elif event.type == "session.status_idle":
            break
```

Notice the order, which follows the quickstart: open the stream **first**, then send the
`user.message`, so no event is missed. Event names follow a `{domain}.{action}` pattern. You send
`user.*` events; the session sends back `agent.*` events (its messages and tool calls) and
`session.*` events (its status).

`session.status_idle` means the agent has stopped and is waiting. Its `stop_reason.type` says why:

| `stop_reason.type` | What to do |
|---|---|
| `end_turn` | done; send a new message for more work |
| `requires_action` | answer a tool call or a confirmation |
| `budget_reached` | the session hit its spending cap |

`requires_action` is how approvals work here: when a tool call needs your confirmation under a
permission policy, the session pauses until you send a `user.tool_confirmation` event. It's the
Managed Agents version of lesson 16.4.

## A schedule

> **Key idea:** a **deployment** starts a session on a cron schedule, with nobody watching.

```python
# cafe/managed_schedule.py
import anthropic

client = anthropic.Anthropic()
AGENT_ID, ENVIRONMENT_ID = "agent_...", "env_..."  # from cafe/managed.py

deployment = client.beta.deployments.create(
    name="Nightly sales report",
    agent=AGENT_ID,
    environment_id=ENVIRONMENT_ID,
    initial_events=[{"type": "user.message",
                     "content": [{"type": "text", "text": "Write today's sales report."}]}],
    schedule={"type": "cron", "expression": "0 22 * * *", "timezone": "Europe/London"},
)
print(deployment.id)
```

The scheduled deployments page says a deployment lets an agent "start sessions autonomously" and
needs "at least one initial event", here the `user.message` that asks for the report. The cron
expression `0 22 * * *` means minute 0 of hour 22, every day; the docs support minute-level
granularity at most. Use the café's own time zone so 22:00 means the café's 22:00.

## What it costs, and what it keeps

> **Key idea:** you pay for **runtime** as well as tokens, and sessions are **kept** until you delete them.

The pricing page: Managed Agents "is billed on two dimensions: tokens and session runtime". Runtime
"accrues only while the session's status is `running`"; time spent idle doesn't count. A deployment
can also carry a budget, a spending cap per run, and a session that reaches its cap pauses with
`budget_reached`.

Because sessions are stateful, the overview notes that Managed Agents is "not currently eligible for
Zero Data Retention", and that "transcripts persist until you delete them". For a café report that's
fine; for an agent that sees customer data, check it against your data rules, and delete sessions you
no longer need.

## Try it

You need an API key with credit (lesson 2.1); each session bills tokens and runtime. Run
`python -m cafe.managed` once and note both IDs. Paste them into `managed_run.py`, run it, and watch
the `[tool]` lines as the agent works in its sandbox. Only create the deployment when you want a
report every night, and delete it when you don't.

## Common mistakes

- **Creating an agent per run.** Create the agent and the environment once and keep their IDs.
- **Sending before streaming.** Open the event stream first, then send the message, or early events
  can be missed.
- **Leaving tools on that the job doesn't need.** Switch off web search and fetch for a report that
  only reads files.
- **No budget on a schedule.** A nightly job runs whether or not anyone checks it; give it a cap.

## Recap

- Managed Agents (beta) runs the agent loop and a sandbox for you; you define an agent once.
- Four pieces: agent, environment, session, events.
- Stream a session's events and stop at `session.status_idle`; its `stop_reason` says why.
- Scheduled deployments start sessions on a cron schedule with an initial event.
- You pay for tokens and running time, and sessions are stored until you delete them.

**You now know how to hand a whole agent to Anthropic to run.** Next, lesson 20.4 makes the café's own
agents survive errors, rate limits and refusals.
