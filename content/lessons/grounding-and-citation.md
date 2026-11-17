---
slug: grounding-and-citation
title: "Factual Grounding and Inline Citations"
topic: production-and-capstone
kind: technique
summary: "Enforce strict factual grounding and inline source citations to eliminate hallucinations in automated research outputs."
tags: [capstone, grounding, citations, verifiability]
related: [research-agent-architecture, iterative-evidence-gathering, hardening-the-research-agent]
---
> **In one line:** Enforce factual grounding by requiring the model to cite specific retrieved sources for every substantive claim and admit when evidence is missing.

## The idea

The primary hazard of LLM-generated research reports is hallucination: models effortlessly generate plausible-sounding statistics, fake court rulings, and non-existent company announcements with absolute rhetorical confidence.

**Factual Grounding** anchors every assertion in verifiable external documents. A research agent is made trustworthy by two strict design rules:
1. **Strict Inline Citations:** Every substantive claim, metric, or quote must be accompanied by an inline citation link pointing directly to a verified source URL (e.g. `[1](https://example.com/report)`).
2. **Explicit Abstention Contract:** If retrieved documents do not contain the answer to a user's question, the agent must explicitly state *"No verifiable evidence was found in retrieved sources"* rather than speculating or guessing from its pre-trained weights.

| Claim Type | Ungrounded Output (Dangerous) | Grounded Output (Production Grade) |
|---|---|---|
| **Statistical Fact** | "ACME Corp grew revenues by 42% in 2024." | "ACME Corp reported 42% revenue growth in Q3 2024 [[1]](https://sec.gov/acme-10q)." |
| **Technical Spec** | "Model supports 128k context." | "The API documentation specifies a 200,000 token context window [[2]](https://docs.anthropic.com)." |
| **Missing Info** | Hallucinates a believable release date. | "Retrieved sources do not state the release date of version 2.0." |

## See it

A strict grounding and citation prompt contract:

```text
You are a factual research synthesizer. Synthesize the findings into an executive report.

RULES:
1. You may ONLY make claims that are directly supported by the provided <evidence_sources>.
2. Every sentence containing a factual claim must include an inline citation: [[Source ID]](URL).
3. If the evidence sources do not contain sufficient data to answer a sub-question, explicitly state:
   "No evidence found in verified sources for [sub-topic]."
4. Never extrapolate, speculate, or draw unverified conclusions from outside knowledge.

<evidence_sources>
[1] URL: https://acme.org/press - ACME announced SOC2 Type II compliance on October 12, 2024.
[2] URL: https://acme.org/pricing - ACME enterprise tier starts at $20,000 per year.
</evidence_sources>
```

## Go deeper

Grounded outputs transform human verification and enterprise trust. When an executive, engineer, or compliance auditor reads a synthesized research brief with verified inline citations, they do not have to accept the LLM's internal weights on faith. Instead, they can click citation `[1]`, inspect the exact underlying primary source document, and independently verify the statistical metric or legal clause in seconds.

Furthermore, enforcing an explicit abstention rule protects your organization from high-stakes liability. In domain-specific research (such as medical, financial, or legal analysis), an agent that frankly admits "No verifiable evidence found in retrieved documents" is infinitely more valuable than an unconstrained model that fabricates plausible answers to please the user.

> **Tip:** Implement an automated post-generation citation checker that verifies whether every URL cited in the text actually exists in the agent's retrieved evidence list.

## Watch out

- Allowing the agent to generate citations to URLs it never actually retrieved (citation hallucination).
- Letting the model mix pre-trained general knowledge into a report without flagging it as unverified.

## Remember

- Factual grounding anchors every sentence in verified retrieved source documents.
- Require inline citation links (`[[N]](URL)`) and an explicit bibliography for all factual claims.
- Instruct agents to explicitly state when evidence is missing rather than speculating.
