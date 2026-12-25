---
lesson: agent-that-goes-in-circles
number: "12.5"
title: "An agent that goes in circles"
style: paper
topic: "Going in circles"
question: "Why does an agent go in circles?"
motif: "red train"
next: { number: "13.1", title: "Prompt chaining" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-that-goes-in-circles
---

# Script: An agent that goes in circles

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red train on its round track is the motif: an agent that goes in circles; a siding is its way out. Blue card = tool call, green card = result. The red clipboard is the agent's plan (from 12.1).

---

## Scene 1: The question
*Source: summary*

**Headline:** Why does an agent ==go in circles?==

**Say:** Why does an agent go in circles? Going in circles can mean repeating the same call, never finishing, or overthinking a simple order.

**Show:** [paper] The question. On the right the red train going round its track.

## Scene 2: An oat latte
*Source: What you see*

**Headline:** A long wait ==for an oat latte==

**Say:** Imagine a customer who asks for an oat latte. Nothing comes back for a long time, and then they read that a member of staff will help.

**Show:** [café street set] The guest, the bubble `An oat latte, please.`; a clock; a bubble `A member of staff will help.`

## Scene 3: The log
*Source: What you see*

**Headline:** The same call, ==again and again==

**Say:** The log shows what happened. The agent checked the stock, got back the word "error", and made the same call again until it ran into the step limit.

**Show:** [night] Blue `oat latte?` calls with green `Error` results stack up; the last is a stop strip.

## Scene 4: Broken on purpose
*Source: What you see*

**Headline:** We ==broke it on purpose==

**Say:** We caused this one ourselves, with a tool that always answers "error" and a small stand-in for the model that keeps repeating its call.

**Show:** [wood] The wrench and the broken tool; a grey stand-in head; the train track small behind it.

## Scene 5: A real model
*Source: What you see*

**Headline:** A real model stopped, ==this time==

**Say:** A real model with the same broken tool tried three tools and then stopped by itself, but you can't rely on that.

**Show:** [paper] The blue model; three wrenches one after the other; a stop sign.

## Scene 6: Three patterns
*Source: What you see*

**Headline:** Three ways ==to go round==

**Say:** Other agents never finish, because the plan keeps growing or one step is never done. And some take ages over a simple order.

**Show:** [map] The clipboard growing line by line; a cup beside a clock.

## Scene 7: A result that says nothing
*Source: Why it happens*

**Headline:** "Error" ==says nothing==

**Say:** So where does it come from? Often from a result that says nothing useful. "Error" could mean that the item doesn't exist, the system is down, or the input was wrong.

**Show:** [dark] A green `Error` card; three strips with a question mark each.

## Scene 8: A reasonable guess
*Source: Why it happens*

**Headline:** Trying again ==is a fair guess==

**Say:** So trying again is a reasonable guess, and here it's the wrong one. The real tool would have said that oat latte isn't on the menu.

**Show:** [paper] The model goes round; then the real tool's card `not on the menu`, the menu board.

## Scene 9: No way out
*Source: Why it happens*

**Headline:** Instructions with ==no way out==

**Say:** Instructions can trap it as well. If it may only answer when every step is done, and one step can't be done, it's stuck.

**Show:** [night] The clipboard with one box that stays empty; the round track with no siding.

## Scene 10: Too much effort
*Source: Why it happens*

**Headline:** Too much effort ==for a small job==

**Say:** Or it does more than the job needs, because a high reasoning effort can lead a model to check things that nobody asked about.

**Show:** [wood] The effort dial turned up; one cup; extra checks piling up.

## Scene 11: Fix the results
*Source: How to fix it*

**Headline:** Say what happened, ==and what next==

**Say:** Fix the results first, so they say what happened and what to do next. In the last chapter, listing the menu in the error helped the model find the right name.

**Show:** [paper] The card `Error` struck through, thread, a card `not on the menu. Items: latte, tea …`; tick.

## Scene 12: A guard
*Source: How to fix it*

**Headline:** Let code ==count the calls==

**Say:** Then stop repeats in your code, with a small guard that counts identical calls. After the second one, the guard answers instead of the tool.

**Show:** [blueprint] Two blue calls pass to the tool; the third stops at the barrier; the count 1, 2, 3.

## Scene 13: What the guard says
*Source: How to fix it*

**Headline:** The third call ==gets advice==

**Say:** It says that the answer won't change, so the model should use what it has or tell the customer. That was enough to make our stand-in stop.

**Show:** [map] The guard's card with its message; the stand-in's bubble `Sorry, we don't have an oat latte.`

## Scene 14: Not for every tool
*Source: How to fix it*

**Headline:** Some repeats ==are fine==

**Say:** That doesn't suit every tool, though. Asking about a delivery three times can be right, because the answer may change.

**Show:** [wood] Three calls `delivery?` with three different results.

## Scene 15: A way out
*Source: How to fix it*

**Headline:** Give it ==a way out==

**Say:** Next, give the agent a way out. If a step can't be done after two tries, it should mark it as blocked, tell the customer what it found, and stop.

**Show:** [paper] The track with a siding; the clipboard with a step marked blocked.

## Scene 16: Effort and limits
*Source: How to fix it*

**Headline:** Less effort, ==and a limit==

**Say:** For simple jobs, lower the effort. And keep the step limit, because it turns an endless run into a hand-over.

**Show:** [night] The dial turned down; the stop sign and the staff member.

## Scene 17: The answer
*Source: Recap*

**Headline:** No news, no way out, ==too much effort==

**Say:** So why does an agent go in circles? Usually because a result told it nothing, its instructions gave it no way out, or it tried too hard on something simple.

**Show:** [paper] The red train leaves the circle by the siding; three strips.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==your code sets the steps==

**Say:** Next, chapter thirteen looks at workflows, where your code sets the steps.

**Show:** [night] End card, with the red train.
