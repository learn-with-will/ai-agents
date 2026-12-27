---
lesson: production-monitoring
number: "18.3"
title: "Production monitoring"
style: paper
topic: "Production monitoring"
question: "How do you know your agent is healthy?"
motif: "heart monitor"
next: { number: "19.1", title: "Agent costs" }
url: https://learn-with-will.github.io/ai-agents/lesson/production-monitoring
---

# Script: Production monitoring

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the heart monitor is the motif: a few numbers over all runs. Receipts = traces (18.1), the red card box = the test set (17.2).

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** How do you know your agent ==is healthy?==

**Say:** How do you know your agent is healthy? With production monitoring, you watch a few numbers over all of its runs, so that you notice when they change.

**Show:** [paper] The question. On the right the heart monitor with a red pulse.

## Scene 2: Nobody complains
*Source: Why you need it*

**Headline:** Most problems ==stay quiet==

**Say:** The café's order assistant now serves a few hundred customers a day, and most of its problems never lead to a complaint.

**Show:** [café street set] A queue of customers; the blue head.

## Scene 3: They just leave
*Source: Why you need it*

**Headline:** The third time, ==they leave==

**Say:** Someone who reads "please ask the staff" for the third time just leaves. And if every order suddenly needs one more step, you only notice it on the bill.

**Show:** [night] The bubble three times, a dashed place where the customer was; the bill.

## Scene 4: Unfinished tasks
*Source: What to watch*

**Headline:** Watch ==what wasn't finished==

**Say:** So what should you watch? Start with the tasks that weren't finished, because more of those means more customers who don't get help.

**Show:** [paper] A row of dots, two of them red; strip `not finished`.

## Scene 5: Requests and tokens
*Source: What to watch*

**Headline:** More requests, ==more detours==

**Say:** If the requests per task climb, the agent is taking detours, and if the tokens per task climb, your costs go up.

**Show:** [blueprint] A winding thread between two points; a growing stack of coins.

## Scene 6: Time and tools
*Source: What to watch*

**Headline:** Slow tasks, ==failed tools==

**Say:** The slowest tasks show you where customers wait too long, and failed tool calls tell you that a tool is broken or used wrongly.

**Show:** [wood] The stopwatch; the wrench with a cross.

## Scene 7: From the traces
*Source: What to watch*

**Headline:** All five come ==from your traces==

**Say:** You can calculate all five numbers from the traces you already have.

**Show:** [night] Three receipts, a thread to the heart monitor.

## Scene 8: Five customers
*Source: Try it*

**Headline:** Five customers, ==three steps each==

**Say:** For a test, we sent five customers to the assistant and allowed it only three steps each.

**Show:** [paper] Five customers in a row; the stop sign with `3 steps`.

## Scene 9: Two of five
*Source: Try it*

**Headline:** 2 of 5 ==didn't finish==

**Say:** Two of those five tasks didn't finish. The number can't tell you why, but it does tell you where to look.

**Show:** [dark] Five dots, two red; the magnifier.

## Scene 10: Three steps
*Source: Try it*

**Headline:** Menu, stock, order, ==stop==

**Say:** In both, the agent used its three steps to read the menu, check the stock and place the order.

**Show:** [blueprint] Three step cards in a row; the stop sign behind the third.

## Scene 11: No step left
*Source: Try it*

**Headline:** Ordered, but ==never told==

**Say:** No step was left for the reply. So the order was in the till, but the customer was told that a member of staff would help.

**Show:** [wood] The till with the order; the bubble `Please ask the staff.`

## Scene 12: Read a sample
*Source: Read some conversations*

**Headline:** Somebody has to ==read some==

**Say:** Numbers don't show that the assistant has become rude, so somebody has to read a few conversations at random, and every one that wasn't finished.

**Show:** [paper] The staff member with chat cards; one has a red dot.

## Scene 13: Finished isn't correct
*Source: Read some conversations*

**Headline:** Finished ==isn't correct==

**Say:** You might think that a finished task is a correct one. But a confident wrong answer counts as finished too, so you still need your evals.

**Show:** [night] A reply with a green tick for finished and a red cross for correct.

## Scene 14: What you store
*Source: Privacy*

**Headline:** All the numbers, ==some texts==

**Say:** To read conversations, you have to store them, and they contain what people wrote. So keep the numbers for every run, and the texts only for a sample.

**Show:** [blueprint] A full drawer of numbers, and a thin folder of texts.

## Scene 15: Delete them
*Source: Privacy*

**Headline:** Delete texts, ==no names in ids==

**Say:** Delete the texts after a time that you've set, and let only a few people see them. Don't put names or email addresses into a task's ID either.

**Show:** [paper] A calendar sheet, the padlock; an id card with the name struck out.

## Scene 16: Alerts
*Source: Alerts*

**Headline:** One is no news, ==twice is==

**Say:** Then there are alerts. One unfinished task isn't news, but twice as many as usual within an hour is.

**Show:** [dark] One red dot, then a bar next to one of double height.

## Scene 17: Rates
*Source: Alerts*

**Headline:** Compare ==with last week==

**Say:** So set alerts on rates, compare them with the same time last week, and send them to somebody who can act.

**Show:** [map] Two pulse lines, last week and today; the staff member with a phone.

## Scene 18: Your own change
*Source: Alerts*

**Headline:** Usually, ==you changed something==

**Say:** And when a number suddenly jumps, the most common reason is a change that you made. So record the agent's version with every task.

**Show:** [wood] The instructions with a marked line; a tag with the version on the receipt.

## Scene 19: The answer
*Source: Recap*

**Headline:** Watch the numbers, ==read some chats==

**Say:** So how do you know your agent is healthy? You watch a few numbers over all the runs, and you read some of the conversations yourself.

**Show:** [paper] The heart monitor in the middle; strips `the numbers` and `some chats`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the bill==

**Say:** Next, you'll take a closer look at the bill.

**Show:** [night] End card, with the heart monitor.
