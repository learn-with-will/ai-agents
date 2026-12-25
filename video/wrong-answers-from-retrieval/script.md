---
lesson: wrong-answers-from-retrieval
number: "10.6"
title: "Wrong answers from retrieval"
style: paper
topic: "Retrieval"
question: "Why would retrieval give a dangerously wrong answer?"
motif: "old allergen sheet"
next: { number: "11.1", title: "The Model Context Protocol" }
url: https://learn-with-will.github.io/ai-agents/lesson/wrong-answers-from-retrieval
---

# Script: Wrong answers from retrieval

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the old allergen sheet is the motif: a red sheet dated September that says no nuts. A yellow-topped card is a passage. The staff member is the last check.

---

## Scene 1: The question
*Source: goal*

**Headline:** Why would retrieval ==give a dangerously wrong answer?==

**Say:** Why would retrieval give a dangerously wrong answer? To find out, start with the passages that the model was given.

**Show:** [paper] The question. On the right the old allergen sheet.

## Scene 2: Is it nut-free?
*Source: What you see*

**Headline:** Is the croissant ==nut-free?==

**Say:** A customer asks if the croissant is nut-free. The assistant says yes, because the allergen sheet says no nuts are used in the kitchen.

**Show:** [café street set] The customer's bubble; the model's bubble.

## Scene 3: It could make someone ill
*Source: What you see*

**Headline:** But the new bakery ==uses almonds==

**Say:** But that's the wrong answer. Since December, the croissants come from a bakery that also uses almonds, so an answer like this can make someone ill.

**Show:** [night] The croissant with a red strip `almonds`; a cross over `nut-free`.

## Scene 4: Look at the passages
*Source: What you see*

**Headline:** Before the prompt, ==check the passages==

**Say:** Before you touch the prompt, look at the passages the search returned. They're all in the conversation, so print them or log them.

**Show:** [wood] The notebook, the magnifier, the passage cards.

## Scene 5: Which one failed
*Source: What you see; Recap*

**Headline:** Was it the search, ==or the model?==

**Say:** They tell you which part to fix. Either the search returned the wrong passage, or the model misread the right one.

**Show:** [blueprint] Two paths: the search, the model; a question mark between.

## Scene 6: Three causes
*Source: Why it happens*

**Headline:** We found ==three causes==

**Say:** We reproduced three causes with the café's own documents.

**Show:** [paper] Three cards numbered one to three.

## Scene 7: An old document
*Source: Why it happens*

**Headline:** Cause one: ==an old document==

**Say:** The first is an old document. Someone copied last quarter's allergen sheet into the folder, just in case, so now there are two croissant sections.

**Show:** [wood] The drawer; the current sheet and the old sheet side by side.

## Scene 8: The old one wins
*Source: Why it happens*

**Headline:** The old sheet ==ranks first==

**Say:** And the old one ranks first, because the search compares meanings and knows nothing about dates. The model then answered correctly from the wrong passage.

**Show:** [night] Ranking: September 0.855, current 0.801.

## Scene 9: Keep one version
*Source: How to fix it*

**Headline:** Keep ==one current version==

**Say:** So keep one current version. Move old documents out of the folder, rebuild the index after every change, and date the documents that change.

**Show:** [paper] The old sheet moves into an archive box; the current one gets a date.

## Scene 10: A bad split
*Source: Why it happens*

**Headline:** Cause two: ==a cut before the warning==

**Say:** The second cause is a bad split. We cut the sheet every two hundred characters, and that separated the croissant from its nut warning.

**Show:** [dark] The entry on a strip; the scissors; two halves.

## Scene 11: Two broken halves
*Source: Why it happens*

**Headline:** One half has the name, ==one the warning==

**Say:** The first piece names the croissant and ranks first, but its warning is gone. The second has the warning, and doesn't say what it's about.

**Show:** [map] Two cards: `Croissant … so t` and `hey may contain traces of nuts`.

## Scene 12: One chunk per section
*Source: How to fix it*

**Headline:** One chunk ==for each section==

**Say:** With one chunk for each section, the item and its warning stay together. Overlap helps when you have to cut by size, but it guarantees nothing.

**Show:** [blueprint] One whole card with the warning marked; tick.

## Scene 13: Nothing to find
*Source: Why it happens*

**Headline:** Cause three: ==no answer in there==

**Say:** The third cause is a question the documents don't answer. Ask about gluten-free bread and you still get three passages, though none of them mentions bread.

**Show:** [wood] The bubble; three cards; crosses.

## Scene 14: Looks like an answer
*Source: Why it happens*

**Headline:** A helpful model ==fills the gap==

**Say:** A model that wants to help can still turn those into an answer that sounds right.

**Show:** [night] The model and a smooth bubble; a question mark.

## Scene 15: No cut-off
*Source: How to fix it*

**Headline:** The scores ==don't give it away==

**Say:** You might think a minimum score would filter that out. But a question the documents do answer scored almost the same as the one about bread.

**Show:** [half dark / half paper] Two scores: `Do you deliver?` 0.619, `gluten-free bread` 0.614.

## Scene 16: Say you don't know
*Source: How to fix it*

**Headline:** Make I don't know ==a normal answer==

**Say:** So make "I don't know" a normal answer. Tell the model to use only the passages, and otherwise to send the customer to the staff.

**Show:** [paper] The model's bubble; an arrow to the staff member.

## Scene 17: Test the search
*Source: How to fix it*

**Headline:** Test the search ==on its own==

**Say:** Test the search on its own, too. Keep a list of questions with the passage each one should find, and run it after every change.

**Show:** [blueprint] A checklist: question, right passage, tick.

## Scene 18: A person for allergens
*Source: How to fix it*

**Headline:** Recipes change ==faster than documents==

**Say:** And for allergens, keep a person involved, because recipes change faster than documents.

**Show:** [wood] The staff member and the croissant.

## Scene 19: The answer
*Source: Recap*

**Headline:** Read the passages ==before the prompt==

**Say:** So why would retrieval give a dangerously wrong answer? It may have found an old document, half a warning, or nothing useful. Check the passages first.

**Show:** [paper] The old allergen sheet, half a card, an empty place.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==one shared standard==

**Say:** In chapter eleven, we'll connect agents to tools through a shared standard.

**Show:** [night] End card, with the old allergen sheet.
