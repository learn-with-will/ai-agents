---
lesson: the-react-pattern
number: "12.3"
title: "ReAct"
style: paper
topic: "ReAct"
question: "Does an agent think before it acts?"
motif: "red thought cloud"
next: { number: "12.4", title: "Self-correction" }
url: https://learn-with-will.github.io/ai-agents/lesson/the-react-pattern
---

# Script: ReAct

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red thought cloud is the motif: the model's reasoning. Blue card = action (tool call), green card = observation (tool result). The red clipboard is the agent's plan (from 12.1).

---

## Scene 1: The question
*Source: goal; The paper*

**Headline:** Does an agent ==think before it acts?==

**Say:** Does an agent think before it acts? That's the idea behind React, a name made from the words reasoning and acting.

**Show:** [paper] The question. On the right the model with a red thought cloud.

## Scene 2: A name you will meet
*Source: Why you need it*

**Headline:** A name you'll ==meet soon==

**Say:** If you search for how to build an agent, you'll meet that name soon, along with prompts full of lines that start with thought, action and observation.

**Show:** [map] A browser window; three lines arrive in it: Thought, Action, Observation.

## Scene 3: Old advice
*Source: Why you need it*

**Headline:** Older than ==tool calls==

**Say:** Much of that code dates from before models could call tools. But the idea is still in every agent in this course.

**Show:** [wood] An old printed prompt, a stamp-like strip `before tool calls`; the red loop with the model.

## Scene 4: Two separate things
*Source: The paper*

**Headline:** Studied ==separately== until 2022

**Say:** It comes from a paper published in 2022. Until then, researchers had mostly studied two things separately: models that reason step by step, and models that choose actions.

**Show:** [halves] Left, dark: a model with a red cloud. Right, paper: a model with a blue action card.

## Scene 5: Together
*Source: The paper*

**Headline:** Think, act, ==read the result==

**Say:** The paper combined them. The model thinks, then it acts, and it reads the result before the next thought.

**Show:** [night] A ring of three: red cloud, blue action, green result, joined by threads.

## Scene 6: Two lattes and a scone
*Source: One step*

**Headline:** First ==a thought, then an action==

**Say:** Imagine a café order for two lattes and a scone. The model's first thought is that it should check the stock, so its action is to look up the scones.

**Show:** [café street set] The guest's bubble; the model's red cloud; the blue `check stock` card.

## Scene 7: Sold out
*Source: One step*

**Headline:** The result ==changes the next thought==

**Say:** The program replies that there are none left. That's the observation, and it leads to a new thought: order the lattes and offer something else.

**Show:** [paper] A green card `0 scones left`, an empty plate; a new red cloud; two cups.

## Scene 8: What they found
*Source: The paper*

**Headline:** Fewer ==made-up facts==

**Say:** The authors report that looking things up led to fewer made-up facts than reasoning alone. Those were the models of 2022, though, so don't expect the same numbers today.

**Show:** [dark] A magnifier over a page, `fewer made-up facts`; then a year slip `2022`.

## Scene 9: Fragile text
*Source: One step*

**Headline:** One odd word ==broke it==

**Say:** It was also fragile. The model wrote its actions as plain text, and if it worded one slightly differently, the program couldn't run it.

**Show:** [wood] Text cards `Act: check_stock`, `Act: look at stock`; scissors; the second gets a cross.

## Scene 10: Actions today
*Source: The same parts today*

**Headline:** An action ==is a tool call==

**Say:** Today each part has a proper place. An action is a tool call, and it arrives as data, so there's no text to cut apart.

**Show:** [blueprint] A blue tool-call card with name and inputs goes from the model to the laptop; tick.

## Scene 11: Observations and thoughts
*Source: The same parts today*

**Headline:** A thought ==is the model's reasoning==

**Say:** An observation is a tool result. And the thought is the model's own reasoning, which many current models do before and between tool calls by themselves.

**Show:** [paper] Three rows: old word, thread, its place today.

## Scene 12: Asking for thoughts
*Source: You might think*

**Headline:** You don't have to ==ask for thoughts==

**Say:** You might think you still have to ask for those thought lines. But if a model reasons on its own, they mostly cost tokens, and the customer may end up seeing them.

**Show:** [halves] Left, dark: a prompt `Write a Thought:`. Right, paper: coins; the guest's phone shows a red cloud.

## Scene 13: Set the effort
*Source: You might think*

**Headline:** Set ==the effort== instead

**Say:** So set the reasoning effort instead. With a small model that doesn't reason, it can still help to ask for a short plan before it acts.

**Show:** [night] A dial for effort; a small model with the red clipboard.

## Scene 14: Look before you decide
*Source: What still applies*

**Headline:** Look at the result ==before deciding==

**Say:** Some of the paper's habits are still good ones. Each result should shape the next step, which is why it matters what your tools send back.

**Show:** [map] A green result card, an eye, thread to the next blue call.

## Scene 15: Look facts up
*Source: What still applies*

**Headline:** Look ==the facts== up

**Say:** Looking facts up is another. The paper's agents searched Wikipedia, and for the same reason the café's assistant reads its prices from the menu.

**Show:** [wood] A globe page and a magnifier; the menu board with the model.

## Scene 16: Keep track of the plan
*Source: What still applies*

**Headline:** A plan ==people can see==

**Say:** An agent should still track its plan as well. The paper used thoughts for that, while the café uses a plan tool, so people can see it too.

**Show:** [paper] The red cloud with a list in it, thread, the red clipboard with the staff member.

## Scene 17: The answer
*Source: Recap*

**Headline:** Think, act, look, ==think again==

**Say:** So does an agent think before it acts? Many do it without being asked now, and after each action they look at the result before they go on.

**Show:** [dark] The model with the red thought cloud, the blue card and the green card.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==checking its own work==

**Say:** Next, we'll let an agent check its own work.

**Show:** [night] End card, with the red thought cloud.
