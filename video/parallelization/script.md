---
lesson: parallelization
number: "13.3"
title: "Parallelization"
style: paper
topic: "Parallelization"
question: "Can three checks run at the same time?"
motif: "red stopwatch"
next: { number: "13.4", title: "Orchestrator-workers" }
url: https://learn-with-will.github.io/ai-agents/lesson/parallelization
---

# Script: Parallelization

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red stopwatch is the motif: do we save time by running calls together? Blue bars = model calls over time. The review is the café's bad review with the nuts. No model or provider is named.

---

## Scene 1: The question
*Source: summary; Why you need it*

**Headline:** Can three checks run ==at the same time?==

**Say:** Can three checks run at the same time? That's what parallelization is about: several model calls at once, and code that combines their results.

**Show:** [paper] The question. On the right the red stopwatch.

## Scene 2: A review
*Source: Try it*

**Headline:** Lovely scones, ==but…==

**Say:** Say somebody writes a review of your café. The scones were lovely, but the waiter laughed when they asked about nuts, and they had a reaction after the cake.

**Show:** [café street set] The guest; the review bubble; a scone, then a cake.

## Scene 3: Three checks
*Source: Why you need it*

**Headline:** Every review gets ==three checks==

**Say:** You check every review for three things: whether it mentions an allergic reaction, whether it complains about the staff, and whether it says anything about hygiene.

**Show:** [wood] The review; three cards arrive: allergy, staff, hygiene.

## Scene 4: One prompt
*Source: Why you need it*

**Headline:** One answer ==for everything==

**Say:** You could put all three questions in one prompt. That can work, but then a single answer has to get everything right.

**Show:** [paper] Three questions tied to one model, one answer card.

## Scene 5: One after another
*Source: Why you need it*

**Headline:** Or wait ==three times as long==

**Say:** Or you could make three separate calls, one after another, and wait three times as long.

**Show:** [dark] Three blue bars in a staircase, the stopwatch running.

## Scene 6: Nobody has to wait
*Source: Why you need it*

**Headline:** None of them ==needs another==

**Say:** But these checks don't depend on each other. None of them has to wait for another one to finish, so they can all start together.

**Show:** [night] The three bars move and line up under each other at the left; red start line.

## Scene 7: How it runs
*Source: The code*

**Headline:** Each question, ==its own request==

**Say:** Your code sends each question in a request of its own, and while one call waits for its answer, the others can go ahead.

**Show:** [blueprint] Laptop, three threads to three models at the same time.

## Scene 8: In order
*Source: The code*

**Headline:** Answers come back ==in order==

**Say:** The answers come back in the same order as the questions. So your code can put the names back on them, and it has a yes or a no for each check.

**Show:** [paper] Three question cards, three threads, the answers yes, yes, no.

## Scene 9: Split the work
*Source: Two kinds*

**Headline:** Splitting the work ==is sectioning==

**Say:** Splitting a job into different checks like this is called sectioning, and it's one of two ways to use the pattern.

**Show:** [map] One review cut into three different cards by the scissors.

## Scene 10: Ask it three ways
*Source: Two kinds; The code*

**Headline:** Repeating the work ==is voting==

**Say:** The other one is voting. You ask one question three ways, for example whether the owner should reply today, and the majority decides.

**Show:** [night] One question on three cards; three ballots yes, yes, no; the box.

## Scene 11: Different words
*Source: The code*

**Headline:** Change ==the wording==

**Say:** The wording has to change each time, because a model that gets the identical question three times tends to repeat itself.

**Show:** [paper] Left three identical cards with the same answer, the red parrot; right three different cards.

## Scene 12: Counting votes
*Source: The code; Common mistakes*

**Headline:** Code ==counts the votes==

**Say:** Your code counts the votes, and you choose the rule. A majority is fine for a reply, but for allergies you might act on a single yes.

**Show:** [wood] Calculator; `reply: 2 of 3`; `allergy: 1 yes is enough`.

## Scene 13: Right about both
*Source: Try it*

**Headline:** The checks ==were right==

**Say:** When we ran the three checks on that review, they found the allergy and the complaint about the staff, and they were right about both.

**Show:** [map] The review with two marked lines; allergy tick, staff tick, hygiene no.

## Scene 14: No time saved
*Source: Try it*

**Headline:** Together ==was no faster==

**Say:** But look at the times. One after another, the calls took twelve point four seconds, and together they took sixteen point three.

**Show:** [dark] Two bars to scale: `12.4 s` and `16.3 s`; the stopwatch.

## Scene 15: One card
*Source: Try it*

**Headline:** One graphics card, ==one at a time==

**Say:** So we saved no time at all. The model was running on our own computer with one graphics card, and it handled one request at a time.

**Show:** [blueprint] Three requests queue in front of one machine; barrier.

## Scene 16: A hosted model
*Source: Try it*

**Headline:** Hosted: ==as long as the slowest==

**Say:** With a hosted model, it's different. There, calls that run together take about as long as the slowest one.

**Show:** [night] A cloud; three bars side by side, the longest one marked.

## Scene 17: Limits
*Source: Try it; Common mistakes*

**Headline:** Every call ==still counts==

**Say:** Every call still counts toward your rate limit, so cap how many run at once. And compare first, because one call might give you the same quality as three.

**Show:** [wood] Stop sign with `max 3`, request cards; a scale: one call against three.

## Scene 18: The answer
*Source: Recap; Common mistakes; Try it*

**Headline:** Yes, if they're ==independent==

**Say:** So can three checks run at the same time? Yes, if none of them needs another's answer. How much time you save depends on where the model runs.

**Show:** [paper] The red stopwatch; three bars starting together.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==who picks the parts?==

**Say:** Next, we'll let a model decide what the parts are.

**Show:** [night] End card, with the red stopwatch.
