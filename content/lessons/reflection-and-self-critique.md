---
slug: reflection-and-self-critique
title: "Self-Reflection and Critique Loops"
topic: planning-and-reasoning
kind: technique
summary: "Implement self-reflection and critique loops where agents evaluate their own draft outputs against strict quality rubrics before finishing."
tags: [reflection, self-critique, quality, evals]
related: [the-react-pattern, error-correction-loops, over-reasoning-pitfalls]
---
> **In one line:** Self-reflection prompts the agent to critique its own intermediate outputs against an objective rubric before submitting a final response.

## The idea

First-draft model outputs frequently contain subtle bugs, overlooked edge cases, or formatting lapses. When a human developer finishes writing a function, they don't immediately ship it to production; they re-read it, run mental test cases, and critique edge conditions.

**Self-Reflection (Reflexion)** automates this internal review process:
1. **Draft Generation:** The agent produces an initial candidate solution or answer.
2. **Critique Step:** The agent (or a dedicated critic prompt) evaluates the candidate against an explicit quality checklist: Does it handle nulls? Does it answer all parts of the user prompt? Are claims grounded in sources?
3. **Refinement Step:** The agent addresses any identified flaws and outputs the hardened final version.

| Evaluation Stage | Who Checks? | Rubric Criteria | Outcome |
|---|---|---|---|
| **Drafting** | Generator Model | Task objective | Initial candidate solution |
| **Critique** | Critic Prompt / Model | Completeness, safety, edge cases | Specific actionable flaws |
| **Refinement** | Generator Model | Incorporates critique points | Verified production deliverable |

## See it

Implementing a self-critique reflection loop in Python:

```python
def generate_critiqued_solution(client, task_prompt: str) -> str:
    # 1. Draft candidate
    draft = client.messages.create(
        model="claude-opus-5", max_tokens=1000,
        messages=[{"role": "user", "content": f"Solve: {task_prompt}"}]
    ).content[0].text
    # 2. Critique against rubric
    critique = client.messages.create(
        model="claude-opus-5", max_tokens=500,
        messages=[{"role": "user", "content": f"Critique edge cases in:\n{draft}"}]
    ).content[0].text
    # 3. Refine into final output
    final_resp = client.messages.create(
        model="claude-opus-5", max_tokens=1200,
        messages=[{"role": "user", "content": f"Draft: {draft}\nCritique: {critique}\nRefine final code."}]
    )
    return final_resp.content[0].text
```

## Go deeper

Research shows that asking a model "Is this good?" yields sycophantic praise. To extract valuable self-critique, frame the prompt adversarially: "Assume this code has a critical concurrency flaw. Find it and explain how to trigger it."

> **Tip:** You can use a smaller, faster model (e.g. Claude Haiku 4.5) to run the critique rubric, reserving the flagship model for initial generation and final polish.

## Watch out

- Creating endless reflection loops where the model nitpicks trivial stylistic choices indefinitely.
- Accepting generic critiques ("It looks good!") by failing to provide an objective, concrete rubric.

## Remember

- Self-reflection evaluates draft outputs against explicit criteria before finalizing results.
- Adversarial framing ("Find 2 subtle edge-case flaws") elicits far deeper critique than open-ended questions.
- Cap reflection loops to 1 or 2 iterations to balance quality improvements against latency costs.
