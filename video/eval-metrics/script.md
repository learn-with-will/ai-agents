---
lesson: eval-metrics
number: "17.3"
title: "Eval metrics"
style: paper
topic: "Eval metrics"
question: "Is an agent that usually works good enough?"
motif: "red target"
next: { number: "17.4", title: "LLM-as-a-judge" }
url: https://learn-with-will.github.io/ai-agents/lesson/eval-metrics
---

# Script: Eval metrics

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red target is the motif: one dart a trial. A dart in the middle = the trial passed. Red card box = the test set (17.2).

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** Is an agent that ==usually works good enough?==

**Say:** Is an agent that usually works good enough? Eval metrics put a number on “usually”, so that you can decide.

**Show:** [paper] The question. On the right the red target with darts, one of them off the middle.

## Scene 2: Two runs
*Source: Why you need it*

**Headline:** Nineteen pass, ==then eighteen==

**Say:** The café runs its twenty cases once, and nineteen pass. Then it runs them again, and this time only eighteen do.

**Show:** [café street set] Two score cards, 19 of 20 and 18 of 20.

## Scene 3: Worse?
*Source: Why you need it*

**Headline:** Did it ==get worse?==

**Say:** So did the agent get worse? You can't tell from that, because the agent takes a different way each time, and the runs differ.

**Show:** [night] The blue head; two different roads; a question mark.

## Scene 4: Success rate
*Source: How often it succeeds*

**Headline:** First: ==the success rate==

**Say:** The number to start with is the success rate. It's the share of trials that passed every check.

**Show:** [paper] A row of trials with ticks and one cross; the strip `success rate`.

## Scene 5: Each case
*Source: How often it succeeds*

**Headline:** A total ==hides a case==

**Say:** Report it for each case as well as in total, because ninety-three percent hides the fact that one case fails every time.

**Show:** [wood] A big 93%; the card slides aside and shows one row of crosses.

## Scene 6: How it got there
*Source: How often it succeeds*

**Headline:** How did it ==get there?==

**Say:** A few more numbers show how the agent got there. Steps can reveal that it goes in circles, tokens that runs get expensive, and time that customers wait.

**Show:** [blueprint] Three cards: the loop, the coins, the stopwatch.

## Scene 7: Three steps, now eight
*Source: How often it succeeds*

**Headline:** It passes, ==but it got slower==

**Say:** Say a task used to need three steps and now needs eight. The agent still passes, but it's become slower and more expensive.

**Show:** [paper] A row of three blocks above a row of eight.

## Scene 8: One question
*Source: One success or all of them*

**Headline:** Right once, ==or every time?==

**Say:** Now run each case several times, and a new question comes up. Is it enough to be right once, or does it have to be right every time?

**Show:** [dark] Two targets: one dart in the middle of three, and three of three.

## Scene 9: Pass at three
*Source: One success or all of them*

**Headline:** pass@3: ==at least one==

**Say:** The first number is called pass at three. It's the chance that at least one of three tries succeeds.

**Show:** [wood] A target with three darts, one in the middle; strip `at least one`.

## Scene 10: Several drafts
*Source: One success or all of them*

**Headline:** Fine ==for drafts==

**Say:** That suits work where a person picks the best of several drafts, because one good draft is all they need.

**Show:** [paper] The staff member; three drafts, one with a ring.

## Scene 11: One try each
*Source: One success or all of them*

**Headline:** A customer gets ==one try==

**Say:** But a customer has no such choice. Each one gets a single try, and the next customer gets another.

**Show:** [night] Three customers in a row, each with one dart.

## Scene 12: Pass hat three
*Source: One success or all of them*

**Headline:** pass^3: ==all of them==

**Say:** So for customers there's a second number, called pass hat three. It's the chance that all three tries succeed.

**Show:** [wood] A target with three darts in the middle; strip `all three`.

## Scene 13: Three in a row
*Source: One success or all of them*

**Headline:** 75% once, ==42% three times==

**Say:** And it's much stricter. If a case works seventy-five percent of the time, you'll see three successes in a row only about forty-two percent of the time.

**Show:** [blueprint] Three bars multiply down: only 75% and 42% are named.

## Scene 14: One failure in four
*Source: Try it*

**Headline:** One failure, ==still 100%==

**Say:** You can see the difference with four trials where one fails. Pass at three still says a hundred percent, as if nothing had happened.

**Show:** [paper] Four trials, one cross; the card pass@3 100%.

## Scene 15: The honest number
*Source: Try it*

**Headline:** pass^3 says ==25%==

**Say:** Pass hat three falls to twenty-five percent. For the order assistant, that's the honest one.

**Show:** [dark] A large 25%; the strip `the honest number`.

## Scene 16: Passed once
*Source: You might think*

**Headline:** Passed once ==isn't reliable==

**Say:** You might think it's reliable because it passed every case once. But researchers found that even the best agents of 2024 were inconsistent.

**Show:** [map] The blue head with a rosette; the strip `passed once` struck out.

## Scene 17: Eight in a row
*Source: You might think*

**Headline:** Eight in a row: ==below 25%==

**Say:** In their shop tasks, the chance of succeeding eight times in a row was below twenty-five percent.

**Show:** [night] Eight places in a row; `below 25%`.

## Scene 18: Small numbers
*Source: Small numbers*

**Headline:** 93, then 90: ==maybe chance==

**Say:** Be careful with small samples, though. If you only run three trials a case, going from ninety-three percent to ninety may just be chance.

**Show:** [wood] Two score cards, 93% and 90%; dice of chance as a question mark.

## Scene 19: A clear signal
*Source: Small numbers*

**Headline:** Look at ==which cases changed==

**Say:** So look at which cases changed, and run those more often. One that always passed and now fails twice is a clear signal.

**Show:** [blueprint] Two rows of trials for one case: three ticks, then two crosses; a ring.

## Scene 20: The answer
*Source: Recap*

**Headline:** For customers, ==count every try==

**Say:** So is an agent that usually works good enough? It can be, if a person picks the best result. For customers, every try has to succeed.

**Show:** [paper] The red target in the middle; the staff member with one tick, the customer with three.

## Scene 21: Next
*Source: closing line; front matter next*

**Headline:** Next: ==judging what code can't==

**Say:** Next, you'll judge the things that code can't.

**Show:** [night] End card, with the red target.
