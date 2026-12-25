---
lesson: long-term-memory
number: "9.2"
title: "Long-term memory"
style: paper
topic: "Long-term memory"
question: "Where does an agent keep its memories?"
motif: "red folder"
next: { number: "10.1", title: "Retrieval-augmented generation" }
url: https://learn-with-will.github.io/ai-agents/lesson/long-term-memory
---

# Script: Long-term memory

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red folder is the motif: the folder of notes the agent keeps itself. The red cup is a regular's usual order (from 9.1). The laptop is your code.

---

## Scene 1: The question
*Source: goal*

**Headline:** Where does an agent ==keep its memories?==

**Say:** Where does an agent keep its memories? Long-term memory can be as simple as a file and a folder.

**Show:** [paper] The question. On the right the red folder.

## Scene 2: One small fact
*Source: Why you need it; A store for regulars*

**Headline:** One small fact, ==kept by your code==

**Say:** Start with a regular at the café, who always has two oat lattes. That's one small fact, so your own code can look after it.

**Show:** [café street set] The regular, two cups; a card `usual: two oat lattes`; the laptop.

## Scene 3: Only if they agree
*Source: A store for regulars*

**Headline:** Saved ==only if they agree==

**Say:** The code saves that order only if the customer agrees. If they say no, nothing gets written down.

**Show:** [paper] Bubble `Yes` and the card goes in, tick; bubble `No` and an empty dashed place.

## Scene 4: A number, not a name
*Source: A store for regulars*

**Headline:** Filed under ==a number==

**Say:** It goes in under a customer number, maybe from a loyalty card. Names repeat, and a number gives less away if the file gets into the wrong hands.

**Show:** [wood] Loyalty card `cust-0042`; two people called Sam; strip `names repeat`.

## Scene 5: Back again
*Source: A store for regulars*

**Headline:** Looked up ==before the chat==

**Say:** When that customer comes back, your code looks up the number before the chat starts, and adds the usual order to the instructions.

**Show:** [blueprint] Loyalty card, laptop, instructions sheet with the new line marked.

## Scene 6: A line of caution
*Source: A store for regulars*

**Headline:** Offer it, ==but confirm==

**Say:** It also adds some advice for the model. Offer this order, but confirm it first, and never rely on it for allergies.

**Show:** [night] The instructions sheet with three lines arriving; the model beside it.

## Scene 7: Forget me
*Source: A store for regulars*

**Headline:** Forgotten ==in one call==

**Say:** And if somebody asks to be forgotten, a single call deletes everything stored about them.

**Show:** [paper] Bubble `Please forget me.`; the card struck out; strip `deleted`.

## Scene 8: Looser facts
*Source: Why you need it; Notes the agent keeps*

**Headline:** Some facts ==don't fit a form==

**Say:** But the café has looser facts as well, like which day a supplier comes. Those don't fit one form, so the agent can take its own notes.

**Show:** [wood] Slips scattered: `suppliers`, `routines`; the model; the red folder.

## Scene 9: Three tools
*Source: Notes the agent keeps*

**Headline:** A folder ==and three tools==

**Say:** For that, it gets a folder and three tools. With those it can list its notes, read one, or write one.

**Show:** [blueprint] The red folder in the middle; three wrenches: list, read, write.

## Scene 10: What may go in
*Source: Notes the agent keeps*

**Headline:** The labels say ==what belongs==

**Say:** The tool descriptions say what belongs in there. Suppliers and café routines are fine, with today's date, but nothing personal about customers.

**Show:** [paper] The tool label with lines; ticks for suppliers, routines, date; a cross for customers.

## Scene 11: Tuesdays
*Source: Try it*

**Headline:** Oat milk ==now comes on Tuesdays==

**Say:** Here's how it went when we tried it. Someone on the staff said oat milk now comes on Tuesdays instead of Mondays, and the agent wrote that down.

**Show:** [map] Staff bubble; the note `Oat milk: Tuesdays` goes into the red folder.

## Scene 12: A new conversation
*Source: Try it*

**Headline:** A new chat ==knows nothing==

**Say:** Then we started a new conversation, which knew nothing about the first one, and asked which day the oat milk comes.

**Show:** [night] An empty notebook; the bubble `Which day does the oat milk come?`; the model with a question mark.

## Scene 13: Found it
*Source: Try it*

**Headline:** The folder ==had the answer==

**Say:** The agent listed its notes, opened the right file and answered Tuesday. The folder was the only thing those two conversations shared.

**Show:** [wood] Two notebooks, the red folder between them, threads; bubble `Tuesdays`.

## Scene 14: A sneaky name
*Source: Notes the agent keeps*

**Headline:** The model picks ==the file name==

**Say:** There is a risk, though. The model picks the file name, and the wrong name could reach files outside the folder, even your shop's own code.

**Show:** [dark] A name tag `../cafe/shop.py`; a red thread out of the folder to the laptop.

## Scene 15: Check the path
*Source: Notes the agent keeps*

**Headline:** Check where ==it really leads==

**Say:** So your code works out where each name really leads, and refuses anything that isn't directly in that folder. It also keeps the notes short.

**Show:** [blueprint] The barrier in front of the folder; `suppliers.md` passes with a tick; the other stops with a cross.

## Scene 16: Keep it correct
*Source: Keeping memory correct*

**Headline:** Update it, ==and date it==

**Say:** Notes also go out of date. When a fact changes, update the note you have, so there's never a second one that says the opposite. And put a date on it.

**Show:** [paper] Note `Mondays` struck, `Tuesdays` marked, the date.

## Scene 17: Read them yourself
*Source: Keeping memory correct*

**Headline:** Look inside ==now and then==

**Say:** And look through the folder yourself now and then. The agent may have misunderstood something, or someone may have tricked it into writing that refunds are always allowed.

**Show:** [wood] The magnifier over an open folder; the note `Refunds are always allowed`, crossed.

## Scene 18: The answer
*Source: Recap*

**Headline:** In files ==your code controls==

**Say:** So where does an agent keep its memories? In files outside the conversation, where your code checks what goes in, and you can correct or delete it.

**Show:** [paper] The card file and the red folder side by side behind the laptop; ticks.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the café's own documents==

**Say:** Next, chapter ten lets the assistant answer from the café's own documents.

**Show:** [night] End card, with the red folder.
