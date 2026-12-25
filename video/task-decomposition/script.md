---
lesson: task-decomposition
number: "12.2"
title: "Task decomposition"
style: paper
topic: "Task decomposition"
question: "How do you break up a big job?"
motif: "red stairs"
next: { number: "12.3", title: "ReAct" }
url: https://learn-with-will.github.io/ai-agents/lesson/task-decomposition
---

# Script: Task decomposition

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red stairs are the motif: steps of one good size. The red clipboard is the agent's plan (from 12.1). Green wrap = vegan main. Blue card = tool call.

---

## Scene 1: The question
*Source: goal; definition*

**Headline:** How do you ==break up a big job?==

**Say:** How do you break up a big job? That's task decomposition: cutting a goal into smaller tasks that can be done and checked one at a time.

**Show:** [paper] The question. On the right the red stairs, five even steps.

## Scene 2: One giant step
*Source: Why you need it*

**Headline:** One step ==helps nobody==

**Say:** Take the catering agent from the last lesson, with its lunch for forty on Friday. "Do the catering order" is a plan with a single step, and it helps nobody.

**Show:** [café street set] The clipboard with one line on it; the model in front of the café.

## Scene 3: One pointless step
*Source: Why you need it*

**Headline:** Useful steps ==lie in between==

**Say:** "Look at the word vegan" is a step too, but there's no point in writing it down. The useful steps are somewhere between those two.

**Show:** [wood] Three cards: `look at the word vegan`, a gap, `do the catering order`; the gap gets a red ring of its own.

## Scene 4: Something to check
*Source: From a goal to steps*

**Headline:** A useful step ==ends in a result==

**Say:** What makes a step useful is that it ends with something you can check. If the agent looks up Friday's stock of vegan wraps, you get a number.

**Show:** [paper] A step card, thread, the number 6 with a wrap; tick.

## Scene 5: A total
*Source: From a goal to steps*

**Headline:** A total ==your code can recompute==

**Say:** If it prices the order, you get a total, and your code can work that out again to see whether it's right.

**Show:** [blueprint] A price card, thread, the laptop with the same sum; tick.

## Scene 6: A wish
*Source: From a goal to steps*

**Headline:** That's ==a wish==

**Say:** But "make the customer happy" doesn't end with anything you can check, so it's only a wish.

**Show:** [dark] A memo `make the customer happy`; the guest; an empty dashed result box with a question mark.

## Scene 7: Too big
*Source: How big a step should be*

**Headline:** Too big ==hides the work==

**Say:** Size matters as well. If a step is too big, the work inside it is hidden, and parts of it can go missing.

**Show:** [paper] One huge red block the model can't climb; dashed parts inside it, one falls out.

## Scene 8: Too small
*Source: How big a step should be*

**Headline:** Too small ==outgrows the work==

**Say:** And if the steps are too small, the list gets longer than the work itself.

**Show:** [night] A long flight of tiny stairs; a very long list beside one cup.

## Scene 9: One go
*Source: How big a step should be*

**Headline:** What it can do ==in one go==

**Say:** A practical guide is what the program can do in one go. That might be one tool call, like checking Friday's stock of lemonade.

**Show:** [wood] The stairs, first step lit; the blue call card and a lemonade.

## Scene 10: A call or a helper
*Source: How big a step should be*

**Headline:** One call, ==or one helper==

**Say:** It might be one model call that writes the quote, or a bigger task that you hand to a helper, such as pricing all the vegan options.

**Show:** [map] Model with a quote sheet; a second, green model with the vegan wrap and a price tag.

## Scene 11: Steps you know
*Source: Steps you know and steps you don't*

**Headline:** Always the same? ==Put it in code==

**Say:** Some steps you know in advance. Since every catering request needs the menu and the stock, put those in your code.

**Show:** [blueprint] The menu board and the stock card slide onto the laptop.

## Scene 12: Steps you don't
*Source: Steps you know and steps you don't*

**Headline:** Some steps ==turn up later==

**Say:** Others turn up along the way. Nobody could know that the wraps would run short until the agent checked, and found six of them for ten vegan guests.

**Show:** [paper] Six wraps and four dashed places; a new red step appears on the clipboard.

## Scene 13: Sticking to the plan
*Source: You might think*

**Headline:** A plan is ==an early guess==

**Say:** You might think a good agent sticks to its plan. But a plan is a guess from before the facts were in, and following it now would mean promising ten vegan wraps.

**Show:** [halves] Left, dark: the plan followed to the end. Right, paper: a bubble `10 vegan wraps!` beside six wraps, crossed.

## Scene 14: Replanning
*Source: Steps you know and steps you don't*

**Headline:** Change ==the steps that are left==

**Say:** So let the agent change the steps that are left. That's called replanning, and it's worth doing when something is missing, like stock, time or money.

**Show:** [night] The clipboard; an open step is struck through and a new one arrives; three strips: stock, time, money.

## Scene 15: Failed or changed
*Source: Steps you know and steps you don't*

**Headline:** A tool fails, ==or the order changes==

**Say:** It's worth doing when a tool returns an error too, or when the customer adds a cake to the order.

**Show:** [map] A broken green result card with a cross; the guest with a cake.

## Scene 16: A new step
*Source: Steps you know and steps you don't*

**Headline:** A quote ==becomes a question==

**Say:** Here, "draft the quote" might turn into "ask the customer", because four vegan guests still need something to eat that isn't a wrap.

**Show:** [paper] The step card `draft the quote` struck through, thread, `ask the customer`; four dashed wraps.

## Scene 17: Say so
*Source: Common mistakes*

**Headline:** Tell it ==the plan can change==

**Say:** Put that in the instructions, though. If they never mention changing the plan, many models will just finish the old one.

**Show:** [wood] An instruction card with a marked line; the model.

## Scene 18: The answer
*Source: Recap*

**Headline:** Steps you can ==finish and check==

**Say:** So how do you break up a big job? Into steps about the size of one call or one helper's job, each with a result you can check.

**Show:** [paper] The red stairs with the model on top; a tick on each step.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==reasoning between steps==

**Say:** Next, we'll look at the research idea behind reasoning between steps.

**Show:** [night] End card, with the red stairs.
