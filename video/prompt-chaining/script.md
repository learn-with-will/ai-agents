---
lesson: prompt-chaining
number: "13.1"
title: "Prompt chaining"
style: paper
topic: "Prompt chaining"
question: "Why split one prompt into several?"
motif: "red chain"
next: { number: "13.2", title: "Routing" }
url: https://learn-with-will.github.io/ai-agents/lesson/prompt-chaining
---

# Script: Prompt chaining

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red chain is the motif: model calls that run in a fixed order. The iron gate = a check in code between two steps. The café's newsletter is the job.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** Why split ==one prompt into several?==

**Say:** Why split one prompt into several? That's the idea behind prompt chaining, where each model call works on the result of the one before.

**Show:** [paper] The question. On the right the red chain.

## Scene 2: Monday's newsletter
*Source: Why you need it*

**Headline:** A newsletter ==every Monday==

**Say:** Say your café sends out a newsletter every Monday, with the new item, the week's special and any event that's coming up.

**Show:** [café street set] The staff member; the newsletter; strips `new item`, `special`, `event`.

## Scene 3: All in one go
*Source: Why you need it*

**Headline:** One prompt, ==the whole job==

**Say:** You could ask a model for all of it in one go, and most weeks that would be fine.

**Show:** [wood] One big prompt card, thread to the model, thread to the newsletter; green tick.

## Scene 4: When it fails
*Source: Why you need it*

**Headline:** Then you ==start all over==

**Say:** But some weeks the special is missing, or the text is twice as long as it should be, and then you have to start again from the beginning.

**Show:** [dark] A newsletter with a dashed hole `special?`; a very long newsletter; red loop arrow.

## Scene 5: The steps never change
*Source: Why you need it*

**Headline:** The steps ==never change==

**Say:** The steps of this job never change, though. So your code can run them one at a time, and check each result before it goes any further.

**Show:** [night] The laptop; the chain grows link by link; a tick over each link.

## Scene 6: First an outline
*Source: The pattern*

**Headline:** Call one writes ==only an outline==

**Say:** The first call gets this week's news and writes only an outline, with exactly three sections and one line for each.

**Show:** [paper] News card, thread to the model, thread to the outline memo with three lines.

## Scene 7: The gate
*Source: The pattern; The chain*

**Headline:** A gate is ==a check in code==

**Say:** Then the outline comes to a gate, which is a check in your code. It counts the sections, and it looks for this week's special.

**Show:** [blueprint] The outline in front of the iron gate; laptop above; `3 sections` tick, `special` tick.

## Scene 8: One retry
*Source: The chain*

**Headline:** Ask once more, ==and name the problem==

**Say:** If something's missing, the chain asks the model one more time and names the problem, so the model knows what to fix.

**Show:** [map] The outline with a missing special goes back to the model along the thread, with a card `add the special`.

## Scene 9: Or stop
*Source: The chain*

**Headline:** Fails again? ==Stop there==

**Say:** If the outline fails a second time, the program stops, because a missing newsletter is better than a wrong one.

**Show:** [dark] The shut gate, the stop sign; the dashed place `no newsletter`.

## Scene 10: The second call
*Source: The pattern; The chain*

**Headline:** Call two writes ==the newsletter==

**Say:** Once the outline has passed, a second call turns it into the newsletter, and it's told to stay under a hundred and fifty words.

**Show:** [paper] The outline, thread to the model, thread to the newsletter; strip `under 150 words`.

## Scene 11: Count the words
*Source: The pattern; The chain*

**Headline:** Code ==counts the words==

**Say:** Your code counts those words as well. Only when there are too many does a third call come in, to shorten the text.

**Show:** [blueprint] The newsletter at the second gate, calculator with the count; the scissors as the third call.

## Scene 12: Gates are cheap
*Source: The chain; Common mistakes*

**Headline:** Gates ==cost nothing==

**Say:** These gates are plain code, so they cost nothing and always give the same answer. Don't ask a model to check something that code can count.

**Show:** [wood] The iron gate with a price tag `free`; the model with a word-count bubble and a cross.

## Scene 13: The price
*Source: The pattern; Recap*

**Headline:** You pay ==in time==

**Say:** What you pay with is time, since there are more calls now, and each of them has to wait for the last one.

**Show:** [night] Three blue bars one after the other; the clock.

## Scene 14: We tried it
*Source: Try it*

**Headline:** Both gates ==passed==

**Say:** When we ran the chain, both gates passed, and we got a friendly newsletter of seventy-seven words.

**Show:** [paper] The newsletter, two green ticks; figure `77`.

## Scene 15: It made something up
*Source: Try it*

**Headline:** It ==made something up==

**Say:** It also told everyone that Friday's music was free and open to all. That wasn't in the news, so the model had made it up.

**Show:** [wood] The news card `Live music, Friday 18:00`; the newsletter line `free and open to all` marked, red strip `made up`.

## Scene 16: What gates miss
*Source: Try it*

**Headline:** Gates find ==only what they check==

**Say:** You might think a text that passed every gate is ready to send. But a gate only finds what it checks for, so let a person read it first.

**Show:** [halves] Left, dark: the newsletter with ticks, `ready to send?`. Right, paper: the staff member reads it.

## Scene 17: When not to chain
*Source: Common mistakes*

**Headline:** Changing steps? ==Don't chain==

**Say:** And if the steps change from one time to the next, a chain is the wrong tool. Use routing for that, or an agent.

**Show:** [map] The chain with its links pulled apart; strips `routing` and `an agent`.

## Scene 18: The answer
*Source: Recap*

**Headline:** Easier to get right, ==easier to fix==

**Say:** So why split one prompt into several? Because each call is then easier to get right and easier to fix, as long as you know the steps in advance.

**Show:** [paper] The red chain, each link with its step: outline, check, write.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the right place==

**Say:** Next, we'll send each message to the right place.

**Show:** [night] End card, with the red chain.
