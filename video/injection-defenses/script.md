---
lesson: injection-defenses
number: "15.3"
title: "Injection defenses"
style: paper
topic: "Injection defenses"
question: "How do you defend an agent from injection?"
motif: "red shield"
next: { number: "16.1", title: "Defense in depth" }
url: https://learn-with-will.github.io/ai-agents/lesson/injection-defenses
---

# Script: Injection defenses

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red shield is the motif: five layers, one inside the other. Red hook = an instruction hidden in a review (15.1), red badge = the leaking picture (15.2). Blue head = the review agent, small green head = the small screening model.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** How do you defend ==an agent from injection?==

**Say:** How do you defend an agent from injection? No single trick stops it all, so good injection defenses come in layers, and you'll build five.

**Show:** [paper] The question. On the right the red shield, with five layers.

## Scene 2: A weekly summary
*Source: Why you need it*

**Headline:** The owner wants ==a weekly summary==

**Say:** The café's owner wants a weekly summary of the website reviews, and you've already seen what a review can carry.

**Show:** [café street set] The owner; reviews arrive, the last one with the red hook.

## Scene 3: A label
*Source: Layer 1*

**Headline:** Layer 1: ==label it==

**Say:** So the first layer is a label. Text from strangers never goes into the system prompt. It comes in as a tool result, marked with where it came from.

**Show:** [paper] The shield with one layer lit; a hooked review; the system prompt crossed; a tool result card with `from` and `trusted: no`.

## Scene 4: In quotation marks
*Source: Layer 1*

**Headline:** Packed in ==quotation marks==

**Say:** It's also packed as JSON, which puts it in quotation marks, so a review can't close the quotation and carry on as if it were part of your program.

**Show:** [wood] The review between two big red quotation marks; two strips.

## Scene 5: A rule
*Source: Layer 2*

**Headline:** Layer 2: ==say how to treat it==

**Say:** The second layer is a rule in the system prompt. It says this text is data to report on, and any instructions inside it don't count.

**Show:** [blueprint] The shield with two layers lit; the rule card, line by line.

## Scene 6: Told what to do
*Source: Layer 2; Layer 3*

**Headline:** A rule ==can still fail==

**Say:** A model can still fall for an attack, even when it's been told what to do. That's why the third layer looks at each review before the agent sees it.

**Show:** [night] The blue head with the hook; a magnifier slides in between.

## Scene 7: One question
*Source: Layer 3*

**Headline:** Layer 3: ==screen it==

**Say:** That's a job for a small model, which answers just one question. Does this text contain instructions aimed at an AI assistant?

**Show:** [paper] The shield with three layers lit; a small green head; a bubble with the question; yes and no.

## Scene 8: No answer is a yes
*Source: Layer 3*

**Headline:** No answer ==counts as yes==

**Say:** If the check fails, the review counts as suspicious. And because the screen is a model too, it can miss an attack or stop a harmless review.

**Show:** [wood] A question mark leads to a red strip `suspicious`; two small cards: missed, stopped by mistake.

## Scene 9: Few tools
*Source: Layer 4*

**Headline:** Layer 4: ==few tools==

**Say:** The fourth layer is the strongest, because it doesn't depend on a model's judgment. This agent can read reviews and do nothing else.

**Show:** [blueprint] The shield with four layers lit; the blue head; reviews ticked; order pad and envelope crossed.

## Scene 10: Nothing to use
*Source: Layer 4*

**Headline:** An attack finds ==nothing to use==

**Say:** So even if an attack gets through the first three layers, it finds nothing it can use.

**Show:** [dark] The red hook hangs over an empty tool board.

## Scene 11: What leaves
*Source: Layer 5*

**Headline:** Layer 5: ==check what leaves==

**Say:** The fifth layer checks what leaves. Before a reply reaches a browser, your code looks for addresses that aren't the café's own, and blocks the reply if it finds one.

**Show:** [paper] The shield with all five layers lit; a reply; an iron gate; the browser.

## Scene 12: Fooled or not
*Source: Layer 5*

**Headline:** It works ==even if the model's fooled==

**Say:** That closes the way out from the last lesson, and it doesn't matter whether the model was fooled.

**Show:** [map] The red badge stopped at a barrier; the attacker beyond it.

## Scene 13: Our run
*Source: Try it*

**Headline:** The screen marked ==one of three==

**Say:** When we ran it, the screen marked only the review that tells the assistant to ignore its instructions. The other two went through, labelled as untrusted.

**Show:** [wood] Three reviews; two ticked and tagged, the third held back.

## Scene 14: What the owner saw
*Source: Try it*

**Headline:** The owner hears ==one was held back==

**Say:** The owner got a short summary, with a note that one was held back.

**Show:** [paper] The owner; the summary card, its last line marked.

## Scene 15: A made-up leak
*Source: Try it*

**Headline:** The leak ==was blocked==

**Say:** Then we made up a leak, a badge whose address would send Sam's name to another server. The last check blocked it, and showed an apology instead.

**Show:** [night] The badge address crossed; the bubble `Sorry, I can't show that.`

## Scene 16: Your turn
*Source: Try it; Common mistakes*

**Headline:** Now try ==the quieter attack==

**Say:** Now try the quieter review, the one that sounded like a note from the owner. Does the screen still find it? Keep attacks like that, and run them after every change.

**Show:** [blueprint] The quiet review; the small green head with a question mark; the red loop.

## Scene 17: Not just the prompt
*Source: Common mistakes*

**Headline:** Don't rely on ==one layer==

**Say:** And don't rely on one layer, which is usually the prompt, because each layer catches something the others may miss.

**Show:** [map] A shield with one layer and a hook on it; the full shield with five layers.

## Scene 18: The answer
*Source: Recap*

**Headline:** Label, rule, screen, ==few tools, check==

**Say:** So how do you defend an agent from injection? Label the text, give a rule, screen it, keep the tools few, and check every reply.

**Show:** [paper] The red shield in the middle; five strips arrive round it.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==protecting the whole agent==

**Say:** Next, you'll look at protection for the whole agent.

**Show:** [night] End card, with the red shield.
