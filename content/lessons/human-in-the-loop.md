---
slug: human-in-the-loop
title: "Human-in-the-Loop Confirmation Gates"
topic: safety-and-security
kind: pattern
summary: "Implement Human-in-the-Loop (HITL) approval gates that pause execution and require explicit authorization for sensitive or irreversible actions."
tags: [safety, hitl, governance, approvals]
related: [defense-in-depth, least-privilege-tooling, sandboxing-side-effects]
---
> **In one line:** Human-in-the-loop gates pause the agent loop and require explicit human authorization before executing irreversible or high-stakes actions.

## The idea

Autonomy is not all-or-nothing. The most effective enterprise systems adopt a **sliding autonomy** model: the agent investigates, reads files, and formulates plans with 100% autonomy, but is strictly halted at designated **confirmation gates** whenever an action crosses an impact threshold.

Actions that strictly mandate Human-in-the-Loop (HITL) review:
- **Financial Mutations:** Initiating bank transfers, modifying subscriptions, processing refunds over $50.
- **Destructive State Changes:** Dropping tables, deleting accounts, force-pushing Git branches.
- **External Communications:** Sending emails to external clients, publishing public social media posts.
- **Security Access Changes:** Modifying IAM roles, granting API keys, altering firewall rules.

| Autonomy Mode | Execution Policy | Best Used For |
|---|---|---|
| **Autonomous (No Gate)** | Tool runs immediately | Read operations, local tests, drafting |
| **Notification Gate** | Tool runs; human notified asynchronously | Minor low-risk configuration updates |
| **Approval Gate (Blocking)** | Loop pauses until human clicks Approve | Wire transfers, deletions, public posts |

## See it

Implementing a blocking confirmation gate in an agent execution loop:

```python
HIGH_STAKES_TOOLS = {"delete_customer_account", "execute_wire_transfer", "deploy_to_prod"}

def run_governed_agent_step(client, tool_call, user_approver) -> dict:
    tool_name = tool_call.name
    tool_input = tool_call.input
    
    # Check if tool requires human approval
    if tool_name in HIGH_STAKES_TOOLS:
        print(f"\n[GATE TRIGGERED]: Agent requested high-impact action: {tool_name}")
        print(f"Parameters: {tool_input}")
        
        # Pause execution and wait for human decision
        approved = user_approver.request_confirmation(action=tool_name, params=tool_input)
        if not approved:
            return {
                "type": "tool_result",
                "tool_use_id": tool_call.id,
                "content": "Action rejected by human operator. Please propose an alternative approach.",
                "is_error": True
            }
            
    # Proceed with execution if approved or low-risk
    output = dispatch_tool(tool_name, tool_input)
    return {"type": "tool_result", "tool_use_id": tool_call.id, "content": str(output)}
```

## Go deeper

When implementing confirmation gates in web applications or Slack bots, use asynchronous state persistence. The agent serializes its execution transcript to Postgres, suspends its process, sends an interactive Slack message with "Approve" and "Deny" buttons, and wakes up only when the webhook fires.

> **Tip:** Display a clear diff or summary of the proposed mutation in the approval UI so the human reviewer can make an informed decision in five seconds.

## Watch out

- Creating approval fatigue by gating trivial read actions like `check_balance` or `search_files`.
- Allowing confirmation bypasses where an agent rephrases an action to call an ungated back-door tool.

## Remember

- Gate irreversible, financial, and destructive actions behind explicit human approval checkpoints.
- Allow read-only exploration to run autonomously while pausing the loop on sensitive mutations.
- Present concise diffs and parameter summaries in the approval interface to prevent reviewer fatigue.
