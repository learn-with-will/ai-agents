---
lesson: evaluator-optimizer
number: "13.5"
title: "Evaluator-optimizer"
style: paper
topic: "Evaluator-optimizer"
question: "Can one model call check another?"
motif: "red pen"
next: { number: "14.1", title: "Multi-agent systems" }
url: https://learn-with-will.github.io/ai-agents/lesson/evaluator-optimizer
---

# Script: Evaluator-optimizer

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red pen is the motif: the evaluator, which marks what the writer wrote. Blue head = the writer, green head = the evaluator. The job is a reply to a bad review. No model or provider is named.

---

## Scene 1: The question
*Source: summary; Why you need it*

**Headline:** Can one model call ==check another?==

**Say:** Can one model call check another? That's the evaluator-optimizer pattern, where one call writes something and a second one looks for problems in it.

**Show:** [paper] The question. On the right the red pen.

## Scene 2: A bad review
*Source: Why you need it*

**Headline:** A cold latte, ==and no sorry==

**Say:** Say your café gets a bad review from someone whose latte was cold. Nobody said sorry, so they're never coming back.

**Show:** [café street set] The guest; the review in a bubble.

## Scene 3: A good reply
*Source: Why you need it*

**Headline:** What a good reply ==needs==

**Say:** A good reply is short. It apologizes, names what went wrong and offers to talk, but it doesn't promise anybody a free coffee.

**Show:** [wood] A reply card; three ticks arrive: sorry, what went wrong, let's talk; a cup crossed out.

## Scene 4: What code can't tell
*Source: Why you need it*

**Headline:** Code counts words, ==not meaning==

**Say:** Your code can check the length, because it can count the words. It can't tell whether the reply names this customer's real problem.

**Show:** [blueprint] Laptop and calculator with a tick; a question mark over `the real problem`.

## Scene 5: A second call
*Source: Why you need it*

**Headline:** A second call ==can tell==

**Say:** A second model call can tell, as long as you say what it should look for.

**Show:** [night] The green evaluator arrives with the red pen and a list.

## Scene 6: Back and forth
*Source: Why you need it; The code*

**Headline:** Write, check, ==write again==

**Say:** So the writer drafts a reply, and the evaluator checks it. If it finds a problem, its feedback goes back to the writer, who tries again.

**Show:** [paper] Blue writer, thread with the draft to the green evaluator, thread back with a red note.

## Scene 7: A vague question
*Source: The code; Common mistakes*

**Headline:** Vague question, ==vague answer==

**Say:** The evaluator needs clear criteria. If you ask it whether a reply is good, the answer will be vague, and the writer can't do much with that.

**Show:** [dark] Bubble `Is this a good reply?`; the evaluator's bubble `Quite nice, I guess`; the writer with a question mark.

## Scene 8: Concrete questions
*Source: The code*

**Headline:** Three things ==to look for==

**Say:** So ask about things it can find. Does the reply say sorry? Does it name what went wrong? Does it offer anything for free?

**Show:** [map] The clipboard with three questions, one after the other.

## Scene 9: A list of problems
*Source: The code*

**Headline:** An empty list ==means it passed==

**Say:** Your code turns the answers into a list of advice for the writer, and when that list is empty, the reply has passed.

**Show:** [paper] Memo `Say sorry.`, `Name what went wrong.`; then an empty memo with a green tick.

## Scene 10: Words in code
*Source: The code; Common mistakes*

**Headline:** Count the words ==in code==

**Say:** One check stays in your code, and that's the length. Counting words is something code does better than a model.

**Show:** [wood] The calculator beside the model; `under 60 words`.

## Scene 11: A limit
*Source: The code; Common mistakes*

**Headline:** Three rounds, ==then a person==

**Say:** And you need a limit, because two calls can disagree forever. After three rounds, the loop ends, and the owner reads the reply before it's posted.

**Show:** [dark] The red loop turns, counts 1, 2, 3; stop sign; the owner.

## Scene 12: Test the evaluator
*Source: Try it*

**Headline:** First, ==test the checker==

**Say:** When we tried it, we tested the evaluator first. We gave it a bad reply that said, "Please come back, your next coffee is on us!"

**Show:** [paper] The bad reply card, thread to the green evaluator; the red pen beside it.

## Scene 13: Three problems found
*Source: Try it*

**Headline:** It found ==all three==

**Say:** It found all three problems. There was no apology, nothing about what went wrong, and the free coffee shouldn't have been there.

**Show:** [night] The reply, marked with the red pen; three crossed lines arrive.

## Scene 14: The writer's turn
*Source: Try it*

**Headline:** The first draft ==passed==

**Say:** Then the writer had its turn, and its first draft passed at once. So the loop was over after one round.

**Show:** [map] The writer's reply; the evaluator; a big green tick; `1 round`.

## Scene 15: Isn't it pointless?
*Source: You might think*

**Headline:** Its own work: ==pointless?==

**Say:** You might think it's pointless when the same model checks what it wrote. In the last chapter, a model that got nothing new to go on did badly.

**Show:** [halves] Left, dark: one head looking at its own text, `fine!`. Right, paper: an empty hand: `nothing new`.

## Scene 16: Criteria and one job
*Source: You might think*

**Headline:** Give it ==criteria and one job==

**Say:** Here, the second call gets criteria and a single job, which is to look for problems. That makes the difference, although it can still miss some.

**Show:** [paper] The green evaluator with clipboard and red pen; a magnifier.

## Scene 17: What nobody asked
*Source: Try it*

**Headline:** It misses ==what you don't ask==

**Say:** A made-up promise could get through, for example, because none of our criteria asks about that. If it matters to you, add a criterion.

**Show:** [blueprint] The clipboard with three lines; a fourth arrives: `made-up promises?`.

## Scene 18: What it costs
*Source: Common mistakes*

**Headline:** Two calls ==every round==

**Say:** Every round costs two calls, so keep this pattern for texts that matter.

**Show:** [wood] Blue and green bars, a pair per round; the coin.

## Scene 19: The answer
*Source: Recap*

**Headline:** Yes, with ==clear criteria and a limit==

**Say:** So can one model call check another? Yes, if the criteria are clear and the rounds are limited. Whatever doesn't pass goes to a person.

**Show:** [paper] The red pen beside the marked reply; three strips.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==several agents==

**Say:** Next, chapter fourteen looks at several agents working together.

**Show:** [night] End card, with the red pen.
