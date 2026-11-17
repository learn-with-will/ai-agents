---
slug: versioning-and-rollouts
title: "Model Versioning and Safe Canary Rollouts"
topic: production-and-capstone
kind: technique
summary: "Manage production agent releases safely using pinned model checkpoints, automated eval gates, canary rollouts, and instant kill switches."
tags: [versioning, canary, rollouts, safety]
related: [deployment-topologies, eval-benchmarks-and-testsets, production-telemetry]
---
> **In one line:** Safely deploy agent updates by pinning exact model snapshots, passing automated benchmark gates, and releasing via canary traffic splits.

## The idea

Deploying updates to autonomous agents carries higher operational risk than deploying traditional compiled code. A minor phrasing adjustment in a system prompt or a silent backend model update from your provider can trigger unexpected behavioral shifts, new tool parameter errors, or degraded safety boundaries.

Safe production releases follow four mandatory operational protocols:
1. **Pin Exact Model Snapshots:** Never use floating alias strings like `claude-3-5-sonnet-latest` in production code. Always pin exact dated snapshots (e.g. `claude-3-5-sonnet-20241022`). Floating aliases change under your feet, causing unannounced behavior changes.
2. **Automated Eval CI Gates:** Block production deployments if your benchmark suite detects any regression in task completion rate, tool selection precision, or security safety scores.
3. **Canary Rollouts:** Never release a new agent prompt or model to 100% of users at once. Route 5% of traffic to the new version (the canary), monitor error rates and latency for 24 hours, and expand gradually to 25%, 50%, and 100%.
4. **Instant Rollback / Kill Switch:** Maintain a feature-flag kill switch that instantly reverts traffic to the previous known-good configuration without requiring a redeployment.

```text
[Git Commit: New Prompt] ──> [CI/CD: Run 200 Benchmark Cases]
                                          │
                   ┌──────────────────────┴──────────────────────┐
                   ▼                                             ▼
          [Eval Regressions Found]                     [All Eval Gates Passed]
             Deployment Blocked!                       Deploy to 5% Canary Pool
                                                                 │
                                                       [Watch Telemetry 24h]
                                                                 │
                                                       Deploy to 100% Production
```

## See it

Implementing a canary traffic router with emergency feature flags:

```python
import hashlib

def resolve_agent_version(user_id: str, canary_percentage: int, is_kill_switch_active: bool) -> str:
    # Emergency kill switch: revert to stable baseline immediately
    if is_kill_switch_active:
        return "agent_v1_stable"
        
    # Deterministic hash routing based on user_id
    hash_val = int(hashlib.md5(user_id.encode("utf-8")).hexdigest(), 16) % 100
    if hash_val < canary_percentage:
        return "agent_v2_canary"
    return "agent_v1_stable"

# Testing user assignment for 5% canary deployment
print("User 101 assigned to:", resolve_agent_version("user_101", 5, False))
print("User 884 assigned to:", resolve_agent_version("user_884", 5, False))
```

## Go deeper

The order of a safe deployment lifecycle is strictly ordered: gate first on offline benchmark suites; deploy to a small canary slice (5%); monitor production telemetry for tool error spikes, latency shifts, or user complaints; expand the rollout only if metrics remain healthy; and immediately trigger the rollback kill switch if anomalies appear.

> **Tip:** Tag every log, trace, and telemetry event with the active `agent_version` so your dashboard can display side-by-side metric comparisons between v1 Stable and v2 Canary.

## Watch out

- Using unpinned `latest` model strings in production environments.
- Expanding canary rollouts without monitoring tool error rates and task completion percentages.

## Remember

- Pin exact dated model snapshots to prevent unannounced behavioral drift from provider updates.
- Gate all prompt and model changes on automated benchmark suites before merging code.
- Deploy changes via canary traffic splits with automated rollbacks and emergency kill switches.
