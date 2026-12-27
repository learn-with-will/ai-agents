---
lesson: agent-evals
number: "17.1"
title: "Agent evals"
style: paper
topic: "Agent evals"
question: "How do you know your agent still works?"
motif: "red test tube"
next: { number: "17.2", title: "Test sets" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-evals
---

# Script: Agent evals

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red test tube is the motif: a test that runs the same way every time. Blue head = the order assistant, blue card = tool call, green card = result.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** How do you know ==your agent still works?==

**Say:** How do you know your agent still works? You test it the same way every time, and that's what agent evals are for.

**Show:** [paper] The question. On the right the red test tube.

## Scene 2: Three orders by hand
*Source: Why you need it*

**Headline:** Three orders, ==and it looked fine==

**Say:** Last week the café's owner shortened the order assistant's instructions, tried three orders by hand, and was happy with the result.

**Show:** [café street set] The owner; the instructions sheet with a line crossed out; three ticks.

## Scene 3: Gluten-free?
*Source: Why you need it*

**Headline:** Then came ==a wrong answer==

**Say:** Two days later, a customer was told that the scones are gluten-free.

**Show:** [night] The blue head, its bubble, the scone and the customer; a red cross.

## Scene 4: By hand
*Source: Why you need it*

**Headline:** By hand, ==you miss things==

**Say:** The trouble is that by hand, you forget the awkward cases, and you don't try each one ten times.

**Show:** [wood] A hand and a message; an awkward case as a dashed gap; ten small message cards, one filled.

## Scene 5: An eval
*Source: Why you need it*

**Headline:** An eval runs ==the same tasks==

**Say:** And looking fine isn't a number. So you write an eval, which runs the same tasks in the same way every time and checks the results.

**Show:** [dark] The strip `looked fine` struck out; the red test tube; the red loop; a tick.

## Scene 6: Ordinary code
*Source: Why agents are hard to test*

**Headline:** Ordinary code is ==easier to test==

**Say:** Ordinary code is easier to test, because the same input gives the same output, and all you do is compare the two.

**Show:** [paper] A laptop between input and output; the same output twice with an equals sign.

## Scene 7: Runs differ
*Source: Why agents are hard to test*

**Headline:** The same order, ==different steps==

**Say:** An agent may take three steps today and four tomorrow for the very same order, so one good run says little about the next.

**Show:** [blueprint] Two rows of steps: three today, four tomorrow.

## Scene 8: Many right answers
*Source: Why agents are hard to test*

**Headline:** Two replies, ==both right==

**Say:** Its replies change as well. Two of them can use different words and both be right, so comparing word for word would fail one of them.

**Show:** [paper] Two bubbles with the same order in other words; a tick on each.

## Scene 9: Mistakes carry over
*Source: Why agents are hard to test*

**Headline:** A wrong step ==carries over==

**Say:** And mistakes carry over, so a wrong step early on can lead to a wrong order even if the last reply sounds perfect.

**Show:** [night] Four step cards in a row, the first one red; the red thread runs to a wrong order; a cheerful bubble.

## Scene 10: Task and trial
*Source: Words you will meet*

**Headline:** One task, ==many trials==

**Say:** So take one order and test it properly. Twenty croissants for the office is a task, and every attempt at it is called a trial.

**Show:** [wood] The message card `task`; three small tubes as trials.

## Scene 11: The harness
*Source: Outcome or path*

**Headline:** Every trial ==starts clean==

**Say:** Before each trial, a program called the harness resets the test shop, so it always starts with the same stock and no orders.

**Show:** [blueprint] The laptop as harness; the full croissant tray; an empty order pad.

## Scene 12: It works as usual
*Source: Outcome or path*

**Headline:** The harness ==writes it all down==

**Say:** Then it sends the message just like a customer would. The agent works as usual, and the harness records every tool call.

**Show:** [paper] The message goes to the blue head; the harness sheet fills with calls.

## Scene 13: The outcome
*Source: Outcome or path*

**Headline:** The outcome is ==what really happened==

**Say:** When the agent is done, the harness reads the shop's orders. That's the outcome, and for this task the list should still be empty.

**Show:** [night] The magnifier over an empty order pad; a tick.

## Scene 14: Outcome or path
*Source: Outcome or path*

**Headline:** Judge ==the outcome first==

**Say:** You could judge the path instead, step by step. But agents often find a good way that you didn't think of, so look at the outcome first.

**Show:** [map] Two roads from the start to the same order pad; the unexpected one in red.

## Scene 15: When a step is a rule
*Source: Outcome or path*

**Headline:** Check the path ==where it's a rule==

**Say:** Check the path only where a step is a rule. For example, the assistant has to read the menu before it names a price.

**Show:** [paper] The menu, then the price tag, joined by the red thread; strip `rule`.

## Scene 16: Two kinds
*Source: Two purposes*

**Headline:** Improve it, ==or protect it==

**Say:** Some evals hold hard tasks, and a low score shows where to improve. Others protect what already works, so their score should stay close to a hundred percent.

**Show:** [wood] Two score cards: low, with an arrow up; close to 100%, with a shield.

## Scene 17: Caught in time
*Source: Two purposes*

**Headline:** It would have ==shown up first==

**Say:** The café needs the second kind first. With one of those, the gluten mistake would have shown up before any customer saw it.

**Show:** [night] The gluten bubble stopped by a barrier; the customer behind it.

## Scene 18: How many cases
*Source: You might think*

**Headline:** You might think ==you need hundreds==

**Say:** You might think you need hundreds of cases before this is useful. Anthropic's article suggests starting with twenty to fifty simple tasks, taken from real failures.

**Show:** [dark / paper] A pile of cards struck out; a small stack with 20–50.

## Scene 19: The answer
*Source: Recap*

**Headline:** Same tasks, ==outcome first==

**Say:** So how do you know your agent still works? Run the same tasks every time, and judge what it achieved before you judge how.

**Show:** [paper] The red test tube in the middle; two strips: same tasks, outcome first.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the café's test cases==

**Say:** Next, you'll write the café's own test cases.

**Show:** [night] End card, with the red test tube.
