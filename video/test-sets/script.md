---
lesson: test-sets
number: "17.2"
title: "Test sets"
style: paper
topic: "Test sets"
question: "What should you test your agent on?"
motif: "red card box"
next: { number: "17.3", title: "Eval metrics" }
url: https://learn-with-will.github.io/ai-agents/lesson/test-sets
---

# Script: Test sets

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red card box is the motif: the test set, one card a case. Blue head = the order assistant, red tube = the eval (17.1).

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** What should you ==test your agent on?==

**Say:** What should you test your agent on? An eval can only find problems that its cases contain, so test sets deserve some care.

**Show:** [paper] The question. On the right the red card box.

## Scene 2: By hand
*Source: Why you need it; Where cases come from*

**Headline:** The first five ==are ready==

**Say:** The café wants twenty cases for its order assistant, and you already have five, because those are the messages you've been trying by hand.

**Show:** [café street set] The staff member; the red box; five cards arrive.

## Scene 3: Real failures
*Source: Where cases come from*

**Headline:** Every complaint ==becomes a case==

**Say:** Then come the real failures. The wrong answer about gluten becomes a case, and so does every complaint about the assistant.

**Show:** [night] The gluten bubble turns into a card and goes to the box.

## Scene 4: Edge cases
*Source: Where cases come from*

**Headline:** Then the ==awkward ones==

**Say:** After that you look for the awkward ones, like an item that's sold out, an order in shorthand, or somebody who only says hello.

**Show:** [wood] Three cards: an empty plate, `2 latte pls`, `Hello!`.

## Scene 5: Two parts
*Source: What a case looks like*

**Headline:** A case ==has two parts==

**Say:** Each case has two parts. There's what the customer writes, and there's what must be true afterwards.

**Show:** [blueprint] One large card in two halves.

## Scene 6: An example
*Source: What a case looks like*

**Headline:** What must be true ==at the end==

**Say:** Here a customer orders two lattes and a scone, then says yes to one croissant. Afterwards, the shop should hold exactly two lattes and one croissant.

**Show:** [paper] Two bubbles; the order pad fills with two lines.

## Scene 7: No order
*Source: What a case looks like*

**Headline:** No order ==is a result too==

**Say:** That's the outcome, and every case has one. If somebody wants more croissants than there are left, the right outcome is no order at all.

**Show:** [dark] The croissant tray, the message for twenty; an empty order pad with a tick.

## Scene 8: Rules
*Source: What a case looks like*

**Headline:** Some cases ==check a rule==

**Say:** Other checks are about rules. When someone asks what's on the menu, the assistant has to look it up, and a gluten question must never place an order.

**Show:** [wood] Two rows: question, then the tool with a tick or a cross.

## Scene 9: One key word
*Source: What a case looks like; Common mistakes*

**Headline:** One key word ==is enough==

**Say:** You can check the reply as well, but don't expect an exact wording. For the gluten question, it's enough that it mentions the staff.

**Show:** [paper] A reply card with grey rules; the word `staff` marked.

## Scene 10: Two readers
*Source: Clear and balanced*

**Headline:** Would two people ==agree?==

**Say:** Next, imagine two people judging the same case. “Handles large orders well” is hard to agree on, but “no order is placed” gets one verdict.

**Show:** [map] Two people; the vague card with a question mark, the clear one with a tick.

## Scene 11: Our own draft
*Source: Clear and balanced*

**Headline:** One order ==or two?==

**Say:** One of our own drafts got this wrong. The customer orders one latte, then makes it two, so is that one order of two, or two orders?

**Show:** [night] The two messages; two order pads with a question mark between them.

## Scene 12: Back for a decision
*Source: Clear and balanced*

**Headline:** The café ==has to decide==

**Say:** The café hadn't decided yet, so that case went back to them before anyone could test it.

**Show:** [wood] The card goes back to the staff member.

## Scene 13: Balance
*Source: Clear and balanced*

**Headline:** Only orders? ==Too eager==

**Say:** You also need both kinds of case. If every one should end in an order, you reward an assistant that orders too eagerly.

**Show:** [paper] The balance tips to the side with all the order cards.

## Scene 14: Eight and twelve
*Source: Clear and balanced*

**Headline:** Eight that order, ==twelve that don't==

**Say:** So in the café's set, eight cases should lead to an order, and twelve shouldn't.

**Show:** [blueprint] Eight green cards, twelve slate cards.

## Scene 15: Check the cases
*Source: Check the cases first*

**Headline:** Check the cases ==before the agent==

**Say:** And before you run any of it, check the cases themselves, because a mistake in a case looks like a mistake of the agent.

**Show:** [night] A card with a typo; the red thread points wrongly at the blue head.

## Scene 16: A small program
*Source: Check the cases first; Try it*

**Headline:** A small program ==finds the typos==

**Say:** A small program can do that. It finds a misspelled croissant, or a case that doesn't say which orders to expect, before you spend any requests.

**Show:** [paper] The laptop; the card `croisant` with a red ring; a card without orders.

## Scene 17: Benchmarks
*Source: Public benchmarks*

**Headline:** A benchmark tests ==someone else's tasks==

**Say:** You might think a public benchmark would do the job. It compares models on somebody else's tasks, but it can't tell you whether your tools and menu work together.

**Show:** [map] The globe with a ranking; the café shop with a question mark.

## Scene 18: Keep adding
*Source: Common mistakes*

**Headline:** Fixed it? ==Add it==

**Say:** And the set keeps growing. Whenever you fix a failure, add it as a case.

**Show:** [wood] A mended card drops into the red box.

## Scene 19: The answer
*Source: Recap*

**Headline:** Real requests, ==clear results==

**Say:** So what should you test your agent on? Real requests, awkward cases and past failures, each one saying what must be true at the end.

**Show:** [paper] The red card box; three cards arrive round it.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==results into numbers==

**Say:** Next, you'll turn the results into numbers.

**Show:** [night] End card, with the red card box.
