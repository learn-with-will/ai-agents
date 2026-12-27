---
lesson: project-order-assistant-eval
number: "17.5"
title: "Project: an eval for the order assistant"
style: paper
topic: "Order assistant eval"
question: "Did that change make your agent worse?"
motif: "traffic light"
next: { number: "18.1", title: "Traces" }
url: https://learn-with-will.github.io/ai-agents/lesson/project-order-assistant-eval
---

# Script: Project: an eval for the order assistant

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the traffic light is the motif: red stops a change that made something worse, green lets it through. Red card box = the test set (17.2), dots = trials.

---

## Scene 1: The question
*Source: What you'll build*

**Headline:** Did that change ==make your agent worse?==

**Say:** Did that change make your agent worse? In this project you'll build an order assistant eval, and one command will tell you.

**Show:** [paper] The question. On the right the traffic light, showing red.

## Scene 2: One sentence
*Source: What you'll build; Check your work*

**Headline:** One new sentence, ==twenty cases==

**Say:** Say someone changes one sentence in the instructions. The command runs all twenty cases through the real assistant, and it runs each of them three times.

**Show:** [café street set] The instructions with one marked line; the card box; three loops.

## Scene 3: The record
*Source: Steps, step 1*

**Headline:** Write down ==what happened==

**Say:** For every trial it keeps a record, with the replies, the tool calls, the orders and the number of steps.

**Show:** [blueprint] A record card, line by line.

## Scene 4: Reset the shop
*Source: Steps, step 2*

**Headline:** First, ==reset the shop==

**Say:** Before a trial starts, the harness resets the test shop, so the stock is the same each time and there are no orders.

**Show:** [paper] The full tray; the empty order pad; the red loop.

## Scene 5: Why it matters
*Source: Steps, step 2*

**Headline:** Without it, ==trials interfere==

**Say:** Without that, a trial that ordered croissants would leave fewer for the next one, and your results would depend on the order of the cases.

**Show:** [night] Two trays, the second half empty; a thread between them.

## Scene 6: Send the messages
*Source: Steps, step 2*

**Headline:** Then ==play the customer==

**Say:** Then it sends the customer's messages one after another, and when the assistant is done, it reads what happened in the shop.

**Show:** [wood] Two message cards go to the blue head; the order pad under a magnifier.

## Scene 7: The grader
*Source: Steps, step 3*

**Headline:** The grader ==compares==

**Say:** Now the grader compares that with what the case expects. It checks the orders first, and then the rules for tool calls and the reply.

**Show:** [paper] Expected and actual order cards; the list of three checks.

## Scene 8: An empty list
*Source: Steps, step 3*

**Headline:** An empty list ==is a pass==

**Say:** What comes back is a list of the things that went wrong, so if the list is empty, the trial passed.

**Show:** [blueprint] An empty list with a tick; a list with one line and a cross.

## Scene 9: An error
*Source: Steps, steps 4 and 5*

**Headline:** One failure ==turns it red==

**Say:** At the end you get a line for each case. And unless every case passed every trial, the command ends with an error.

**Show:** [dark] A terminal with four lines; the traffic light turns red.

## Scene 10: Stop the change
*Source: Steps, step 6*

**Headline:** The check ==can stop a change==

**Say:** That error is what lets you automate it. On GitHub, a workflow can run the eval whenever a change touches the assistant, and stop a bad one.

**Show:** [map] The change on the road, the barrier and the traffic light, the café behind it.

## Scene 11: Our run
*Source: Check your work*

**Headline:** Ours: ==17 of 20==

**Say:** When we ran it, it took about seven minutes. Seventeen of the twenty cases passed all three trials, and three didn't.

**Show:** [wood] A grid of twenty cases with three dots each; three rows with red dots.

## Scene 12: Two that wobble
*Source: Check your work*

**Headline:** Twice right, ==once wrong==

**Say:** Two of those three worked twice and failed once, with nothing ordered. A single run could have missed that.

**Show:** [paper] Two rows of dots, one red in each; an empty order pad.

## Scene 13: Pass hat three
*Source: Check your work*

**Headline:** pass^3: ==85%==

**Say:** That's why the report also gives you pass hat three, the chance that all three tries succeed. In our run it was eighty-five percent.

**Show:** [night] Large 85% with the small target.

## Scene 14: The sold-out scone
*Source: Check your work*

**Headline:** It asked, ==but never ordered==

**Say:** The third case failed every time. The customer wanted lattes and a scone, but the scone was sold out, so the assistant asked what they'd like instead.

**Show:** [wood] The empty plate; the bubble `What instead?`; three red dots.

## Scene 15: Wrong or polite
*Source: Check your work*

**Headline:** Wrong, ==or just polite?==

**Say:** It never ordered the lattes. Our case calls that wrong, but you could say that asking is polite, so the café has to decide.

**Show:** [paper] Two lattes waiting; two strips; the staff member.

## Scene 16: Read every failure
*Source: Check your work*

**Headline:** Who is wrong: ==agent, case or check?==

**Say:** So read every failure before you change anything. The agent may be wrong, but so may the case, or the check may be too strict.

**Show:** [blueprint] Three cards with a question mark: agent, case, check.

## Scene 17: One thing
*Source: Check your work*

**Headline:** Change ==one thing==

**Say:** Then change one thing and run the whole set again. Look at which cases changed, in both directions.

**Show:** [night] Two columns of dots; one row turned green, one turned red.

## Scene 18: Not all the time
*Source: What you'll build*

**Headline:** Run it ==when something changes==

**Say:** With a hosted model, a full run needs well over a hundred requests. So run it when something changes, and not all the time.

**Show:** [dark] A stack of coins; the strip `100+ requests`.

## Scene 19: The answer
*Source: Recap*

**Headline:** Run it, ==then read what failed==

**Say:** So did that change make your agent worse? Run the command, look at which cases changed, and read every failure.

**Show:** [paper] The traffic light in the middle, turning green; three strips.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==inside a single run==

**Say:** Next, you'll look inside a single run, step by step.

**Show:** [night] End card, with the traffic light.
