---
lesson: mcp-clients
number: "11.3"
title: "MCP clients"
style: paper
topic: "MCP clients"
question: "How does an agent plug into a server?"
motif: "red plug"
next: { number: "12.1", title: "Planning" }
url: https://learn-with-will.github.io/ai-agents/lesson/mcp-clients
---

# Script: MCP clients

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red plug is the motif, here on the agent's own cable. The red server with pastries is the café's inventory server (from 11.1). Grey server = somebody else's. Blue card = tool call, green card = result.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** How does an agent ==plug into a server?==

**Say:** How does an agent plug into a server? That's the job of MCP clients, the part of a program that talks to a server.

**Show:** [paper] The question. On the right the red plug, coming out of the agent's head.

## Scene 2: One fix for everyone
*Source: Why you need it*

**Headline:** Fix it once, ==for every program==

**Say:** The café already has an inventory server that any MCP application can use. If your agent uses it too, one fix on the server reaches every program at once.

**Show:** [café street set] The red server; two apps and your agent; threads to all of them.

## Scene 3: Which tools?
*Source: The agent as a host*

**Headline:** Start it and ==ask for its tools==

**Say:** So your program starts the server and asks which tools it has. This one offers two, for checking the stock and for recording deliveries.

**Show:** [blueprint] The laptop with the plug, the red server; two tool labels arrive.

## Scene 4: Only what it needs
*Source: The agent as a host*

**Headline:** Allow ==only what it needs==

**Say:** But this agent only answers questions, so it has no reason to change the stock. Your code allows just the stock check, and the model never sees the other tool.

**Show:** [paper] Two tool labels; one passes the barrier to the model with a tick, the other is crossed.

## Scene 5: The same three things
*Source: The agent as a host*

**Headline:** Name, description ==and inputs==

**Say:** Handing that tool to the model is easy, because MCP describes tools the way you already do, with a name, a description and inputs.

**Show:** [wood] An MCP card with three rows beside your own tool card with the same three rows.

## Scene 6: The familiar loop
*Source: The agent as a host*

**Headline:** Then it's ==the familiar loop==

**Say:** After that it's the familiar loop. The model asks for a tool, your code passes the call to the server, and the answer goes back to the model.

**Show:** [night] The red loop; model, laptop, red server round it; a blue call and a green result.

## Scene 7: Scones or croissants?
*Source: Try it*

**Headline:** Which one ==is running lower?==

**Say:** We asked ours which was running lower, scones or croissants. It looked both of them up in the plural, and the server said they weren't on the menu.

**Show:** [map] The question bubble; blue cards `scones` and `croissants`, each with a cross.

## Scene 8: It tries again
*Source: Try it*

**Headline:** The message ==helped it recover==

**Say:** But the message also lists what is on the menu. So the model tried again with the right names, and found no scones left and twelve croissants.

**Show:** [paper] The server's message with the list; an empty plate and a tray of 12 croissants.

## Scene 9: Without the list
*Source: Try it*

**Headline:** Without the list, ==a wrong answer==

**Say:** In an earlier version the message didn't have that list, and the same model told the customer that the café sells neither.

**Show:** [dark] A short message card; the model says `We sell neither.`

## Scene 10: Fixed for everyone
*Source: Try it*

**Headline:** One fix, ==every application==

**Say:** We changed the message on the server, and now every application that uses it gets the better one.

**Show:** [blueprint] The red server with the wrench; threads to three apps, ticks.

## Scene 11: The provider connects
*Source: Letting the provider connect*

**Headline:** Or let ==the provider connect==

**Say:** There's a second way to connect. If the server is on the internet, the company that hosts your model can be the client, and your code doesn't need a loop.

**Show:** [map] The provider's cloud with the model; the red plug goes from it to the server; the laptop off to the side.

## Scene 12: What you give up
*Source: Letting the provider connect; Recap*

**Headline:** Less code, ==less control==

**Say:** That means less code, but also less control on your side. The provider also can't reach a server on your own computer.

**Show:** [wood] Two strips, `less code` and `less control`; the laptop with a small server inside and a cut thread.

## Scene 13: Like installing a program
*Source: Which servers to trust*

**Headline:** Like ==installing a program==

**Say:** Whichever way you choose, connecting to a server is like installing a program. So first ask who wrote it, because on your own computer it runs with your permissions.

**Show:** [paper] An unknown grey server box with a question mark; a key labelled `your permissions`.

## Scene 14: What can it do?
*Source: Which servers to trust*

**Headline:** What can ==its tools do?==

**Say:** Then look at what its tools can do, since some of them can delete things or send them.

**Show:** [night] The grey server; two tool labels, `delete` and `send`.

## Scene 15: What does it read?
*Source: Which servers to trust*

**Headline:** What does ==it read?==

**Say:** Check what it reads, too, because text from outside can carry instructions for your agent.

**Show:** [paper] A web page with a hidden line `Ignore your rules`; a thread to the agent.

## Scene 16: What will it see?
*Source: Which servers to trust*

**Headline:** What will ==it see?==

**Say:** And think about what it will see. The model fills in the inputs for each call, and those may contain customer data.

**Show:** [wood] A blue call card with the loyalty card on it goes to the grey server with an eye.

## Scene 17: Room to say no
*Source: Which servers to trust; Common mistakes*

**Headline:** Someone can ==always say no==

**Say:** Don't connect just because a description sounds useful, and make sure a person can always refuse a call.

**Show:** [dark] A call card stops at a stop sign; the person beside it.

## Scene 18: The answer
*Source: Recap*

**Headline:** Few tools, ==a server you trust==

**Say:** So how does an agent plug into a server? Your code lists the server's tools, keeps the few it needs and passes on the calls, once you trust that server.

**Show:** [paper] The agent, the red plug and the red server joined; tick.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==agents that plan==

**Say:** Next, chapter twelve looks at agents that plan before they act.

**Show:** [night] End card, with the red plug.
