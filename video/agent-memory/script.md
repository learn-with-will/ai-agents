---
lesson: agent-memory
number: "9.1"
title: "Agent memory"
style: paper
topic: "Agent memory"
question: "What should an agent remember about you?"
motif: "red cup"
next: { number: "9.2", title: "Long-term memory" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-memory
---

# Script: Agent memory

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red cup is the motif: Sam's usual order. Sam is the Guest bust; staff member and model as in earlier lessons.

---

## Scene 1: The question
*Source: goal*

**Headline:** What should an agent ==remember about you?==

**Say:** What should an agent remember about you? With agent memory, somebody has to decide.

**Show:** [paper] The question. On the right the red cup.

## Scene 2: Sam's usual
*Source: Why you need it*

**Headline:** Two oat lattes, ==every weekday==

**Say:** Sam comes into the café every weekday and orders two oat lattes. A barista learns that within a week.

**Show:** [café street set] Sam, two red cups; the barista; bubble `The usual?`.

## Scene 3: Monday, Friday
*Source: Why you need it*

**Headline:** Friday is ==just like Monday==

**Say:** The order assistant never does. Each chat starts with an empty list of messages, so on Friday it greets Sam exactly as it did on Monday.

**Show:** [wood] Two chat cards, Monday and Friday, with the same greeting; strip `starts empty`.

## Scene 4: Short-term
*Source: Short-term and long-term memory*

**Headline:** Inside one chat, ==it remembers==

**Say:** Inside one conversation it does remember, because everything said so far is right there. That's short-term memory, and it's gone when the conversation ends.

**Show:** [paper] The notebook with entries beside the model; slip `short-term memory`; the page fades.

## Scene 5: Long-term
*Source: Short-term and long-term memory (definition)*

**Headline:** Long-term memory ==lives outside==

**Say:** To keep something for longer, your program has to store it outside the conversation, in a file or a database. That's long-term memory.

**Show:** [blueprint] The laptop, a thread to the database and a file; slip `long-term memory`.

## Scene 6: The model doesn't change
*Source: Short-term and long-term memory*

**Headline:** The model ==only reads text==

**Say:** The model itself doesn't change. Your program saves some text and puts it back into a later request, and the model reads it like anything else.

**Show:** [night] The note `Sam: two oat lattes` travels from the database into a request and to the model.

## Scene 7: Facts
*Source: Three kinds*

**Headline:** The first kind: ==facts==

**Say:** So what could you store? A research paper sorts it into three kinds. There are facts, like oat milk arriving on Tuesdays.

**Show:** [paper] Three cards, two still blank; the first fills: facts, `oat milk: Tuesdays`.

## Scene 8: Events and procedures
*Source: Three kinds*

**Headline:** Then events, ==and know-how==

**Say:** There are past events, like the Friday the croissants ran out at eight. And there's how to do things, which means your instructions, tools and code.

**Show:** [paper] The other two cards fill: events, know-how.

## Scene 9: Different care
*Source: Three kinds*

**Headline:** Each kind needs ==its own care==

**Say:** You look after each of them differently. A fact changes, so you update it. Events pile up, so old ones can go, and a new procedure should be reviewed.

**Show:** [wood] Three rows: fact `update`, events `clear out`, know-how `review`.

## Scene 10: Your code loads it
*Source: Bringing it back*

**Headline:** Your code can ==load it==

**Say:** A memory only helps if it's there at the right moment. When Sam's chat starts, your code can look up the usual order and add it to the instructions.

**Show:** [blueprint] The laptop fetches the card; it lands on the instructions sheet, marked.

## Scene 11: The agent looks it up
*Source: Bringing it back*

**Headline:** Or the agent ==looks it up==

**Say:** Or you give the agent a tool that reads its notes, and it decides when to look. That suits things it only needs now and then.

**Show:** [map] The model, the wrench `read notes`, the notebook; strip `now and then`.

## Scene 12: More isn't better
*Source: What the café should remember (You might think)*

**Headline:** More memory ==isn't always better==

**Say:** You might think an agent gets better the more it remembers. But every memory you load takes up context, and some will be wrong by the time you use them.

**Show:** [half dark, half paper] Left a tall heap of notes; right three current ones; strips `some are wrong` and `a few current facts`.

## Scene 13: Worth keeping
*Source: What the café should remember*

**Headline:** Sam's order? ==Yes, with permission==

**Say:** So choose what's worth it. Sam's usual order is fine, if Sam agrees. Delivery days are fine too, because they're the café's own information.

**Show:** [wood] Two cards with green ticks: usual order, delivery days; strip `if Sam agrees`.

## Scene 14: Leave it out
*Source: What the café should remember*

**Headline:** Payment details ==stay out==

**Say:** Payment details stay out of it. And when a customer wants something forgotten, you delete it.

**Show:** [dark] A payment card and a cross; a note struck out; strip `delete it`.

## Scene 15: Allergies
*Source: What the café should remember*

**Headline:** Allergies: ==ask every time==

**Say:** Allergies need their own rule. An outdated note could make someone ill, so the assistant never relies on one, and sends the question to the staff.

**Show:** [paper] The old note `no allergies` with a cross; the staff member; strip `ask every time`.

## Scene 16: Ask first
*Source: What the café should remember*

**Headline:** Tell people, ==and ask first==

**Say:** Whatever you do store, tell your customers and ask them first. The law on personal data differs between countries, so check the rules where you work.

**Show:** [map] Staff and Sam with a bubble `May I save this?`; the globe; strip `check the rules`.

## Scene 17: The answer
*Source: Recap; What the café should remember*

**Headline:** A few facts, ==with permission==

**Say:** So what should an agent remember about you? A few current facts that help, stored with your permission, and deleted when you ask.

**Show:** [paper] The red cup on a card `Sam's usual`; three small strips.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==long-term memory==

**Say:** Next, we'll build it: a store for regulars like Sam, and notes that the agent keeps itself.

**Show:** [night] End card, with the red cup.
