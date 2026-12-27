---
lesson: defense-in-depth
number: "16.1"
title: "Defense in depth"
style: paper
topic: "Defense in depth"
question: "Is one safeguard enough for an agent?"
motif: "red padlock"
next: { number: "16.2", title: "Least privilege" }
url: https://learn-with-will.github.io/ai-agents/lesson/defense-in-depth
---

# Script: Defense in depth

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red padlock is the motif: one safeguard. Four of them stand for the four places to check. Red hook = an attack hidden in a text (15.1). Blue head = the agent, small green head = the small screening model.

---

## Scene 1: The question
*Source: Why you need it; Recap*

**Headline:** Is one safeguard ==enough for an agent?==

**Say:** Is one safeguard enough for an agent? Any safeguard can fail, and that's the reason for defense in depth.

**Show:** [paper] The question. On the right the red padlock.

## Scene 2: Plenty already
*Source: Why you need it*

**Headline:** The café has ==plenty of safeguards==

**Say:** The café's agents already have plenty of safeguards. There are step limits, checked orders, a screen for reviews and a check on links, and each was added for one problem.

**Show:** [café street set] The blue head; four strips arrive as they're named.

## Scene 3: A pile
*Source: Why you need it*

**Headline:** What ==isn't covered== at all?

**Say:** But while they're just a pile, it's hard to see what's covered twice and what isn't covered at all.

**Show:** [wood] A pile of tilted cards; two on one risk, an empty dashed place beside it.

## Scene 4: The next one catches it
*Source: Why you need it (definition)*

**Headline:** Past one, ==into the next==

**Say:** Defense in depth means having several independent protections, so a problem that gets past one meets the next.

**Show:** [night] The hook moves past an open padlock and stops at a shut one, with two more behind it.

## Scene 5: Four places
*Source: Four places to check*

**Headline:** ==Four places== to check

**Say:** So let's put them in order, by following a customer's message through the café. There are four places where you can check it.

**Show:** [paper] Bubble, the agent, a reply, a log book; a padlock drops on each of the four places.

## Scene 6: Input
*Source: Four places to check (Input)*

**Headline:** Input: what ==comes in==

**Say:** The first is the input, where you ask whether somebody's trying to steer the agent. A small model screens the reviews, and outside text gets a label.

**Show:** [paper] The place's name; a hooked review, the small green head with a magnifier, the tag `untrusted`.

## Scene 7: It misses
*Source: Four places to check (Input)*

**Headline:** It will ==miss something==

**Say:** That takes some work off the other layers, but it will always miss something.

**Show:** [dark] Three hooks hang at a gate; one is past it.

## Scene 8: Tools and permissions
*Source: Four places to check (Tools and permissions)*

**Headline:** Tools: what it ==may do==

**Say:** So the second place is the agent's tools and permissions. What's the worst this agent could do? You decide that, whatever the model believes.

**Show:** [blueprint] The place's name; the blue head and its tool list.

## Scene 9: No such tool
*Source: Four places to check (Tools and permissions)*

**Headline:** A fooled model ==can't use it==

**Say:** You choose its tools, how much it may order and how many steps it may take. Even a model that's been fooled can't use a tool it doesn't have.

**Show:** [wood] Three dials as cards; the hooked blue head reaches for a dashed place, `no refund tool`.

## Scene 10: Output
*Source: Four places to check (Output)*

**Headline:** Output: what ==goes out==

**Say:** Then comes the output. Before an order takes effect, your code compares it with the menu and the stock, and works out the total itself.

**Show:** [paper] The place's name; the order pad, the menu and stock ticked, the red calculator.

## Scene 11: Unknown links
*Source: Four places to check (Output)*

**Headline:** Unknown links ==stop here==

**Say:** It also stops any reply with an unknown link in it, and it never asks what the model meant.

**Show:** [map] A reply with an address; the barrier in front of the customer.

## Scene 12: Monitoring
*Source: Four places to check (Monitoring)*

**Headline:** Monitoring: what ==really happened==

**Say:** The fourth place is monitoring. You record every step, so you can find out what the other layers let through.

**Show:** [blueprint] The place's name; the log book open, steps arrive, one marked.

## Scene 13: Known risks
*Source: Which risks are covered*

**Headline:** Hold them up ==to known risks==

**Say:** With your safeguards in order, you can check them against published lists of the most important risks for agents.

**Show:** [wood] A clipping `OWASP`; a risk list; four small padlocks.

## Scene 14: Prompt injection
*Source: Which risks are covered (table)*

**Headline:** Prompt injection meets ==more than one check==

**Say:** Take prompt injection. The café has a screen, few tools and a check on replies, so if the screen fails, there are still two more.

**Show:** [paper] The hook; three padlocks with names; the first falls open.

## Scene 15: At least two
*Source: Which risks are covered*

**Headline:** At least two, ==in different places==

**Say:** Every risk should have at least two protections, in different places. When a risk has only one, you know where to add the next.

**Show:** [map] Two rows: a risk with two padlocks, a risk with one and a dashed place that a padlock fills.

## Scene 16: Overkill?
*Source: You might think / Actually*

**Headline:** The day ==the screen is wrong==

**Say:** You might think that screening every message makes the rest overkill. But the other layers are there for the day when the screen is wrong.

**Show:** [half dark, half paper] `overkill`, struck through; three padlocks behind the green head.

## Scene 17: A new feature
*Source: Try it*

**Headline:** What's ==the worst it could send?==

**Say:** Say you want the assistant to text customers when their order's ready. What's the worst it could send, and to how many people?

**Show:** [night] The phone with a text; a crowd of busts, more and more.

## Scene 18: Look again
*Source: Common mistakes*

**Headline:** A new tool ==changes the worst case==

**Say:** Go through all four places again whenever you add a tool, because every new one changes the worst case.

**Show:** [blueprint] A new wrench; four padlocks with names, ringed by the red loop.

## Scene 19: The answer
*Source: Recap*

**Headline:** In, allowed, ==out, happened==

**Say:** So is one safeguard enough for an agent? No, because each one can fail. Check what comes in, what the agent may do, what goes out and what happened.

**Show:** [paper] The red padlock in the middle, then one at each of the four strips.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==limit what it can do==

**Say:** Next, you'll limit what each agent can do.

**Show:** [night] End card, with the red padlock.
