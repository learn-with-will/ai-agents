---
slug: agent-evals
title: "Agent evals"
topic: evals
kind: concept
summary: "Why agents are hard to test, the words that evals use, and why you judge what an agent achieved before you judge how it got there."
goal: "Explain why testing an agent differs from testing ordinary code, use the vocabulary of evals, and choose between checking outcome and path."
requires: [project-order-assistant, agent-trade-offs]
youtube: ASiUBtQY7Sg
youtubeLength: "2:43"
aliases: [why-agent-evals-are-hard]
tags: [evals, testing, agents, quality]
related: [test-sets, eval-metrics, llm-as-a-judge, project-order-assistant-eval]
---
## Why you need it

The order assistant works, mostly. Last week the owner shortened its instructions, tried three orders by hand, and was happy. Two days later a customer was told that the scones are gluten-free.

Trying a few messages after each change is how project 5.5 tested the assistant. You forget the awkward cases, you don't try each one ten times, and "looked fine" isn't a number.

> **Eval:** a test of an AI system that runs the same tasks in the same way every time and checks the results. Short for evaluation.

## Why agents are hard to test

Ordinary code gives the same output for the same input, so a test compares the two. An agent is different:

- Runs differ. The same order may take three steps today and four tomorrow. One good run says little about the next.
- Many answers are right. "Two lattes are ordered, €7.00" and "Done: 2 lattes, that's €7.00" are both fine. Comparing text word for word would fail one of them.
- Mistakes carry over. A wrong step early on can lead to a wrong order, even if the last reply sounds perfect.

## Words you will meet

Anthropic's article [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) (2026) uses these terms, and this chapter does too:

| Term | Meaning |
|---|---|
| Task | one test: the input and what counts as success |
| Trial | one attempt at a task |
| Grader | code, a model or a person that judges a trial |
| Transcript | the full record of a trial |
| Outcome | the state of things at the end |
| Harness | the program that runs it all |

At the café, "Twenty croissants for the office" is a task. One run of the assistant on it is a trial. The outcome is what the shop's list of orders holds afterwards.

## Outcome or path

You can judge a trial by its outcome or by the path that led there:

```sequence
@steps
actor h: Harness | runs the trial @primary
actor a: Order assistant | the agent under test @neutral
actor s: Shop | the test shop @amber
h -> s: reset the stock, clear the orders
= Every trial starts from the same clean state.
h -> a: "Twenty croissants for the office."
= The input, sent like a customer's message.
a -> s: check_stock, maybe place_order
= The agent works as usual. The harness records each tool call.
h -> s: read the orders
= The outcome: what really happened. Here, no order should exist.
note h: graders | outcome, forbidden calls, reply @primary
= Code checks the outcome and the calls. Lesson 17.4 adds a model for the tone.
```

Judge the outcome first. The article advises against checking every step, because agents often find a good way that you didn't think of. Google's ADK, on the other hand, has [built-in checks for the path](https://adk.dev/evaluate/), which it calls the trajectory. Both have their place. Check the path where a step is a rule: the menu must be read before a price is named, and an allergen question must never lead to an order.

## Two purposes

Some evals ask what the agent can do. They hold hard tasks, and a low score shows where to improve. Others make sure that nothing gets worse. They hold tasks the agent already masters, and the score should stay close to 100 percent. These are often called regression evals.

The café needs the second kind first. Then the change that led to the gluten mistake would have shown up before any customer saw it. Project 17.5 builds it.

> **You might think:** "We need hundreds of cases before this is useful."
>
> **Actually:** the article suggests 20 to 50 simple tasks taken from real failures as a good start. OpenAI's [guide to evals](https://developers.openai.com/api/docs/guides/evaluation-best-practices) also advises starting early and adding cases over time.

## Try it

Take the five messages from project 5.5. For each, write down the outcome you expect in the list of orders, and one thing that must not happen. Then ask a colleague to do the same. Where you disagree, the task isn't clear yet.

## Common mistakes

- Testing by hand and leaving it at that.
- Comparing replies word for word.
- Judging only the last reply. "Your order is placed" isn't proof, so look at the orders.
- Checking every step of the path.
- Waiting until the test set is big.

## Recap

- An eval runs the same tasks every time and checks the results.
- Agents need it because runs differ, many answers are right, and mistakes carry over.
- Judge the outcome first, and check the path only where a step is a rule.
- Regression evals protect what already works. Other evals show what to improve.

Next, lesson 17.2 writes the café's test cases.
