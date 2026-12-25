---
lesson: chunks-and-indexes
number: "10.3"
title: "Chunks and indexes"
style: paper
topic: "Chunks"
question: "Why cut a document into small pieces?"
motif: "red scissors"
next: { number: "10.4", title: "Hybrid search" }
url: https://learn-with-will.github.io/ai-agents/lesson/chunks-and-indexes
---

# Script: Chunks and indexes

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red scissors are the motif: they cut a document into chunks. A yellow-topped card is a chunk. The wooden drawer is the index.

---

## Scene 1: The question
*Source: goal*

**Headline:** Why cut a document ==into small pieces?==

**Say:** Why cut a document into small pieces? We call those pieces chunks, and your search can find each one on its own.

**Show:** [paper] The question. On the right the red scissors.

## Scene 2: One paragraph
*Source: Why you need it*

**Headline:** The answer is ==one paragraph==

**Say:** Someone asks about the croissant, and the answer is one paragraph of the café's allergen sheet. The rest of that sheet is about other things.

**Show:** [café street set] The customer's bubble; the allergen sheet with one paragraph marked.

## Scene 3: The whole sheet
*Source: Why you need it*

**Headline:** The whole sheet means ==allergens in general==

**Say:** If you turn the whole sheet into one embedding, it means something like allergens in general, so it's no closer to croissants than to scones.

**Show:** [wood] The sheet, one strip of numbers, equal threads to a croissant and a scone.

## Scene 4: A heavy prompt
*Source: Why you need it*

**Headline:** A whole sheet ==for one line==

**Say:** And then your prompt has to carry the whole sheet for one line of answer. That's why you search in smaller pieces.

**Show:** [night] The model with the full sheet; one line marked; the small chunk beside it.

## Scene 5: Two ways
*Source: How to split*

**Headline:** Two ways ==to cut==

**Say:** There are two basic ways to cut. You can follow the structure of the document, or you can cut by size.

**Show:** [paper] Two rows: along the headings; every so many characters.

## Scene 6: By structure
*Source: How to split*

**Headline:** Cut ==at the headings==

**Say:** The café's files have one heading for each topic, so every section becomes a chunk, and the word croissant stays with its text.

**Show:** [blueprint] The sheet with four headings; the cuts between them; a chunk card with its heading marked.

## Scene 7: By size
*Source: How to split*

**Headline:** Cut ==wherever the count runs out==

**Say:** Cutting by size works with any text, but it cuts wherever the count runs out, and that can be in the middle of a sentence.

**Show:** [dark] A long sentence on a strip; the scissors land mid-sentence; two halves move apart.

## Scene 8: Overlap
*Source: How to split*

**Headline:** Overlap ==softens the cut==

**Say:** To soften that, chunks often overlap, so each one repeats the end of the one before.

**Show:** [map] Two bars of text overlapping, the shared part marked.

## Scene 9: No right size
*Source: How to split*

**Headline:** There's no size ==that's always right==

**Say:** No size is right for every document. A good chunk is about one thing, and it makes sense on its own.

**Show:** [wood] Small, medium and large cards; a tick on the one with a heading and its text.

## Scene 10: Where it came from
*Source: Both splitters*

**Headline:** Keep ==the file and the heading==

**Say:** As you cut, keep the file name and the heading with every chunk, so an answer can say where it came from.

**Show:** [paper] A chunk card with two tags: `allergens`, `Croissant`.

## Scene 11: The index
*Source: A small index*

**Headline:** 14 chunks, ==one small table==

**Say:** Now those chunks need a home. The café has just fourteen sections, so its index is a small table in memory with a row of numbers for each one.

**Show:** [blueprint] A table of rows, name and numbers; figure 14.

## Scene 12: Search
*Source: A small index*

**Headline:** One question, ==every row at once==

**Say:** When a question comes in, you compare it with every row at once and sort the rows, with the best match on top.

**Show:** [night] The question strip beside the table; rows reorder into a ranking.

## Scene 13: The right section
*Source: Try it*

**Headline:** Croissant wins ==by a wide margin==

**Say:** We asked if the croissant is nut-free, and the croissant section came first, well ahead of the scone and the tea.

**Show:** [paper] Ranking: Croissant 0.801, Scone 0.584, Tea 0.554.

## Scene 14: Always three
*Source: Try it*

**Headline:** It always ==returns something==

**Say:** Be careful here, though. Ask something the documents don't answer, and you still get three chunks back.

**Show:** [dark] A bubble; three cards come out anyway, each with a question mark.

## Scene 15: Vector databases
*Source: Vector databases*

**Headline:** Millions of chunks? ==Use a database==

**Say:** Checking every row is fast for thousands of chunks. Once you have millions, or your documents change all the time, a vector database makes sense.

**Show:** [map] A small table for thousands; a big database for millions.

## Scene 16: Fast, not perfect
*Source: Vector databases*

**Headline:** Faster, ==with a few misses==

**Say:** It stores embeddings and finds the nearest ones quickly. You can add an index that's much faster on large tables, though it may miss a match now and then.

**Show:** [blueprint] The database, a stopwatch, one card slipping past.

## Scene 17: Start simple
*Source: Vector databases; Common mistakes*

**Headline:** Start ==with the simple one==

**Say:** So start with the simplest store that works, and move only when you've measured that the search is too slow.

**Show:** [wood] The small drawer with a tick; the database waits, faded; the stopwatch.

## Scene 18: Update the index
*Source: Common mistakes*

**Headline:** Document changed? ==Update the index==

**Say:** And whenever a document changes, update the index as well, because that's where your search looks.

**Show:** [paper] The sheet with a new line; the drawer still holds the old card, replaced.

## Scene 19: The answer
*Source: Recap; Why you need it*

**Headline:** Small pieces ==match one question==

**Say:** So why cut a document into small pieces? Because each piece is about one thing, so a question can find just the part it needs.

**Show:** [paper] The scissors, four chunk cards, one marked.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==words that meaning misses==

**Say:** In the next lesson, we'll find the words that a search by meaning misses.

**Show:** [night] End card, with the red scissors.
