---
slug: evaluator-optimizer
title: "The Evaluator-Optimizer Iteration Loop"
topic: workflows-and-multi-agent
kind: pattern
summary: "Construct iterative refinement loops where a Generator produces candidate solutions and an Evaluator provides feedback until quality gates pass."
tags: [workflows, evaluator-optimizer, refinement, loops]
related: [prompt-chaining, orchestrator-workers, reflection-and-self-critique]
---
> **In one line:** An iterative loop where one LLM generates candidate solutions and another evaluates and scores them until a quality threshold is met.

## The idea

First-pass generations often miss nuanced quality requirements. The **Evaluator-Optimizer** pattern (also called Generator-Critic) separates creation from judgment by creating a closed feedback loop between two distinct prompts:

1. **The Generator:** Produces a candidate solution based on the user instructions and any feedback from previous rounds.
2. **The Evaluator:** Inspects the candidate solution against an explicit objective rubric, scoring it and generating constructive, actionable critique.
3. **The Termination Gate:** If the evaluator's score exceeds the target threshold (e.g. 9/10), the loop terminates and the solution is published. If not, the critique is fed back into the Generator for another iteration.

| Role | Prompt Framing | Temperature / Effort | Primary Focus |
|---|---|---|---|
| **Generator** | Creative, expansive, problem-solving | Medium / High | Producing candidates and addressing critique |
| **Evaluator** | Rigorous, adversarial, pedantic | Low / Strict | Catching flaws, enforcing constraints |

## See it

Implementing a Generator-Evaluator loop in Python:

```python
def optimize_translation(client, technical_text: str, max_rounds: int = 3) -> str:
    current_draft = ""
    feedback = "Initial round. Produce draft."
    
    for round_num in range(max_rounds):
        # 1. Generator produces / refines draft
        gen_prompt = f"Translate to Spanish. Address this feedback: {feedback}\nSource:\n{technical_text}\nDraft:\n{current_draft}"
        gen_resp = client.messages.create(model="claude-opus-5", max_tokens=1000, messages=[{"role": "user", "content": gen_prompt}])
        current_draft = gen_resp.content[0].text
        
        # 2. Evaluator audits draft against glossary and technical accuracy
        eval_prompt = f"Audit this translation for terminology accuracy. Score 1-10 and state flaws:\n{current_draft}"
        eval_resp = client.messages.create(model="claude-opus-5", max_tokens=500, messages=[{"role": "user", "content": eval_prompt}])
        critique = eval_resp.content[0].text
        
        # 3. Termination condition
        if "SCORE: 10" in critique or "APPROVED" in critique:
            return current_draft
        feedback = critique
        
    return current_draft
```

## Go deeper

This pattern excels in domains with clear, formal evaluation rubrics—such as code generation (where the evaluator can be a real Python compiler and unit test suite), legal document drafting, or translation with strict terminology glossaries.

> **Tip:** Whenever possible, replace or augment the LLM Evaluator with deterministic unit tests. If a compiler or linter can evaluate the candidate, it is 100x faster, cheaper, and more objective than an LLM judge.

## Watch out

- Failing to set a `max_rounds` ceiling; two subjective LLMs can debate stylistic nuances endlessly.
- Providing vague critique ("Make it punchier") that leaves the Generator guessing what to change.

## Remember

- Evaluator-Optimizer decouples candidate generation from objective critique in an iterative loop.
- The loop continues until the evaluator's quality gate is satisfied or step limits are reached.
- Augment or replace LLM evaluators with deterministic code linters and test suites where possible.
