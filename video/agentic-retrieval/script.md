---
lesson: agentic-retrieval
number: "10.5"
title: "Agentic retrieval"
style: paper
topic: "Agentic retrieval"
question: "Who decides when to search the documents?"
motif: "red magnifier"
next: { number: "10.6", title: "Wrong answers from retrieval" }
url: https://learn-with-will.github.io/ai-agents/lesson/agentic-retrieval
---

# Script: Agentic retrieval

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red magnifier is the motif: the search tool, in the model's hands. A yellow-topped card is a passage. The laptop is your code; the robot head is the model.

---

## Scene 1: The question
*Source: goal*

**Headline:** Who decides ==when to search the documents?==

**Say:** Who decides when to search the documents? With agentic retrieval, the model does.

**Show:** [paper] The question. On the right the red magnifier.

## Scene 2: Two lattes
*Source: Why you need it*

**Headline:** Two lattes ==need no documents==

**Say:** So far, our program searched before every single question. But an order like two lattes, please doesn't need any documents.

**Show:** [café street set] The customer's bubble; the laptop pulls three cards anyway.

## Scene 3: Distracting passages
*Source: Why you need it*

**Headline:** Random passages ==only distract==

**Say:** All you get is three random passages in the prompt, and they only distract the model.

**Show:** [night] The model with three cards crowding round it, question marks.

## Scene 4: A long question
*Source: Why you need it*

**Headline:** People don't talk ==in search queries==

**Say:** The customer's own words can make a poor search, too. Can my lad have the croissant, he's allergic to nuts? That's a long sentence about one fact.

**Show:** [wood] The long bubble; one short fact marked: `croissant nuts`.

## Scene 5: The turn
*Source: Why you need it*

**Headline:** Give the search ==to the agent==

**Say:** An agent already chooses its own steps, so make search one of its tools. Then it can decide when to look, and write a short query of its own.

**Show:** [dark] The model gets the red magnifier; the box types `croissant nuts`.

## Scene 6: Search again
*Source: Why you need it*

**Headline:** It can ==try again==

**Say:** And if the first result doesn't help, it can search again with other words.

**Show:** [blueprint] Two search boxes, a cross and a tick; the red loop.

## Scene 7: What the tool returns
*Source: The search tool*

**Headline:** Three passages, ==with their source==

**Say:** The tool returns the three closest passages. Each one comes with its file and heading, so the model can say where an answer comes from.

**Show:** [paper] Three cards with source tags.

## Scene 8: A fair warning
*Source: The search tool*

**Headline:** Say that ==they may not fit==

**Say:** Its description also warns that the passages may not answer the question, because a search returns the closest three even when none of them fits.

**Show:** [wood] The tool label with its lines, the last one marked.

## Scene 9: Replace the old rule
*Source: New rules*

**Headline:** Take out ==the old rule==

**Say:** Then you change the instructions. The old rule said the assistant can't see allergens, and that isn't true any more, so take it out.

**Show:** [night] The instructions sheet: the old rule struck.

## Scene 10: Two rules
*Source: New rules*

**Headline:** Two rules that clash ==leave it to chance==

**Say:** If you leave it in beside the new one, the two contradict each other, and the choice is left to the model.

**Show:** [map] A signpost with `can't` and `can`; the model below it.

## Scene 11: The new rules
*Source: New rules*

**Headline:** Only the passages, ==or I don't know==

**Say:** The new rules say to answer only from the passages and name the document. If they don't answer the question, say so and send the customer to the staff.

**Show:** [paper] A checklist with three ticks.

## Scene 12: Two searches
*Source: Try it*

**Headline:** One message, ==two short searches==

**Say:** When we tried it, someone asked for a flat white without dairy, and whether the croissant was okay with a nut allergy. The model wrote two short queries.

**Show:** [blueprint] The bubble; two search boxes: `flat white dairy`, `croissant nuts`.

## Scene 13: The dog
*Source: Try it*

**Headline:** Can I bring ==my dog inside?==

**Say:** Next we asked about bringing a dog inside. The search came back with the section on Wi-Fi and seating.

**Show:** [café street set] The bubble; the card `Wi-Fi and seating`.

## Scene 14: It noticed
*Source: Try it*

**Headline:** It saw ==that this wasn't an answer==

**Say:** The model saw that this didn't answer the question. It said the documents don't mention dogs, and suggested asking the staff.

**Show:** [night] The card with a question mark; the model's bubble.

## Scene 15: One bad idea
*Source: Try it*

**Headline:** But it added ==an idea of its own==

**Say:** But the nut allergy answer had a problem. At the end, the model suggested a vegan wrap or a fruit cup, and no document says those are free of nuts.

**Show:** [dark] The answer slip; the last line marked; strip `no document says so`.

## Scene 16: Keep the staff
*Source: Try it*

**Headline:** Allergies ==still go to the staff==

**Say:** That's why allergy questions still go to the staff, with or without retrieval.

**Show:** [wood] The staff member; the bubble `Please check with us`.

## Scene 17: When code should search
*Source: When to search in code instead*

**Headline:** Sometimes ==your code should search==

**Say:** Sometimes your code should do the searching. If nearly every question needs the documents, as on a help page for a manual, just search every time.

**Show:** [paper] Two columns: your code, the model; what suits each.

## Scene 18: A limit
*Source: When to search in code instead*

**Headline:** Give it ==a limit==

**Say:** And give the agent a limit, such as two searches for one question, or it may keep trying new words.

**Show:** [blueprint] The red loop and the stop sign; figure 2.

## Scene 19: The answer
*Source: Recap*

**Headline:** The model decides, ==by your rules==

**Say:** So who decides when to search the documents? The model does, as long as you give it a search tool and clear rules for using it.

**Show:** [paper] The model with the red magnifier; the rules sheet beside it.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==three wrong answers==

**Say:** In the next lesson, we'll take apart three wrong answers.

**Show:** [night] End card, with the red magnifier.
