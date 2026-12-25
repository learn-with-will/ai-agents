---
lesson: hybrid-search
number: "10.4"
title: "Hybrid search"
style: paper
topic: "Hybrid search"
question: "Why would a search miss one simple word?"
motif: "red carton"
next: { number: "10.5", title: "Agentic retrieval" }
url: https://learn-with-will.github.io/ai-agents/lesson/hybrid-search
---

# Script: Hybrid search

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red carton of soy is the motif: the one word a customer types. A compass is the search by meaning, a magnifier the search by words.

---

## Scene 1: The question
*Source: goal*

**Headline:** Why would a search miss ==one simple word?==

**Say:** Why would a search miss one simple word? It happens when you search only by meaning, and the cure is called hybrid search.

**Show:** [paper] The question. On the right the red carton.

## Scene 2: Soy
*Source: Why you need it*

**Headline:** A customer types ==one word==

**Say:** A customer types a single word into the café's assistant: soy. And the FAQ has a line for that, because the café doesn't stock soy milk.

**Show:** [café street set] The search box typing `soy`; the FAQ line.

## Scene 3: Scones first
*Source: Why you need it*

**Headline:** The search puts ==scones first==

**Say:** But the search from the last lesson puts the section about scones on top. One word gives the embedding model very little to go on.

**Show:** [wood] The compass; the ranking: Scone, Tea.

## Scene 4: Exact words
*Source: Why you need it*

**Headline:** Names, codes ==and rare words==

**Say:** The same thing happens with product names, error codes and rare words. The search finds text about errors in general, and may miss the page with your exact code.

**Show:** [night] Three tags; a page about errors; the page with the code left behind.

## Scene 5: The turn
*Source: Why you need it*

**Headline:** So search ==for the words too==

**Say:** So you search for the words as well. Running both searches and merging the two rankings is what makes it hybrid.

**Show:** [dark] The compass and the magnifier; two threads into one ranking.

## Scene 6: BM25
*Source: Keyword search with BM25*

**Headline:** A formula ==called BM25==

**Say:** For the word search, there's a widely used formula called BM25. It ranks chunks by the words they share with the question.

**Show:** [blueprint] The magnifier; a question and a chunk; the shared word marked in both.

## Scene 7: Rare words
*Source: Keyword search with BM25*

**Headline:** Rare words ==count more==

**Say:** Rare words matter more. Soy is in only one chunk, and the word "the" is in most of them, so soy counts for much more.

**Show:** [wood] Two weights: `the`, small; `soy`, big.

## Scene 8: Repeats and length
*Source: Keyword search with BM25*

**Headline:** Repeats help, ==and so does brevity==

**Say:** Repeating the word helps too, though a little less each time. And a match in two lines says more than the same match in a long text.

**Show:** [paper] Bars getting smaller; a short card beside a long one.

## Scene 9: Two scales
*Source: Merging two rankings*

**Headline:** Two scores, ==two different scales==

**Say:** Now you have two sets of scores, but you can't just add them up. They use different scales, so one side would decide everything.

**Show:** [map] Two rulers of different length; a scale tipped to one side.

## Scene 10: By position
*Source: Merging two rankings*

**Headline:** Merge ==by position==

**Say:** Instead you look only at the positions. Every chunk gets points for its place in each list, with more points nearer the top.

**Show:** [blueprint] Two ranking cards; points beside each place.

## Scene 11: Both lists
*Source: Merging two rankings*

**Headline:** Near the top ==of both lists==

**Say:** A chunk near the top of either list does well, and one near the top of both does best. This is known as reciprocal rank fusion.

**Show:** [night] The two lists into a third; the chunk in both rises to first.

## Scene 12: Soy again
*Source: Try it*

**Headline:** Now soy ==comes first==

**Say:** So let's type soy again. The word search finds the one right section, and the merged list puts it first.

**Show:** [paper] Three columns: meaning Scone, words Milk and oat milk, hybrid Milk and oat milk.

## Scene 13: Receipt
*Source: Try it*

**Headline:** And ==the other way round==

**Say:** With receipt, it goes the other way. The FAQ says receipts, with an S, and our simple word search treats that as a different word.

**Show:** [wood] `receipt` and `Receipts` side by side; a cross between.

## Scene 14: Meaning finds it
*Source: Try it*

**Headline:** Meaning finds ==what words miss==

**Say:** The search by meaning finds the right section anyway, so each search covers for the other one.

**Show:** [map] The compass points at the Payment card; the magnifier empty; strip `each covers the other`.

## Scene 15: Don't drop meaning
*Source: Common mistakes*

**Headline:** Keep ==both searches==

**Say:** You might think you could switch to word search and be done. But then a customer who types dairy-free would find nothing.

**Show:** [half dark / half paper] Myth `words are enough` struck; the box `dairy-free` and an empty place.

## Scene 16: Reranking
*Source: Reranking*

**Headline:** A reranker ==reads both together==

**Say:** With a large collection, you can add a reranker. It's a model that reads the question together with each result and puts them in a better order.

**Show:** [blueprint] The model between a pile of results and a tidy ranking.

## Scene 17: What it costs
*Source: Reranking; Common mistakes*

**Headline:** Better order, ==slower search==

**Say:** It's more precise, but it adds time to every search. The café has fourteen chunks, so it doesn't need one.

**Show:** [night] The stopwatch; figure 14; strip `not needed here`.

## Scene 18: The answer
*Source: Recap*

**Headline:** Meaning ==and words together==

**Say:** So why would a search miss one simple word? Because it only looked at meaning. Search for the words as well, and merge by position.

**Show:** [paper] The red carton between compass and magnifier.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the agent decides==

**Say:** In the next lesson, we'll give this search to the agent.

**Show:** [night] End card, with the red carton.
