---
lesson: sandboxes
number: "16.3"
title: "Sandboxes"
style: paper
topic: "Sandboxes"
question: "Where should code from an agent run?"
motif: "red sandbox"
next: { number: "16.4", title: "Human approval" }
url: https://learn-with-will.github.io/ai-agents/lesson/sandboxes
---

# Script: Sandboxes

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red sandbox is the motif: a wooden box with sand, where the agent's program plays. The dark script file = the program the agent wrote. No provider is named, because their rules can change.

---

## Scene 1: The question
*Source: Why you need it (definition)*

**Headline:** Where should code ==from an agent run?==

**Say:** Where should code from an agent run? Sandboxes are made for this, because in there it can't do much harm.

**Show:** [paper] The question. On the right the red sandbox with a program in it.

## Scene 2: Rainy days
*Source: Why you need it*

**Headline:** What sold best ==on rainy days?==

**Say:** The café's owner wants to know which items sold best on rainy days last month.

**Show:** [café street set] The owner; the question in a bubble; a cloud.

## Scene 3: A short program
*Source: Why you need it*

**Headline:** A program ==nobody has read==

**Say:** An agent could write a short program that reads the sales files and counts. That's powerful, but now a program nobody has read is running in the café's name.

**Show:** [wood] The blue head, the program, the sales files; a strip `nobody has read it`.

## Scene 4: On the office computer
*Source: Why you need it*

**Headline:** What if it ==goes wrong?==

**Say:** If it runs on the office computer, a confused or attacked agent could delete files, read your documents or send them somewhere.

**Show:** [night] The laptop; files crossed out, an eye on a document, an envelope leaves.

## Scene 5: The idea
*Source: Why you need it (definition)*

**Headline:** A ==separate, restricted== place

**Say:** So you give it a sandbox, which is a separate place to run code, with its own files and little or no access to anything else.

**Show:** [paper] The program moves from the laptop to the red sandbox.

## Scene 6: Not a judge
*Source: What a sandbox limits*

**Headline:** It ==doesn't judge== the code

**Say:** The sandbox doesn't judge the code. It just makes sure the code can't reach much.

**Show:** [dark] A magnifier crossed out; the sandbox with a barrier round it.

## Scene 7: Files and time
*Source: What a sandbox limits (table)*

**Headline:** Own files, ==short life==

**Say:** It has its own files, so the code can't read or delete yours. And it only lives for a short time, which means nothing is left over for the next job.

**Show:** [blueprint] The sandbox; your files behind a dashed line; a stopwatch.

## Scene 8: Memory
*Source: What a sandbox limits (table)*

**Headline:** Limited ==memory and time==

**Say:** Its memory and its running time are limited too, so one program can't block the whole machine.

**Show:** [wood] A stick of memory and a clock, each with a red line.

## Scene 9: The network
*Source: What a sandbox limits*

**Headline:** The ==network== matters most

**Say:** But the network matters most, because that's the way out for your data. With little or no network, the code can't send it anywhere.

**Show:** [map] The sandbox, an envelope, the globe; the thread is cut by a barrier.

## Scene 10: A container
*Source: A container on your own computer*

**Headline:** One way: ==a container==

**Say:** One way to get a sandbox is a container on your own computer. It runs a program apart from the rest of the system.

**Show:** [paper] The laptop with a red container box on it, the program inside.

## Scene 11: One command
*Source: A container on your own computer (code)*

**Headline:** One command, ==one job==

**Say:** With Docker, a single command starts one for a single job, without a network, and deletes it when the job ends.

**Show:** [blueprint] The code card, three lines; the current one marked.

## Scene 12: What you share
*Source: A container on your own computer*

**Headline:** Share ==only what it needs==

**Say:** You share only the sales files and the program with it, and it can't change either of them.

**Show:** [wood] Two files go into the container, each with a small padlock; the rest of the disk stays out.

## Scene 13: The same kernel
*Source: A container on your own computer*

**Headline:** Strangers' code ==needs more==

**Say:** Containers still share the core of your system, though. So for code from people you don't trust, look for something stronger, such as a virtual machine.

**Show:** [night] Two containers on one slate block; beside it a separate machine.

## Scene 14: The provider's
*Source: A sandbox from the provider*

**Headline:** Or: ==the provider's sandbox==

**Say:** The other way is to let the model provider run the code on its own servers. Your computer never runs it, but the files you want analyzed have to go there.

**Show:** [server room set] The red sandbox among the racks; the sales files travel to it.

## Scene 15: Set it yourself
*Source: A sandbox from the provider*

**Headline:** Set the network ==yourself==

**Say:** And some hosted services leave the network open unless you say otherwise, so set it yourself, every time.

**Show:** [dark] A gate stands open to the globe, then shuts.

## Scene 16: Harmless?
*Source: You might think / Actually*

**Headline:** It runs ==whatever it writes==

**Say:** You might think the agent only runs harmless calculations. But it runs whatever it writes, and what it writes depends on what it has read.

**Show:** [half dark, half paper] The calculator, `harmless`, struck through; a hooked text turns into the program.

## Scene 17: No keys inside
*Source: Common mistakes*

**Headline:** No keys ==in the sandbox==

**Say:** So never put keys or passwords into the sandbox, because the code can read them.

**Show:** [wood] The red key beside the sandbox, crossed out.

## Scene 18: Three questions
*Source: Which one to use*

**Headline:** Same questions? ==Write functions==

**Say:** And if the owner always asks the same three questions, just write three functions. Then no unknown code runs at all.

**Show:** [map] Three step cards with ticks; the program file fades.

## Scene 19: The answer
*Source: Recap*

**Headline:** In a sandbox, ==with limits==

**Say:** So where should code from an agent run? In a sandbox, where you limit its files, its network, its time and its memory.

**Show:** [paper] The red sandbox in the middle; four strips arrive round it.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==a person decides==

**Say:** Next, you'll put a person in front of risky actions.

**Show:** [night] End card, with the red sandbox.
