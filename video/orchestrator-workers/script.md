---
lesson: orchestrator-workers
number: "13.4"
title: "Orchestrator-workers"
style: paper
topic: "Orchestrator-workers"
question: "What if every request has different parts?"
motif: "red puzzle"
next: { number: "13.5", title: "Evaluator-optimizer" }
url: https://learn-with-will.github.io/ai-agents/lesson/orchestrator-workers
---

# Script: Orchestrator-workers

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red puzzle is the motif: a request made of parts that have to fit together. The large blue head = the orchestrator, small heads = workers. Green wrap = the vegan main. No model or provider is named.

---

## Scene 1: The question
*Source: summary; Why you need it*

**Headline:** What if every request ==has different parts?==

**Say:** What if every request has different parts? There's a pattern for that, called orchestrator-workers, where a model works out the parts first.

**Show:** [paper] The question. On the right the red puzzle, one piece still loose.

## Scene 2: Lunch for forty
*Source: Why you need it*

**Headline:** Lunch for forty, ==ten vegan==

**Say:** Say somebody asks your café for lunch for forty people, and ten of them are vegan. For that, you need two kinds of mains.

**Show:** [café street set] The guest and the bubble `Lunch for 40, 10 vegan?`; a wrap and a sandwich.

## Scene 3: A birthday
*Source: Why you need it*

**Headline:** The next one ==is a birthday==

**Say:** Then the next request is a birthday lunch for twenty-five, with six vegans, two children, and a cake if you can.

**Show:** [wood] The request card; `25`, `6 vegan`, `2 children`, the cake.

## Scene 4: New parts
*Source: Why you need it*

**Headline:** Now there are ==other parts==

**Say:** Now you also need something for the children, and an answer about the cake, which isn't even on the menu.

**Show:** [paper] Puzzle pieces: mains, children, and a dashed piece `cake?`; the menu board without a cake.

## Scene 5: No list in advance
*Source: Why you need it*

**Headline:** You can't list them ==in advance==

**Say:** So you can't write down the parts in advance, because each request brings its own. But a model can write that list for you.

**Show:** [dark] A list with dashed empty lines; then the model, and the lines fill.

## Scene 6: The orchestrator
*Source: The three stages; The code*

**Headline:** The orchestrator ==only plans==

**Say:** That's the orchestrator. It reads the request, and it doesn't answer anything yet. All it gives back is a list of tasks.

**Show:** [night] Request card, thread to the large model, thread to the clipboard with tasks.

## Scene 7: Check the plan
*Source: The three stages; The code*

**Headline:** Your code ==checks the list==

**Say:** Your code checks that list before it spends any calls on it, and refuses a plan with no tasks at all, or one with twenty.

**Show:** [blueprint] The laptop between two plans; barrier; `no tasks` cross, `20 tasks` cross, `3 tasks` tick.

## Scene 8: Workers
*Source: The three stages; The code*

**Headline:** One worker ==for each task==

**Say:** Then each task goes to a worker, which is simply another model call. A smaller model did that job in our version.

**Show:** [paper] Three task cards, threads to three small heads.

## Scene 9: Complete tasks
*Source: The three stages; The code; Common mistakes*

**Headline:** A worker sees ==only its task==

**Say:** A worker sees its own task and the menu, and nothing else. It never sees the customer's request, so the task has to be complete.

**Show:** [map] A small head with a task card and the menu board; the request behind a barrier.

## Scene 10: The last call
*Source: The three stages; Common mistakes*

**Headline:** One last call ==combines the results==

**Say:** When the workers are done, a last call gets the request and all the results, and writes one quote for the customer.

**Show:** [wood] Three result cards, threads to the large model, thread to one quote sheet.

## Scene 11: Still a workflow
*Source: The three stages*

**Headline:** Still ==a workflow==

**Say:** It's still a workflow, because your code runs the three stages in a fixed order. An agent would also decide what to do after each result.

**Show:** [blueprint] Three stages in a row: plan, work, combine; below, dimmer, the red loop.

## Scene 12: Tasks that overlap
*Source: Try it*

**Headline:** The tasks ==overlapped==

**Say:** When we tried it with the birthday lunch, we got four tasks, and they overlapped. The first one already had the vegans, the children and the cake in it.

**Show:** [paper] Four cards lying over each other; the first large and marked.

## Scene 13: Two answers
*Source: Try it*

**Headline:** Two workers, ==two answers==

**Say:** So two workers planned the children's lunch. One of them chose cheese sandwiches, and the other one chose vegan wraps.

**Show:** [night] Two small heads; a sandwich on the left, a wrap on the right; between them `the same 2 children`.

## Scene 14: The cake
*Source: Try it*

**Headline:** A cake ==and no cake==

**Say:** It went the same way with the cake. One worker listed it, another said there wasn't any, and the final quote put both in without noticing.

**Show:** [dark] A cake with a tick, a dashed cake with a cross; the quote sheet with both lines marked.

## Scene 15: They can't see each other
*Source: Try it*

**Headline:** Workers ==can't see each other==

**Say:** You might think the workers would sort that out between them. But they can't see each other, so it all depends on how well the job is divided.

**Show:** [halves] Left, dark: two heads talking. Right, paper: two heads with a wall between them.

## Scene 16: Check in code
*Source: Try it; Common mistakes*

**Headline:** Check the quote ==in code==

**Say:** Your code can help here too. Let it check the final quote against the number of guests and the menu, and let it calculate the totals.

**Show:** [map] The quote sheet beside the calculator; ticks for guests and menu.

## Scene 17: What it costs
*Source: When to use it*

**Headline:** Two calls more ==than the work==

**Say:** This pattern costs at least two calls more than the work itself. If the parts are the same every time, you already have your list.

**Show:** [wood] Blue bars: plan, work, work, combine, first and last marked; a fixed list with ticks.

## Scene 18: The answer
*Source: Recap*

**Headline:** Split, work, ==combine==

**Say:** So what if every request has different parts? One call splits the job, workers do the parts, and a last call puts them together.

**Show:** [paper] The red puzzle comes together, piece by piece.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==a second opinion==

**Say:** Next, we'll add a second model call that checks the first.

**Show:** [night] End card, with the red puzzle.
