---
lesson: examples-in-prompts
number: "3.2"
title: "Examples in prompts"
style: paper
topic: "Examples in prompts"
question: "Why show an agent examples?"
motif: "red example card"
next: { number: "4.1", title: "Tool use" }
url: https://learn-with-will.github.io/ai-agents/lesson/examples-in-prompts
---

# Script: Examples in prompts

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, the briefing from 3.1 is a clipboard. The red example card is the motif: a small
card with a customer's message, the steps and the reply.

---

## Scene 1: The question
*Source: Why you need it; goal*

**Headline:** Why show an agent ==examples?==

**Say:** Why show an agent examples? Because examples in prompts settle what your rules leave open.

**Show:** [paper] The question. On the right the red example card.

## Scene 2: Something sweet
*Source: Why you need it*

**Headline:** Is that ==an unclear request?==

**Say:** Say a customer asks for something sweet with their coffee. Your rule tells the agent to ask one short question when a request is unclear.

**Show:** [café street set] The café; a customer with the bubble; the rule as a slip.

## Scene 3: How short is short?
*Source: Why you need it*

**Headline:** Rules ==leave gaps==

**Say:** But does this count as unclear, and how short is short? Rules leave gaps like that.

**Show:** [paper] The rule on a long strip of paper; red strips `is this unclear?` and `how short?` point at its words, then slip `rules leave gaps`.

## Scene 4: Watching a colleague
*Source: Why you need it*

**Headline:** New staff learn ==by watching==

**Say:** New staff learn this by watching a colleague serve a few customers, and you can do the same for a model.

**Show:** [wood] A colleague and customers on the left; an eye; the new person; then the model beside them.

## Scene 5: Few-shot
*Source: Why you need it (Few-shot prompt)*

**Headline:** A ==few-shot== prompt

**Say:** You put a few examples of the task in the prompt, along with the answers you want. That's called a few-shot prompt.

**Show:** [night] A clipboard; three red example cards arrive beside it one by one; strip `few-shot prompt`.

## Scene 6: What's on a card
*Source: Good examples*

**Headline:** Message, ==steps,== reply

**Say:** Each starts with the customer's message. Then come the steps in plain words, and a reply in the length and tone you're after.

**Show:** [paper] One red example card, large; its three lines arrive on their words.

## Scene 7: Show decisions
*Source: Good examples*

**Headline:** Show it ==how to decide==

**Say:** For an agent, the most useful examples show a decision, so the café's four each take a different branch of the job.

**Show:** [blueprint] One bubble at the left; four threads fan out to four cards, one per branch.

## Scene 8: Order, or ask
*Source: Good examples (examples 1 and 2)*

**Headline:** Order it, ==or ask first==

**Say:** When someone wants three teas, the agent checks the stock and orders them. When it's something sweet with a coffee, it reads the menu and asks which one.

**Show:** [wood] Two rows: `Three teas` → stock → order; `Something sweet?` → menu → a question.

## Scene 9: Hand over, or offer
*Source: Good examples (examples 3 and 4)*

**Headline:** Hand over, ==or offer something else==

**Say:** No tool can answer a question about nuts, so that goes to the staff. And if they want a mocha, it offers a latte or a flat white.

**Show:** [map] Two rows: `Nut-free?` → staff; `A mocha?` → crossed out → latte.

## Scene 10: Only a pattern
*Source: Good examples*

**Headline:** The steps are ==only text==

**Say:** The steps on those cards are only text. When the agent needs the stock, it still has to make a real tool call.

**Show:** [dark] The red example card with `check the stock` written on it; below, the model, a thread and a wrench, note `a real call`.

## Scene 11: Mark them off
*Source: Good examples (tags)*

**Headline:** Mark where ==examples begin==

**Say:** You also need to mark where the examples start and end. Otherwise the model may take a sample for an instruction, or for part of the real chat.

**Show:** [paper] Rules, example and chat running into one another; then a red frame closes round the example.

## Scene 12: An old price
*Source: Examples that teach the wrong thing*

**Headline:** It copies ==old facts too==

**Say:** Be careful what you put in them, since the model picks up everything. When the price of tea changes, your example still shows the old one, and the model may repeat it.

**Show:** [night] The red example card with `€6.60`; the menu's price changes; the model says `€6.60`; strip `out of date`.

## Scene 13: Croissants for everyone
*Source: Examples that teach the wrong thing*

**Headline:** It copies ==habits as well==

**Say:** It copies habits too. If every example ends by offering a croissant, everybody might get offered a croissant.

**Show:** [paper] Three red example cards ending in the same line; the model; the same bubble again and again.

## Scene 14: Only easy cases
*Source: Examples that teach the wrong thing*

**Headline:** Easy cases ==teach very little==

**Say:** Four plain orders wouldn't help much either, because they teach nothing about the vague request or the allergy question.

**Show:** [wood] Four identical cards `an order`; two empty dashed places `vague` and `allergy`.

## Scene 15: More isn't better
*Source: Examples that teach the wrong thing (You might think)*

**Headline:** More examples ==aren't always better==

**Say:** You might think that more is better. But each example makes every request longer, and with too many, the model can copy them too closely.

**Show:** [paper] A pile of red example cards grows on a kitchen scale; strip `every request gets longer`.

## Scene 16: Pick a few
*Source: Examples that teach the wrong thing*

**Headline:** Three to five, ==all different==

**Say:** One guide suggests three to five, so pick the ones that each show something the others don't.

**Show:** [blueprint] Figure `3–5`; four cards with four different pictures.

## Scene 17: With and without
*Source: Try it*

**Headline:** Try it ==with and without==

**Say:** To see the difference, send the same vague request with and without them. In our run without examples, the model offered a muffin, which the café doesn't sell.

**Show:** [half dark, half paper] The request below. Left `without examples`: a bubble, a muffin, a red cross. Right `with examples`: the red example card.

## Scene 18: One run proves little
*Source: Try it*

**Headline:** One run ==proves little==

**Say:** With them, it just asked which pastry they'd like. One run proves little, though, so repeat it before you decide.

**Show:** [wood] The model with the bubble `Which pastry or snack would you like?`; strip `one run`, then three cards `again` and the strip `then decide`.

## Scene 19: The answer
*Source: Why you need it; Common mistakes; Recap*

**Headline:** Rules tell, ==examples show==

**Say:** So why show an agent examples? Your rules cover the job, and a few varied examples show it how to decide when a rule leaves room for doubt.

**Show:** [paper] Clipboard and red example card side by side, the model reading both; strips `the rules` and `how to decide`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==tool use==

**Say:** Next, chapter 4 gives the assistant its first real tool.

**Show:** [night] End card, with the red example card.
