---
lesson: tool-schemas
number: "4.2"
title: "Tool schemas"
style: paper
topic: "Tool schemas"
question: "How does a tool get the right inputs?"
motif: "red order form"
next: { number: "4.3", title: "Tool choice" }
url: https://learn-with-will.github.io/ai-agents/lesson/tool-schemas
---

# Script: Tool schemas

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red order form is the motif: a form with a box for
the item and a box for the quantity. It is the schema, drawn as something you fill in.

---

## Scene 1: The question
*Source: goal; Recap*

**Headline:** How does a tool get ==the right inputs?==

**Say:** How does a tool get the right inputs? You describe them in tool schemas, and then your code checks what arrives.

**Show:** [paper] The question. On the right the red order form, empty.

## Scene 2: Two more tools
*Source: Why you need it*

**Headline:** The café needs ==two more tools==

**Say:** The café's assistant can already read the menu. Now it needs two more tools, one to check the stock and one to place an order.

**Show:** [café street set] The café; three tool cards on the right, `menu` first, then `stock` and `order` on their words.

## Scene 3: They need inputs
*Source: Why you need it*

**Headline:** These two ==take inputs==

**Say:** Those two need inputs. Checking the stock takes an item, and an order takes an item and a quantity.

**Show:** [wood] Card `stock` with one slip `item`; card `order` with slips `item` and `quantity`.

## Scene 4: Two, or "two"?
*Source: Why you need it*

**Headline:** 2, ==or "two"?==

**Say:** Your code expects a whole number for that quantity. Unless you say so precisely, a call may arrive with the word two, or with no quantity at all.

**Show:** [paper] The laptop; three tickets: `2` with a green tick, `"two"` and an empty one with red crosses.

## Scene 5: A form to fill in
*Source: JSON Schema*

**Headline:** Give the model ==a form==

**Say:** So you give the model something like a form to fill in. It's written in JSON Schema, a standard format for describing what data must look like.

**Show:** [night] The red order form large; slip `JSON Schema`; the model beside it.

## Scene 6: What the form says
*Source: JSON Schema (table; place_order)*

**Headline:** Types, ==and what's required==

**Say:** For an order, it says the item is text and the quantity is a whole number, and that both are required.

**Show:** [blueprint] The red order form; notes `text`, `whole number` arrive beside the boxes, then strip `both required`.

## Scene 7: Say what it means
*Source: JSON Schema (description)*

**Headline:** Describe ==each field==

**Say:** Each input has a short description too. The model reads it when it fills in the call, so giving latte as an example helps it pick a good value.

**Show:** [paper] The item box enlarged with `A menu item, for example latte`; the model reads; `latte` is written in the box.

## Scene 8: Only a hint
*Source: Strict mode*

**Headline:** A schema is ==a strong hint==

**Say:** That's a strong hint, but the model can still get it wrong.

**Show:** [dark] The red order form with a slip `two?` sticking out of it; strip `a strong hint`.

## Scene 9: Strict mode
*Source: Strict mode*

**Headline:** Strict mode ==holds it to the form==

**Say:** So some providers have a strict mode, which holds the model to your schema while it writes the call. They don't all offer it, though.

**Show:** [wood] The red order form gets a lock and the strip `strict mode`; three heads, two with a lock and one without.

## Scene 10: The right shape
*Source: Strict mode (You might think)*

**Headline:** The right shape, ==maybe wrong values==

**Say:** You might think that settles it, and the inputs are now correct. But all you know is that they have the right shape.

**Show:** [half dark, half paper] Left slip `correct inputs`, struck through; right a green tick on the outline of the form, slip `the right shape`.

## Scene 11: Four hundred lattes
*Source: Strict mode (You might think)*

**Headline:** 400 ==lattes==

**Say:** An order for four hundred lattes fits the form. But nothing on the menu is called lattes, and the café doesn't have four hundred of anything.

**Show:** [paper] The red order form filled in: `lattes`, `400`; green strip `fits the form`; then red crosses beside each box.

## Scene 12: Your code checks
*Source: The café's tools; Common mistakes*

**Headline:** Your code ==checks the values==

**Say:** So your own code still has to check that the item exists, and that there's enough of it left.

**Show:** [blueprint] Laptop; a magnifier; two checks arrive: `on the menu?`, `enough left?`.

## Scene 13: The dispatcher
*Source: The café's tools (Dispatcher)*

**Headline:** One function ==sorts the calls==

**Say:** In the café, every call lands in one function, called a dispatcher. It looks at the tool's name and picks the right code to run.

**Show:** [map] Blue call card into a box `dispatcher`; three threads to menu, stock and order; one lights up.

## Scene 14: Twenty croissants
*Source: The café's tools; Try it*

**Headline:** Twenty ordered, ==twelve left==

**Say:** Say the model orders twenty croissants when there are twelve. The function writes back that only twelve are left.

**Show:** [wood] Figure 20 beside a croissant; a tray of 12; green card `Only 12 left`.

## Scene 15: An answer it can use
*Source: The café's tools; Common mistakes*

**Headline:** A refusal is ==an answer too==

**Say:** It could have raised an error there. As plain text, though, it's an answer the model can use, so the customer finds out what's possible.

**Show:** [paper] Left a crashed laptop with a cross; right the card to the model, and the model's bubble `We have 12 left. Would that do?`.

## Scene 16: Test it alone
*Source: Try it*

**Headline:** Try it ==without a model==

**Say:** You can also test all of this without a model. Ask your function about a mocha, and it should tell you that's not on the menu.

**Show:** [dark] A terminal: `mocha` typed, then `'mocha' is not on the menu.`; the model faded out.

## Scene 17: The answer
*Source: Recap*

**Headline:** Describe it, ==then check it==

**Say:** So how does a tool get the right inputs? The schema tells the model what to send, strict mode can hold it to that, and your code checks the values.

**Show:** [paper] The red order form in the middle, filled in; three strips on their words, the model left, the laptop right.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==tool choice==

**Say:** Next, lesson 4.3 looks at how much say you have over whether the model calls a tool.

**Show:** [night] End card, with the red order form.
