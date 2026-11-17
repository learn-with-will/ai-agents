---
slug: deployment-topologies
title: "Agent Deployment Topologies and Platforms"
topic: production-and-capstone
kind: concept
summary: "Compare agent deployment architectures: serverless functions, long-running worker daemons, and managed agent orchestration platforms."
tags: [deployment, architecture, serverless, workers]
related: [agent-resilience, state-persistence-and-sessions, versioning-and-rollouts]
---
> **In one line:** Deploy production agents using asynchronous worker daemons and persistent task queues rather than ephemeral serverless HTTP functions.

## The idea

Choosing the correct deployment infrastructure dictates whether your agent system is scalable and reliable, or plagued by timeouts and connection drops.

Three primary deployment topologies exist for autonomous agents:
1. **Synchronous Serverless (AWS Lambda / Cloud Run):** The user sends an HTTP request, and the serverless function runs the entire multi-turn loop before returning. While cheap to start, serverless functions hit hard timeout limits (e.g. 15 minutes max on Lambda, 60 seconds on standard gateways) and risk dropped sockets.
2. **Asynchronous Worker Daemons (Celery / Temporal / BullMQ):** The web server accepts the user request, generates a task ID, enqueues the job into a persistent queue (Redis or RabbitMQ), and returns immediately. Dedicated containerized workers (on ECS or Kubernetes) pull jobs from the queue and run the loop indefinitely, emitting progress updates over WebSockets.
3. **Managed Agent Platforms:** Specialized commercial cloud platforms that manage the execution loop, sandbox environments, and tool hosting, billing for token consumption and container runtime minutes.

| Topology | Max Run Duration | Scaling Characteristics | Best Used For |
|---|---|---|---|
| **Serverless Functions** | 1 to 15 minutes | Automatic zero-to-N scaling | 1-2 turn utility agents and classifiers |
| **Worker Daemons** | Unbounded (hours/days) | Predictable cluster management | Complex coding and research agents |
| **Managed Platforms** | Varies by provider | Fully managed infrastructure | Rapid prototypes and turnkey deployments |

## See it

Architectural pattern for asynchronous worker-based agent dispatch:

```python
# Web API Handler (Fast, non-blocking)
def handle_agent_request(request: dict) -> dict:
    task_id = generate_uuid()
    # Enqueue background job to Celery / Redis queue
    task_queue.enqueue(
        task_name="run_autonomous_agent",
        task_id=task_id,
        user_prompt=request["prompt"],
        user_id=request["user_id"]
    )
    # Return immediately to avoid HTTP timeouts!
    return {"status": "ACCEPTED", "task_id": task_id, "poll_url": f"/tasks/{task_id}"}

# Background Worker Process (Long-running, stateful)
def run_autonomous_agent(task_id: str, user_prompt: str, user_id: str):
    agent = AgentRunner(task_id=task_id)
    agent.execute_loop(user_prompt)

print("Asynchronous queue-and-worker deployment architecture configured.")
```

## Go deeper

Production systems universally favor the worker daemon topology for complex agents. By decoupling HTTP request intake from background task execution, the user frontend remains blisteringly fast, network drops do not terminate active jobs, and workers can execute long-running tasks in sandboxed containers with dedicated memory and disk volumes.

> **Tip:** Equip your deployment architecture with an emergency **kill switch** feature flag that can immediately terminate runaway agent tasks across all active workers.

## Watch out

- Running long multi-turn agents inside standard synchronous web request handlers.
- Co-locating untrusted code execution on the same server containers hosting your primary backend database.

## Remember

- Avoid synchronous serverless functions for multi-turn agents due to hard gateway and execution timeouts.
- Deploy long-horizon agents using asynchronous worker daemons connected to persistent task queues.
- Decouple user-facing HTTP intake from backend agent execution to prevent network dropouts.
