---
lesson: tool-descriptions
number: "6.1"
title: "Tool descriptions"
style: paper
topic: "Tool descriptions"
question: "What does a model know about your tools?"
motif: "red tool label"
next: { number: "6.2", title: "Tool results" }
url: https://learn-with-will.github.io/ai-agents/lesson/tool-descriptions
---

# Script: Tool descriptions

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, the tools are wrenches and cards. The red tool label is the motif: all the model
gets to read about a tool. It starts blank and fills up as the lesson goes on.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** What does a model know ==about your tools?==

**Say:** What does a model know about your tools? A lot of that comes down to the tool descriptions you write.

**Show:** [paper] The question. On the right the red tool label, blank, tied to a wrench.

## Scene 2: Fifty croissants
*Source: Why you need it*

**Headline:** Fifty croissants, ==please==

**Say:** Back in lesson 5.1, a customer asked the café for fifty croissants. So the model looked up croissants, with an s on the end.

**Show:** [café street set] The café and the customer; the bubble `Fifty croissants.`; then a search box with `croissants`.

## Scene 3: Not on the menu
*Source: Why you need it*

**Headline:** The menu says ==croissant==

**Say:** But the menu only knows the word croissant, so nothing matched, and the customer was told that the café doesn't sell them.

**Show:** [paper] The menu card with `croissant`; the word `croissants` with a cross; the model's bubble `We don't sell croissants.`

## Scene 4: The code was fine
*Source: Why you need it*

**Headline:** The model never sees ==your code==

**Say:** The code did what it was written to do. The trouble is that a model never sees your code.

**Show:** [wood] The laptop with code; a dashed line from the model to it, crossed out.

## Scene 5: What it sees
*Source: Why you need it*

**Headline:** A name, a description, ==the inputs==

**Say:** All it gets is a name, a description and the inputs. If those leave something open, it has to guess.

**Show:** [night] The red tool label, large; its three lines fill in on their words; the model with a question mark.

## Scene 6: A new colleague
*Source: Describe it for a new colleague*

**Headline:** Write it for ==a new colleague==

**Say:** So how much should you write? OpenAI, Google and Anthropic give nearly the same advice, which is to describe the tool as you would to someone new on the team.

**Show:** [paper] Three slips with the names; a thread from them to the new member of staff, strip `new colleague`.

## Scene 7: What it does
*Source: Describe it for a new colleague*

**Headline:** What does it do, ==and return?==

**Say:** Someone on their first day would ask what the tool does, and what they get back from it.

**Show:** [map] The new colleague; bubbles `What does it do?` and `What do I get back?`.

## Scene 8: When, and with what
*Source: Describe it for a new colleague*

**Headline:** When to use it, ==and when not==

**Say:** They'd want to know when to use it and when to leave it alone, and what to type in, with an example.

**Show:** [paper] Three cards: `use it` with a tick, `leave it` with a cross, `type this` with an example.

## Scene 9: What it can't do
*Source: Describe it for a new colleague; The new definitions*

**Headline:** Say what it ==can't do==

**Say:** And you'd warn them about what it can't do. The café's menu search knows nothing about allergens, so its description says that.

**Show:** [dark] The menu card; the red tool label with the line `no allergens` arriving.

## Scene 10: Searching for nuts
*Source: The new definitions*

**Headline:** Left out, ==it may read too much==

**Say:** Leave that out, and the model may well search the menu for nuts, and then read something into whatever comes back.

**Show:** [paper] The model; a search box with `nuts`; a card `nothing found` and the bubble `So it's nut-free?`.

## Scene 11: Two tools, always together
*Source: Fewer tools*

**Headline:** Two tools, ==always together==

**Say:** While you're at it, look at how many tools you have. Our assistant nearly always read the menu and then checked the stock.

**Show:** [wood] Two cards, `menu` and `stock`, joined by a thread; strip `always together`.

## Scene 12: Make them one
*Source: Fewer tools*

**Headline:** So make them ==one tool==

**Say:** So those two became one tool. You give it part of a name, and you get back the matching items with their prices and stock.

**Show:** [blueprint] A search box; an arrow to a result card with item, price and stock, arriving on their words.

## Scene 13: A short list
*Source: Fewer tools*

**Headline:** A short list is ==easier to pick from==

**Say:** A short list also helps because every definition goes out with every request, and a long list makes it harder for the model to pick the right tool.

**Show:** [paper] An envelope with a few wrenches; then a crowd of grey wrenches with one red one in it.

## Scene 14: Show an example
*Source: The new definitions*

**Headline:** Show it ==an example==

**Say:** Then there's the input. Ours is called query, and its description gives an example, which is only the first few letters of croissant.

**Show:** [map] A card `query`; the example line `'crois'` arrives, marked.

## Scene 15: Try it again
*Source: Try it*

**Headline:** Same order, ==new description==

**Say:** Now send the same order for fifty croissants. This time the model searches for those few letters, finds the croissant, and can tell the customer that twelve are left.

**Show:** [paper] The search box with `crois`; an arrow to a croissant tray with 12; strip `12 left`; the model's bubble `Would you like all 12?`.

## Scene 16: One line isn't enough
*Source: Describe it for a new colleague; Common mistakes*

**Headline:** One line ==leaves questions open==

**Say:** You might think one short line will do. But saying how many are left today only tells it what the tool does, and nothing about when to use it.

**Show:** [half dark, half paper] Left the one-line label, struck; right the red label, with `when?`, `type what?` and `its limits?` still open.

## Scene 17: Watch the model
*Source: Try it; Recap*

**Headline:** Watch what the model ==does with it==

**Say:** A script can point out the descriptions that are too short. To find out whether yours is any good, you have to watch what a real model does with it.

**Show:** [night] A script sheet with `too short`; then a magnifier over the model using the tool.

## Scene 18: The answer
*Source: Recap*

**Headline:** Only what ==the label says==

**Say:** So what does a model know about your tools? It knows the name, the description and the inputs, so write them for someone who's new.

**Show:** [paper] The red tool label, filled in and tied to its wrench, between the model and the new colleague.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==tool results==

**Say:** Now the model knows how to ask. Next, lesson 6.2 looks at what a tool sends back.

**Show:** [night] End card, with the red tool label.
