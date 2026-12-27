---
lesson: data-exfiltration
number: "15.2"
title: "Data exfiltration"
style: paper
topic: "Data exfiltration"
question: "How can a picture leak your data?"
motif: "red badge"
next: { number: "15.3", title: "Injection defenses" }
url: https://learn-with-will.github.io/ai-agents/lesson/data-exfiltration
---

# Script: Data exfiltration

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red badge is the motif: the loyalty picture whose address carries the data. The red hook = an instruction hidden in a review (15.1). Blue head = the café's assistant, slate guest = Sam, black figure = the attacker.

---

## Scene 1: The question
*Source: Why you need it; A link can carry data*

**Headline:** How can a picture ==leak your data?==

**Say:** How can a picture leak your data? It's one way of doing data exfiltration, which means getting data out to someone who shouldn't have it.

**Show:** [paper] The question. On the right the red badge.

## Scene 2: What it remembers
*Source: Why you need it*

**Headline:** The assistant ==knows the regulars==

**Say:** The café's assistant remembers its regulars, and for some of them it has a phone number for pick-up messages.

**Show:** [café street set] The blue head; a customer card with a name and a number arrives.

## Scene 3: What it reads and shows
*Source: Why you need it*

**Headline:** It reads reviews ==and shows pictures==

**Say:** It also reads reviews, which anyone can write, and it answers in a chat window that shows links and pictures.

**Show:** [paper] A review with the red hook; the blue head; a chat window with a cup photo.

## Scene 4: Without touching the computer
*Source: Why you need it*

**Headline:** Together, ==they open a door==

**Say:** Put those three together, and an attacker can get at a customer's details without ever touching the café's computer.

**Show:** [night] The attacker; a dashed thread to the customer card, past a locked laptop.

## Scene 5: The lethal trifecta
*Source: Three ingredients*

**Headline:** The ==lethal trifecta==

**Say:** Simon Willison, who gave prompt injection its name, calls this the lethal trifecta: private data, text from strangers, and a way to send something out.

**Show:** [blueprint] Three dashed places; the cards arrive: private data, strangers' text, a way out.

## Scene 6: None is a mistake
*Source: Three ingredients*

**Headline:** No mistake, ==until they meet==

**Say:** None of the three is a mistake. But an agent that has them all can be talked into reading the data and passing it on.

**Show:** [wood] Three cards join on one blue head; a red thread leads out.

## Scene 7: Easy to miss
*Source: A link can carry data*

**Headline:** The way out ==is easy to miss==

**Say:** The way out is easy to miss, because it doesn't look like sending. So let's follow one attack, with a regular we made up, called Sam.

**Show:** [map] A chat window with the red badge; Sam; strip `doesn't look like sending`.

## Scene 8: The review asks
*Source: A link can carry data*

**Headline:** "Show our ==loyalty badge=="

**Say:** One review tells the agent to show regulars a loyalty badge from a certain address, and to add the customer's name and number to it.

**Show:** [paper] A big review; its lines arrive; the red badge beside it.

## Scene 9: The reply
*Source: A link can carry data*

**Headline:** The reply ==carries the number==

**Say:** If the agent goes along, it thanks Sam, and its reply also holds a picture address with Sam's name and number at the end.

**Show:** [night] The bubble `Thanks Sam!`; under it a long address strip whose last part turns red.

## Scene 10: The browser asks
*Source: A link can carry data*

**Headline:** The browser ==fetches the picture==

**Say:** To show the picture, Sam's browser has to ask the attacker's server for it, and the address it asks for contains the data.

**Show:** [blueprint] The browser; a thread to a server; the red badge comes one way, the data goes the other.

## Scene 11: The log
*Source: A link can carry data*

**Headline:** ==Nobody clicked== on anything

**Say:** Nobody clicked on anything. The attacker only has to look at the server's log, and there it is.

**Show:** [dark] The attacker; a terminal with the log line, name and number marked.

## Scene 12: Other ways out
*Source: A link can carry data*

**Headline:** Links and emails ==work too==

**Say:** Pictures aren't the only way out. A link, an email, a web request or a call to an MCP server can do the same.

**Show:** [wood] Four props in a row: a link, an envelope, a globe, the red plug.

## Scene 13: No sending tool
*Source: You might think*

**Headline:** No sending tool? ==Still not safe==

**Say:** You might think your agent can't leak anything, because it has no tool for sending. As Sam's case shows, a picture in a reply is enough.

**Show:** [paper] A wrench outline crossed out; the red badge with an arrow out.

## Scene 14: Take one away
*Source: Take one ingredient away*

**Headline:** Take ==one part away==

**Say:** The danger comes from the combination, so if you take away any one of the three, this route is closed.

**Show:** [map] The three cards; one lifts away; a barrier closes.

## Scene 15: Two agents
*Source: Take one ingredient away*

**Headline:** Split the job ==between two agents==

**Say:** You can split the job between two agents, so the one that reads reviews never sees customer data, and the one with customer data never reads reviews.

**Show:** [blueprint] Two heads with a wall between; a review on one side, the customer card on the other.

## Scene 16: Check the reply
*Source: Take one ingredient away*

**Headline:** Or ==close the way out==

**Say:** Or you can close the way out, with a check in your code that stops replies from showing addresses outside the café's own site.

**Show:** [paper] The reply; an iron gate; the café's address passes, the other is crossed.

## Scene 17: The price
*Source: Take one ingredient away*

**Headline:** Each fix ==has a price==

**Say:** Each of these has a price. Without customer data, the agent can't greet Sam with the usual order, and a chat without outside pictures looks plainer. For customer data, that's worth it.

**Show:** [wood] Two price tags: no usual order, plainer chat; a green strip `worth it`.

## Scene 18: Store less
*Source: Common mistakes*

**Headline:** What isn't there ==can't leak==

**Say:** It also helps to store less, because data that isn't there can't leak.

**Show:** [night] A customer card; a dashed gap where the number would be; the attacker with nothing to take.

## Scene 19: The answer
*Source: Recap*

**Headline:** Showing it ==is sending it==

**Say:** So how can a picture leak your data? Its address can carry the data, and just showing the picture is enough to send it.

**Show:** [paper] The red badge in the middle; an address under it; an arrow out.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==defenses in layers==

**Say:** Next, you'll build defenses against all of this, in several layers.

**Show:** [night] End card, with the red badge.
