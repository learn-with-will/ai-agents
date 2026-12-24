---
lesson: agent-runners
number: "5.4"
title: "Agent runners"
style: paper
topic: "Agent runners"
question: "Can someone else run your agent loop?"
motif: "red running shoe"
next: { number: "5.5", title: "Project: the café's order assistant" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-runners
---

# Script: Agent runners

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red loop is the agent loop from 5.1, your code is a laptop, the model a blue machine head. The red running shoe
is the motif: a runner. The names of the packages, their beta labels and their models stay in the lesson, because they go
out of date and a video can't be corrected.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** Can someone else run ==your agent loop?==

**Say:** Can someone else run your agent loop? Yes, and the code that does it is what agent runners are about.

**Show:** [paper] The question. On the right the red running shoe.

## Scene 2: By hand
*Source: Why you need it*

**Headline:** You built the loop ==by hand==

**Say:** So far you've built the loop by hand. You send, check the reply, run the tools, add the results, and repeat until there's an answer or a limit.

**Show:** [wood] The red loop in the middle; `send`, `check`, `run`, `add` arrive round it on their words.

## Scene 3: The same every time
*Source: Why you need it*

**Headline:** Every project, ==nearly the same loop==

**Say:** Writing it once shows you how an agent works. But in every new project, the loop looks nearly the same.

**Show:** [paper] Three laptops side by side, each with the same small red loop above it.

## Scene 4: A runner
*Source: Why you need it (Runner)*

**Headline:** A runner ==runs the loop for you==

**Say:** So providers offer a finished version. A runner is the part of an agent SDK that runs the agent loop for you.

**Show:** [night] A server; the red loop inside a box marked `SDK`; the red running shoe; strip `a runner`.

## Scene 5: What you hand over
*Source: Why you need it*

**Headline:** You bring ==tools and instructions==

**Say:** You hand over the tools and the instructions, and their code does the rest of the loop.

**Show:** [blueprint] Laptop left; a wrench card and an instructions sheet go across to the `SDK` box, where the loop turns.

## Scene 6: Two parts each
*Source: Tools as functions*

**Headline:** A tool ==had two parts==

**Say:** The way you write tools changes a little, too. Up to now each one had two parts, a definition for the model and the code that runs.

**Show:** [paper] A card `definition` and a card `code` side by side, with a wrench above.

## Scene 7: Just a function
*Source: Tools as functions*

**Headline:** Now it's ==one function==

**Say:** With these packages you write an ordinary function, and they build the definition from it.

**Show:** [wood] One code card; a gear; a thread to a definition card that builds itself.

## Scene 8: What becomes what
*Source: Tools as functions*

**Headline:** The function ==describes itself==

**Say:** The function's name becomes the tool's name. Its type hints, which say that an item is text, become the schema.

**Show:** [blueprint] Left the function's parts, right the definition's rows; threads join name to name, type hints to schema.

## Scene 9: The docstring
*Source: Tools as functions*

**Headline:** The model ==reads your docstring==

**Say:** And the docstring, the text in triple quotes, becomes the description. So it matters what you write there, because the model reads it.

**Show:** [paper] A docstring card with the café's own line; a thread to the model with an eye; strip `the description`.

## Scene 10: Does stock stuff
*Source: Common mistakes*

**Headline:** ==Does stock stuff== isn't enough

**Say:** If yours just says that it does stock stuff, then that's all the model would know about the tool.

**Show:** [dark] A card with `Does stock stuff`; the model with a question mark; strip `that's all it knows`.

## Scene 11: Three packages
*Source: Three runners; Try it*

**Headline:** Same functions, ==three packages==

**Say:** For this lesson, we put the café's order through the runners of three providers. All three took the same functions.

**Show:** [map] Three servers in a row; the three café tool cards; a thread to each server.

## Scene 12: The same answer
*Source: Try it*

**Headline:** All three ==gave the same answer==

**Say:** With the same scripted replies, each of them ran two stock checks and the order, and came back with the same answer as our own loop.

**Show:** [paper] Four rows: `runner A`, `B`, `C`, `our loop`, each with `check`, `check`, `order` and a tick.

## Scene 13: Set the step limit
*Source: Common mistakes; Three runners*

**Headline:** Set ==the step limit== yourself

**Say:** You might think a finished loop comes with the right limit. Don't rely on a default you don't know, though. Set the step limit yourself.

**Show:** [half dark, half paper] Left the box with `default: ?`, struck through; right a stop sign with strip `you set it`.

## Scene 14: What you gain
*Source: A runner or your own loop*

**Headline:** A runner ==saves code==

**Say:** So is a runner worth it? It saves code, and it handles details such as parallel calls and failed tools.

**Show:** [wood] The red running shoe on the left; slips `less code`, `parallel calls`, `failed tools` arrive.

## Scene 15: What you give up
*Source: A runner or your own loop*

**Headline:** It's harder ==to see inside==

**Say:** In return, you depend on the package and have to learn its terms, and it can be harder to see what was sent to the model.

**Show:** [night] A closed box with a lock; a magnifier over it; a thread from the box to the model with a question mark.

## Scene 16: Which one
*Source: A runner or your own loop (table)*

**Headline:** Plain functions, ==or full control==

**Say:** Take a runner when your tools are plain functions and the standard loop is enough. Keep your own loop when you want to see and control every step.

**Show:** [paper] Left the red running shoe with `plain functions`; right the laptop with the loop and an eye, `every step`.

## Scene 17: This course
*Source: A runner or your own loop*

**Headline:** We keep ==our own loop==

**Say:** This course keeps its own, because later chapters add approvals and tracing inside the loop.

**Show:** [blueprint] The red loop; two cards slot in: `approvals` with a clipboard, `tracing` with a notebook.

## Scene 18: The answer
*Source: Recap; Common mistakes*

**Headline:** Yes, but start ==with your own==

**Say:** So can someone else run your agent loop? Yes, a runner can do that. Start with your own loop, and switch when it gets in your way.

**Show:** [paper] Left the laptop with the loop, `start here`; a thread to the red running shoe, `switch later`.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the order assistant==

**Say:** Next, project 5.5 puts chapters two to five together.

**Show:** [night] End card, with the red running shoe.
