---
lesson: mcp-servers
number: "11.2"
title: "MCP servers"
style: paper
topic: "MCP servers"
question: "How do you build an MCP server?"
motif: "red server"
next: { number: "11.3", title: "MCP clients" }
url: https://learn-with-will.github.io/ai-agents/lesson/mcp-servers
---

# Script: MCP servers

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red server is the motif: the café's inventory server, a red box with pastries in its window (from 11.1). The red plug is MCP. The laptop is your code.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** How do you build ==an MCP server?==

**Say:** How do you build an MCP server? MCP servers can be small, and the café's fits in one Python file.

**Show:** [paper] The question. On the right the red server.

## Scene 2: Only once
*Source: Why you need it*

**Headline:** The stock tool, ==written only once==

**Say:** The café wants to write its stock tool only once, and this file is where it will live.

**Show:** [café street set] The laptop with the file; the wrench goes in.

## Scene 3: Name it
*Source: The server; Using it in an application*

**Headline:** Create a server, ==give it a name==

**Say:** You create a server with the official Python package and give it a name, which here is cafe inventory.

**Show:** [blueprint] A package box; an empty server comes out of it and gets the name plate.

## Scene 4: A function
*Source: The server (part 1)*

**Headline:** Start with ==an ordinary function==

**Say:** Then you write an ordinary function. This one takes a menu item and says how many portions are left today.

**Show:** [paper] `croissant` goes into a laptop, `12 left` comes out.

## Scene 5: One line above it
*Source: The server (part 1)*

**Headline:** One line ==makes it a tool==

**Say:** One extra line above the function turns it into a tool. The package takes the function's name, description and types, and builds the tool definition from those.

**Show:** [wood] A code card of three lines, the first marked; a tool label fills in: name, description, types.

## Scene 6: Describe the inputs
*Source: The server (part 1)*

**Headline:** Describe ==each input, too==

**Say:** The inputs have descriptions of their own. When we wrote those into the function's main description instead, the schema ended up with none.

**Show:** [paper] Two cards: `item` with its description, tick; `item` with an empty dashed place, cross.

## Scene 7: A tool that changes things
*Source: The server (part 2)*

**Headline:** This one ==changes the stock==

**Say:** The second tool records a delivery, so it changes the stock. That's why its description says it's for staff only.

**Show:** [map] A tray of croissants fills up; the tool label `record delivery`, `staff only` marked.

## Scene 8: Check the input
*Source: The server (part 2)*

**Headline:** Check the input ==before you change anything==

**Say:** It also checks what it's given. An item that isn't on the menu, or a quantity below one, only gets a message back.

**Show:** [night] `mocha` and `less than 1` stop at a barrier before the red server; a message comes back.

## Scene 9: Only a hint
*Source: The server (part 1); Common mistakes*

**Headline:** Read only is ==just a hint==

**Say:** You can mark a tool as read only, as we did for the stock check. But that's only a hint, and what counts is what the function does.

**Show:** [paper] A tool label `read only`; a magnifier over the laptop.

## Scene 10: A menu and a prompt
*Source: The server (part 3)*

**Headline:** Also inside: ==a menu and a prompt==

**Say:** The server offers two more things. An application can read today's menu from it, and a person can pick a ready-made prompt that lists whatever is running low.

**Show:** [wood] The red server in the middle; the menu goes to an app on the left, the prompt to a person on the right.

## Scene 11: Test it without a model
*Source: Try it*

**Headline:** Test it ==without a model==

**Say:** Now you can test it, even without a model. The package includes a client, so a short script can start the server and ask what it has.

**Show:** [blueprint] The laptop with the plug reaches the red server; a crossed out model.

## Scene 12: What came back
*Source: Try it*

**Headline:** Twelve croissants, ==no mocha==

**Say:** When we asked ours about croissants, it said twelve were left. For a mocha, it told us that isn't on the menu and listed what is.

**Show:** [paper] Two rows: `croissant` and a green `12 left`; `mocha` and a green list of items.

## Scene 13: Where it talks
*Source: Never print to standard output*

**Headline:** They talk through ==standard output==

**Say:** There's one trap, though. On the same computer, the server talks to its client through standard output, which is also where a normal print goes.

**Show:** [dark] The server and the client joined by a thread `standard output`; a slip `print` drops towards it.

## Scene 14: A stray line
*Source: Never print to standard output*

**Headline:** A stray line ==breaks in==

**Say:** So a stray print lands in the middle of their conversation. When we tried it, the client reported a message it couldn't read.

**Show:** [paper] A row of tidy message cards with a red `checking stock...` slip among them; the client with a question mark.

## Scene 15: Logs go elsewhere
*Source: Never print to standard output*

**Headline:** Send logs to ==standard error==

**Say:** Our call still got its result, but another client might stop. Anything you want to log should go to standard error, which is free for that.

**Show:** [night] Two lanes from the server: `standard output` to the client, `standard error` to a notebook `logs`.

## Scene 16: A copy each
*Source: Try it*

**Headline:** Every client ==starts its own copy==

**Say:** And remember that every client starts its own copy of the server, with its own stock in memory, so a real café would keep the stock in a shared database.

**Show:** [wood] Three red servers with different numbers; a database arrives under them, three threads.

## Scene 17: Any application
*Source: Using it in an application*

**Headline:** A name ==and a command==

**Say:** Once your server works, any host can use it. Each has its own way to add one, usually with a name and the command that starts it.

**Show:** [map] An app window; a card with `name` and `command`; the plug goes into the red server.

## Scene 18: The answer
*Source: Recap*

**Headline:** Ordinary functions, ==described well==

**Say:** So how do you build an MCP server? You write ordinary functions, describe them well, and let the package turn them into tools that any host can use.

**Show:** [paper] Laptop, tool label, then the red server with a tick.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==connect the café's own agent==

**Say:** Next, lesson eleven point three connects the café's own agent to it.

**Show:** [night] End card, with the red server.
