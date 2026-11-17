---
slug: least-privilege-tooling
title: "Least Privilege and Granular Tool Scoping"
topic: safety-and-security
kind: technique
summary: "Apply the principle of least privilege to agent tooling: narrow parameter scopes, read-only credentials, and separate read/write interfaces."
tags: [security, least-privilege, tools, permissions]
related: [defense-in-depth, sandboxing-side-effects, human-in-the-loop]
---
> **In one line:** Enforce the principle of least privilege by equipping agents with read-only credentials and narrowly scoped, atomic tool APIs.

## The idea

The **Principle of Least Privilege (PoLP)** dictates that any software entity should possess only the absolute minimum permissions necessary to complete its assigned objective.

In agent engineering, developers often violate this by giving models dangerous, over-permissioned tools:
- Supplying a generic `execute_bash` tool with root server access.
- Connecting an agent to Postgres using the `postgres` superuser credential.
- Giving an agent a tool that accepts arbitrary SQL strings.

If an agent with an unrestricted bash tool suffers prompt injection, an attacker can wipe the server, extract credentials, or install crypto-miners. By scoping tools to narrow, atomic operations, you limit the blast radius of any potential compromise.

| Over-Permissioned Tool (High Risk) | Least-Privilege Alternative (Secure) |
|---|---|
| `execute_bash(command: str)` | `read_git_commit(commit_hash: str)` |
| `execute_sql(query: str)` (superuser) | `get_user_by_id(id: int)` (read-only replica) |
| `send_slack_message(channel, text)` | `post_triage_notification(ticket_id)` |
| Full filesystem write access | Ephemeral `/tmp/workspace` sandbox only |

## See it

Implementing a least-privilege tool wrapper that strictly constrains allowed directories:

```python
import os

ALLOWED_DIR = os.path.abspath("./safe_workspace")

def secure_read_file(relative_path: str) -> str:
    # Resolve absolute path and verify boundary
    target_path = os.path.abspath(os.path.join(ALLOWED_DIR, relative_path))
    
    # Block directory traversal attacks (e.g. '../../etc/passwd')
    if not target_path.startswith(ALLOWED_DIR):
        raise PermissionError("Access denied: Path is outside permitted workspace.")
        
    if not os.path.exists(target_path):
        return f"Error: File '{relative_path}' not found."
        
    with open(target_path, "r", encoding="utf-8") as f:
        return f.read()
```

## Go deeper

Granular tool scoping is the single most effective defense against prompt injection exploits. When tools are constrained to atomic, parameterized operations with read-only permissions and strict parameter validation, an adversary who succeeds in hijacking the agent's reasoning loop remains powerless to cause irreversible damage to backend databases or server infrastructure.

Separate **Read Tools** from **Write Tools**. In most agent workloads, 95% of tool calls are read-only exploratory queries (reading files, searching docs, checking status). By isolating write operations (e.g. `update_record`, `deploy_code`) into separate tools protected by explicit permission flags, you can run read operations autonomously while gating write actions behind human reviews.

> **Tip:** Connect your analytics and search agents to read-only database replicas. Even if the model emits a `DROP TABLE` command, the database engine physically rejects it.

## Watch out

- Allowing file path parameters to accept relative `..` sequences, opening directory traversal vulnerabilities.
- Reusing administrative API tokens across exploratory agent runtimes.

## Remember

- The principle of least privilege restricts tools to the bare minimum actions required for the task.
- Replace open-ended bash or SQL tools with narrow, atomic, parameterized functions.
- Connect agents to read-only database replicas and restricted filesystem directories.
