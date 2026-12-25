---
lesson: structured-outputs
number: "7.1"
title: "Structured outputs"
style: paper
topic: "Structured outputs"
question: "How do you get answers code can read?"
motif: "red cookie cutter"
next: { number: "7.2", title: "Output validation" }
url: https://learn-with-will.github.io/ai-agents/lesson/structured-outputs
---

# Script: Structured outputs

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the customer is Sam, the model a blue machine head, your code a laptop, the café's own program the till. The red
cookie cutter is the motif: it is the schema, and it gives every answer the same shape. A cookie is an answer.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** How do you get answers ==code can read?==

**Say:** How do you get answers code can read? That's what structured outputs are for.

**Show:** [paper] The question. On the right the red cookie cutter.

## Scene 2: Sam's email
*Source: Why you need it*

**Headline:** An order ==arrives by email==

**Say:** Say the café takes orders by email as well. Sam writes in for two flat whites and a croissant, to pick up at half past eight.

**Show:** [café street set] The café and Sam; an envelope; the bubble with the order.

## Scene 3: The till can't read it
*Source: Why you need it*

**Headline:** The till ==can't read that==

**Say:** You understand that straight away, but the till can't. It needs a name, a list of items and a time, always in the same shape.

**Show:** [wood] The envelope, a cross, the till; a card with three rows: name, items, time; strip `always the same shape`.

## Scene 4: Ask for JSON
*Source: Why you need it*

**Headline:** Asking nicely works, ==mostly==

**Say:** You could just write "answer in JSON" in your prompt, and most of the time that works.

**Show:** [paper] The model with the bubble `Answer in JSON.`; three neat cards land, each with a tick.

## Scene 5: Then one day
*Source: Why you need it*

**Headline:** Then one day ==it doesn't==

**Say:** Then one day a reply opens with "Sure! Here's the order", or a field is missing, and your code fails in the middle of the lunch rush.

**Show:** [dark] The bubble `Sure! Here's the order:`; a card with a dashed gap; the till with a cross.

## Scene 6: Structured outputs
*Source: Why you need it (definition)*

**Headline:** Send the shape ==with the request==

**Say:** With structured outputs, you send a schema along with the request, which describes the shape you want. The model's answer then has to follow it.

**Show:** [night] The red cookie cutter, large; an arrow to a cookie of the same shape.

## Scene 7: Describe the shape once
*Source: Describe the shape once*

**Headline:** Describe the shape ==once==

**Say:** So first you describe that shape. In Python you can do it once, as a class, with a library called Pydantic.

**Show:** [blueprint] The laptop; a card `Order` with empty rows; slip `Pydantic`.

## Scene 8: What an order looks like
*Source: Describe the shape once*

**Headline:** What's in ==an order?==

**Say:** For the café, an order has a customer name, a pickup time and some lines, and each line is an item and how many of it.

**Show:** [paper] The card `Order` fills: customer name, pickup time, lines; a smaller card `line` with item and quantity.

## Scene 9: No name given
*Source: Describe the shape once*

**Headline:** No name? ==Say so==

**Say:** If the message doesn't give a name, the model has to write null, which means there's nothing there. That beats a field that's sometimes missing.

**Show:** [map] Two cards: one with `customer name: null` and a tick, one with a dashed gap and a cross.

## Scene 10: Send it
*Source: Sending the schema*

**Headline:** The message ==and the schema==

**Say:** Now the message and the schema go to the model together, and Sam's order comes back in the shape you asked for.

**Show:** [paper] Envelope and cookie cutter go along a thread to the model; a card with Sam's order comes back.

## Scene 11: Check it on your side
*Source: Sending the schema*

**Headline:** Check it ==on your side==

**Say:** Then Pydantic checks the answer once more on your side, and turns it into an object that your code can use.

**Show:** [wood] Sam's card, a magnifier over it, a tick; an arrow to the laptop.

## Scene 12: Do you need the check?
*Source: What a schema can't promise (You might think)*

**Headline:** Fewer checks, ==not none==

**Say:** You might think you can skip that check, since the answer has to follow the schema. You do need fewer checks now, but a schema can't promise everything.

**Show:** [half dark, half paper] Left `no checks needed`, struck; right a short checklist, `brackets` and `field names` ticked, `makes sense?` open.

## Scene 13: Not every rule
*Source: What a schema can't promise*

**Headline:** Not every rule ==is enforced==

**Say:** For one thing, not every provider enforces every rule. You can set a limit on a number, and with some of them the model may still ignore it.

**Show:** [blueprint] A rule card `quantity: 1 or more`; a raised barrier in front of the model; strip `may be ignored`.

## Scene 14: No answer at all
*Source: What a schema can't promise; Common mistakes*

**Headline:** A reply can ==end early==

**Say:** A reply can also be cut off or refused, and then the JSON is incomplete, or missing. So decide what your code does when that happens.

**Show:** [paper] A cookie broken in half; a dashed empty place; strips `cut off` and `refused`.

## Scene 15: Right shape, wrong value
*Source: What a schema can't promise*

**Headline:** Right shape, ==wrong value==

**Say:** And the right shape can hold the wrong value. A quantity of four hundred is perfectly valid, whether or not anybody wants that many.

**Show:** [night] The figure 400; a cookie in the right shape; strip `valid`.

## Scene 16: Do you have oat milk?
*Source: Try it*

**Headline:** A question ==became an order==

**Say:** We also tried a message that only asked, do you have oat milk? The schema only allows orders, so the model wrote one, for one oat milk.

**Show:** [paper] The bubble `Do you have oat milk?`; the cutter; the card `oat milk, 1` with a cross.

## Scene 17: Leave a way out
*Source: Try it*

**Headline:** Give it a way ==to say no==

**Say:** So if your messages aren't always orders, sort them first, or give the schema a way to say "this isn't an order."

**Show:** [map] The signpost `order` / `other`; a card with `this isn't an order`, marked.

## Scene 18: The answer
*Source: Recap*

**Headline:** Send a schema, ==check the answer==

**Say:** So how do you get answers code can read? Send a schema with the request, and check what comes back.

**Show:** [paper] The red cookie cutter with its cookie; an arrow to a ticked card.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==output validation==

**Say:** You've got the right shape now, but the values can still be wrong. Next, lesson 7.2 checks those.

**Show:** [night] End card, with the red cookie cutter.
