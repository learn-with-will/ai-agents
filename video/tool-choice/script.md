---
lesson: tool-choice
number: "4.3"
title: "Tool choice"
style: paper
topic: "Tool choice"
question: "Can you make a model use a tool?"
motif: "red dial"
next: { number: "4.4", title: "Built-in tools" }
url: https://learn-with-will.github.io/ai-agents/lesson/tool-choice
---

# Script: Tool choice

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop, a tool is a wrench. The red dial is the motif: the
setting, with three positions: may, must, must not. Model names and dates stay in the lesson, because they go out of
date and a video can't be corrected.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** Can you make a model ==use a tool?==

**Say:** Can you make a model use a tool? There's a setting for it called tool choice, and it has its limits.

**Show:** [paper] The question. On the right the red dial.

## Scene 2: Hello, and two teas
*Source: Why you need it*

**Headline:** It decides ==for itself==

**Say:** Say hello to the café's assistant, and it just answers. Ask it for two teas, though, and it goes and checks the stock.

**Show:** [café street set] The café; bubble `Hello!` with the reply `Hi!`; bubble `Two teas, please.` with a wrench.

## Scene 3: Usually what you want
*Source: Why you need it*

**Headline:** Usually ==that's what you want==

**Say:** It had the same three tools both times. The model decides whether to use them, and that's usually what you want.

**Show:** [paper] The model with three wrenches laid out; slip `the model decides`, then a green tick.

## Scene 4: When it isn't
*Source: Why you need it*

**Headline:** Some steps ==need more say==

**Say:** But sometimes it isn't. One step in your program may make no sense without a tool call, while another has to be answered in words only.

**Show:** [wood] Two step cards: `look it up` with a wrench and the strip `needs a tool`, then `sum it up` with a speech bubble and the strip `words only`.

## Scene 5: Tool choice
*Source: Why you need it (Tool choice)*

**Headline:** May, must, ==or must not==

**Say:** That's what tool choice is for. It's part of the request, and it says whether the model may, must or must not call tools.

**Show:** [night] The red dial large; the labels `may`, `must`, `must not` light up in turn as the pointer moves.

## Scene 6: Auto
*Source: The options*

**Headline:** Leave it, ==and you get auto==

**Say:** If you leave it alone you get auto, which means the model decides.

**Show:** [blueprint] The red dial at `may`; slip `auto`; note `the default`.

## Scene 7: None
*Source: The options*

**Headline:** None ==keeps the tools out of it==

**Say:** With none, the tools stay in the request but the model doesn't call them. That helps when you want a closing summary in words.

**Show:** [paper] Wrenches on a tray behind a barrier; slip `none`; the model with a bubble `Two teas, ready for you to pick up.`.

## Scene 8: Must
*Source: The options*

**Headline:** The third ==forces a call==

**Say:** The third setting forces at least one call. Providers use different words for it, and you can also name the one tool that has to be called.

**Show:** [wood] The red dial at `must`; slips `any` and `required`; then a card `check stock` ringed.

## Scene 9: Some models refuse
*Source: Forcing a tool*

**Headline:** Some models ==refuse it==

**Say:** But forcing doesn't work everywhere. Some models reject the request outright, so test it again before you move to a newer one.

**Show:** [dark] An envelope with a small red dial goes to the model and comes back; red strip `rejected`.

## Scene 10: Open on Sunday?
*Source: Forcing a tool*

**Headline:** It calls something, ==even if nothing fits==

**Say:** A forced model also has to call something, even when nothing fits. Ask if you're open on Sunday, and you get a stock check nobody needed.

**Show:** [paper] Bubble `Are you open on Sunday?`; the model reaches for a card `check stock`; red strip `nobody needed it`.

## Scene 11: Never done
*Source: Forcing a tool; Common mistakes*

**Headline:** In a loop, ==it never finishes==

**Say:** In a loop it's worse. The model can't answer in words, so it asks for one tool after another and never finishes.

**Show:** [map] Model and laptop with arrows circling; wrenches keep arriving; strip `never finishes`.

## Scene 12: Once, then auto
*Source: Forcing a tool*

**Headline:** Force it once, ==then back to auto==

**Say:** So if you do force a tool, do it for one request at most, and then go back to auto.

**Show:** [blueprint] Three request cards in a row: the first with the red dial at `must`, the others at `may`.

## Scene 13: To be sure
*Source: Forcing a tool (You might think)*

**Headline:** Forcing ==isn't a safety rule==

**Say:** You might think you should force the stock check, to be sure it happens. It's better to put that check in your own code.

**Show:** [half dark, half paper] Left the red dial with `check stock`, crossed out; right the laptop with a green tick.

## Scene 14: The tool says no
*Source: Forcing a tool (You might think); Common mistakes*

**Headline:** The order tool ==can say no==

**Say:** The café's order tool refuses an order when there isn't enough left, whatever the model did before that. And it works with every model.

**Show:** [wood] A ticket `order` meets a barrier; an empty plate behind it; three heads, each with a tick.

## Scene 15: Just ask
*Source: Steering without forcing*

**Headline:** Often ==you can just ask==

**Say:** You can steer a model without forcing it, too. To get a tool used before the answer, say so in the instructions.

**Show:** [paper] A clipboard with the line `Check stock before you promise an item.`; a thread to the model; strip `just say so`.

## Scene 16: Shape and JSON
*Source: Steering without forcing*

**Headline:** Wanted the shape? ==There are settings==

**Say:** For inputs that fit the schema, there's strict mode. And if you only want your answer as JSON, structured outputs do that directly.

**Show:** [night] Two rows: `inputs that fit` → lock `strict mode`; `an answer as JSON` → sheet `structured outputs`.

## Scene 17: The answer
*Source: Recap*

**Headline:** Sometimes, but ==rarely the best way==

**Say:** So can you make a model use a tool? Some models let you. But clear instructions and checks in your own code do the job in most cases.

**Show:** [paper] The red dial in the middle; left the clipboard, right the laptop; strips on their words.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==built-in tools==

**Say:** Next, lesson 4.4 looks at tools the provider runs for you.

**Show:** [night] End card, with the red dial.
