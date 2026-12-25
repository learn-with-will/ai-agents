---
lesson: the-model-context-protocol
number: "11.1"
title: "The Model Context Protocol"
style: paper
topic: "Model Context Protocol"
question: "Why write the same tool three times?"
motif: "red plug"
next: { number: "11.2", title: "MCP servers" }
url: https://learn-with-will.github.io/ai-agents/lesson/the-model-context-protocol
---

# Script: The Model Context Protocol

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red plug is the motif: MCP, one connector for every application. The red box with pastries in its window is the café's inventory server.

---

## Scene 1: The question
*Source: Why you need it; goal*

**Headline:** Why write the same tool ==three times?==

**Say:** Why write the same tool three times? With the Model Context Protocol, you only write it once.

**Show:** [paper] The question. On the right the red plug.

## Scene 2: The assistant
*Source: Why you need it*

**Headline:** Who wants to know ==the stock?==

**Say:** Say three programs want to know how much stock a café has. One is the order assistant, which checks before it orders.

**Show:** [café street set] A half-empty tray of croissants, strip `how many left?`; the order assistant's window arrives.

## Scene 3: The owner and the developer
*Source: Why you need it*

**Headline:** A chat app ==and an editor==

**Say:** The owner would like to ask about it in a chat app, and the developer who looks after the café's code wants to see it in the editor.

**Show:** [wood] The owner with a phone; the developer with a laptop.

## Scene 4: Three versions
*Source: Why you need it*

**Headline:** One tool, ==written three times==

**Say:** So far, each of those programs needs its own version of the stock tool, written the way that program expects.

**Show:** [paper] Three app cards in a row, a different wrench under each; strip `3 versions`.

## Scene 5: An open standard
*Source: definition of MCP*

**Headline:** An open standard ==for tools and data==

**Say:** The Model Context Protocol, or MCP for short, deals with that. It's an open standard for how AI applications find and use tools and data that other programs offer.

**Show:** [night] The red plug in the middle; `AI application` on the left, `tools and data` on the right.

## Scene 6: Write it once
*Source: Why you need it*

**Headline:** Write it once, ==as a small server==

**Say:** So now you write the stock tool once, as a small server, and every application that speaks the protocol can use it.

**Show:** [blueprint] The inventory server on the right; three threads run to the three apps.

## Scene 7: One connector
*Source: Why you need it*

**Headline:** One connector, ==many devices==

**Say:** The people behind it compare it to USB-C, one connector for many devices.

**Show:** [wood] The red plug; a laptop, a phone and a tablet arrive round it.

## Scene 8: The host
*Source: Hosts, clients and servers*

**Headline:** The host ==has the model==

**Say:** The application with the model is called the host, and it could be a chat app, an editor or your own agent.

**Show:** [paper] A big window named `host` with the model inside; strips for the three examples.

## Scene 9: Client and server
*Source: Hosts, clients and servers*

**Headline:** One client ==for each server==

**Say:** The server is the program that offers the stock. To reach it, the host uses a client, one for each server it's connected to.

**Show:** [blueprint] The host with a client inside, a thread to the inventory server; a second client and server arrive.

## Scene 10: Which tools?
*Source: Hosts, clients and servers (sequence)*

**Headline:** First, ==which tools are there?==

**Say:** So when the owner asks the chat app about croissants, the client finds out which tools the server has, and the host gives that list to the model.

**Show:** [map] Owner's bubble; the client asks the server; a card with two tool names; the model.

## Scene 11: The call
*Source: Hosts, clients and servers (sequence)*

**Headline:** The client ==passes the call on==

**Say:** The model asks for a stock check on croissants, and the client passes that call on to the server.

**Show:** [paper] The model, a blue call card, the client, the server.

## Scene 12: The result
*Source: Hosts, clients and servers (sequence)*

**Headline:** Back as ==an ordinary tool result==

**Say:** The server says there are twelve left, and that goes back to the model as a tool result.

**Show:** [wood] A tray of 12 croissants beside the server; a green result card travels to the model.

## Scene 13: What the model sees
*Source: You might think / Actually*

**Headline:** For the model, ==nothing changes==

**Say:** You might think MCP is a new way for a model to use tools. For the model nothing changes, because it still sees a name, a description and inputs.

**Show:** [half dark, half paper] Myth struck on the left; on the right the model and a tool card with three rows.

## Scene 14: Three things on offer
*Source: Tools, resources and prompts*

**Headline:** Three things ==a server can offer==

**Say:** Besides tools, a server can offer data, like today's menu, for the application to read, and ready-made prompts for a person to choose.

**Show:** [paper] Three rows: tools and the model, data and the app, prompts and a person.

## Scene 15: Same computer
*Source: Two ways to connect*

**Headline:** On one computer, ==no network==

**Say:** How the two connect depends on where the server is. If it's on the same computer, the client starts it as a program and talks to it without any network.

**Show:** [blueprint] One laptop outline holding both client and server, joined by a short thread; strip `no network`.

## Scene 16: Over a network
*Source: Two ways to connect*

**Headline:** Somewhere else, ==over HTTP==

**Say:** If it's somewhere on a network, they talk over HTTP, and many clients can use the same server.

**Show:** [map] The server in the middle of the map; laptops around it, threads arriving.

## Scene 17: When a function is enough
*Source: When you need it*

**Headline:** Only your agent? ==Use a function==

**Say:** If only your own agent will ever check the stock, though, you don't need any of this. A plain function is simpler.

**Show:** [paper] One agent and one wrench, tick; a dashed empty place `no server needed` beside it.

## Scene 18: Careful what you connect
*Source: Common mistakes*

**Headline:** Don't connect to ==just any server==

**Say:** And don't connect to just any server you find, because it gets to see what the model sends, and its answers go into your agent's context.

**Show:** [dark] An unknown server with a question mark; one thread out, `what the model sends`; one thread in, `its answers`.

## Scene 19: The answer
*Source: Recap*

**Headline:** Once, ==for every application==

**Say:** So why write the same tool three times? You don't have to, because an MCP server is written once, and any application that speaks MCP can use it.

**Show:** [paper] The inventory server with the red plug going in; three apps ticked.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the café's inventory server==

**Say:** Next, lesson eleven point two builds the café's inventory server.

**Show:** [night] End card, with the red plug.
