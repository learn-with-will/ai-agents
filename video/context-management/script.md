---
lesson: context-management
number: "8.3"
title: "Context management"
style: paper
topic: "Context management"
question: "How do you shorten a conversation safely?"
motif: "red scissors"
next: { number: "9.1", title: "Agent memory" }
url: https://learn-with-will.github.io/ai-agents/lesson/context-management
---

# Script: Context management

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red scissors are the motif: the tempting cut. Blue bar = tool call, green bar = result, slate = message (from 5.1). The notebook is a conversation (from 2.3). Names no provider for the reasoning rules, because those will date.

---

## Scene 1: The question
*Source: goal*

**Headline:** How do you shorten a conversation ==safely?==

**Say:** How do you shorten a conversation safely? Good context management starts by putting the scissors down.

**Show:** [paper] The question. On the right the red scissors.

## Scene 2: By the evening
*Source: Why you need it*

**Headline:** By evening, ==it's still carrying the morning==

**Say:** The café's assistant has been running on the counter tablet all day. By the evening, every request still carries stock checks and menus from the morning.

**Show:** [café street set] The tablet; old stock and menu cards stacked over it.

## Scene 3: Something has to go
*Source: Why you need it*

**Headline:** Slow, costly, ==maybe worse==

**Say:** That makes it slow, and it costs money if the model is hosted. It may even make the answers worse, so something has to go.

**Show:** [wood] Clock, coin, a question mark over a reply; strip `something has to go`.

## Scene 4: The easy cut
*Source: Why you can't just delete messages*

**Headline:** Just keep ==the last six?==

**Say:** The easy fix would be to keep the last six entries and cut off everything before them. And that can go wrong in two ways.

**Show:** [paper] A column of entries; the red scissors at a dashed cut line above the last six.

## Scene 5: Half a pair
*Source: Why you can't just delete messages*

**Headline:** A call needs ==its result==

**Say:** For one, a tool call and its result belong together. If you cut between them, you leave half a pair, and the provider rejects the request.

**Show:** [night] A blue card and a green card joined; the scissors part them; a cross.

## Scene 6: Reasoning belongs
*Source: Why you can't just delete messages*

**Headline:** Reasoning is tied ==to what came before==

**Say:** The other one is harder to see. A reply can carry the model's reasoning, and that belongs to the exact conversation that came before it.

**Show:** [blueprint] Entries in a column; a yellow reasoning card tied with threads to each one above.

## Scene 7: It no longer matches
*Source: Why you can't just delete messages*

**Headline:** Change the start, ==break the rest==

**Say:** So if you change something further up, the reasoning doesn't match any more. Some newer models drop it, and others may refuse the whole request.

**Show:** [blueprint] One entry above is replaced; the threads snap; strips `dropped` and `refused`.

## Scene 8: Only add
*Source: Why you can't just delete messages*

**Headline:** Only ever ==add to it==

**Say:** So treat a conversation as something you only add to. When it gets too long, start a new one.

**Show:** [paper] The full notebook, closed; a new one arrives beside it; strip `start a new one`.

## Scene 9: A short version
*Source: Start fresh with a short version*

**Headline:** Open with ==a short version==

**Say:** The new one can open with a short version of the old one, written as plain text. That works with every provider, because there are no broken pairs in it.

**Show:** [map] Old tall stack, thread, new page with a short typed text.

## Scene 10: Word for word
*Source: Start fresh with a short version*

**Headline:** Copy the ==last few exchanges==

**Say:** You could copy the last few exchanges word for word. It's quick and it's free, but everything before them is forgotten.

**Show:** [wood] A column of exchanges; the last two glow and move over; the rest dim.

## Scene 11: Or a summary
*Source: Start fresh with a short version*

**Headline:** Or ask for ==a summary==

**Say:** Or you could ask the model for a summary. That's called compaction, and it costs one more request, but it can keep facts from the whole conversation.

**Show:** [night] Tall stack to the model to one small card; slip `compaction`.

## Scene 12: The test
*Source: Try it*

**Headline:** What did ==I order?==

**Say:** We tried both on the same chat. The customer had ordered two lattes and a croissant, asked about other things, and then wanted to know what they'd ordered.

**Show:** [paper] The guest; lattes and croissant; the bubble `What did I order?`.

## Scene 13: Eleven croissants
*Source: Try it*

**Headline:** Eleven croissants ==nobody ordered==

**Say:** With just the last two exchanges, the assistant had no trace of those orders, and it didn't say so. It talked about eleven croissants that nobody had ordered.

**Show:** [dark] The model's bubble `11 croissants?`; the tray; strip `nobody ordered these`.

## Scene 14: The summary knew
*Source: Try it*

**Headline:** The summary ==got it right==

**Say:** With the summary, it named both orders and got the total right.

**Show:** [paper] Card: 2 lattes, 1 croissant, total 9.60; a tick.

## Scene 15: Not perfect
*Source: Try it; Common mistakes*

**Headline:** Summaries ==make mistakes too==

**Say:** Summaries aren't perfect, though. This one mentioned a pending order that never existed, so read exact numbers from your database.

**Show:** [wood] The summary card with `pending order` marked and crossed; a thread to the database `exact numbers`.

## Scene 16: Between messages
*Source: Start fresh with a short version*

**Headline:** Do it ==between two messages==

**Say:** Whichever you choose, do it between two customer messages. In the middle of a turn, the agent may still need the results it just got.

**Show:** [blueprint] A timeline: message, turn, message; a tick between them, a cross inside the turn.

## Scene 17: A new customer
*Source: Which one to use*

**Headline:** New customer, ==empty conversation==

**Say:** And at the counter, you mostly don't need either one. When a new customer comes along, start an empty conversation. The morning's orders are already stored by the shop.

**Show:** [map] A guest arrives; an empty notebook; the database `orders`.

## Scene 18: The answer
*Source: Recap*

**Headline:** Leave the old one, ==start fresh==

**Say:** So how do you shorten a conversation safely? You leave the old one as it is, and start a new one with the last exchanges or a summary.

**Show:** [paper] The red scissors crossed out beside the old notebook; an arrow to the new one.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==agent memory==

**Say:** Next, chapter nine looks at what an agent should remember between conversations.

**Show:** [night] End card, with the red scissors.
