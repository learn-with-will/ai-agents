---
lesson: self-correction
number: "12.4"
title: "Self-correction"
style: paper
topic: "Self-correction"
question: "Can an agent check its own work?"
motif: "red calculator"
next: { number: "12.5", title: "An agent that goes in circles" }
url: https://learn-with-will.github.io/ai-agents/lesson/self-correction
---

# Script: Self-correction

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red calculator is the motif: a check done in code. Green wrap = vegan main, yellow glass = lemonade. Blue card = tool call, green card = result.

---

## Scene 1: The question
*Source: goal; Recap*

**Headline:** Can an agent ==check its own work?==

**Say:** Can an agent check its own work? That's called self-correction, and it goes better when there's something real to check against.

**Show:** [paper] The question. On the right the red calculator.

## Scene 2: Lunch for twenty
*Source: Why you need it*

**Headline:** Lunch for twenty, ==four of them vegan==

**Say:** A customer wants lunch for twenty on Friday, four of them vegan, with a main and a lemonade each. The agent picks the items and adds up the price.

**Show:** [café street set] The guest and a bubble; `20 people`, `4 vegan`; the model with a quote.

## Scene 3: A slip in the sum
*Source: Why you need it*

**Headline:** One slip ==costs 22 euros==

**Say:** Models are good at choosing items but can slip in arithmetic. The order costs a hundred and seventy-two euros, so if the quote says a hundred and fifty, the café loses twenty-two.

**Show:** [dark] Two price tags, € 172 and € 150; a thread between them; a strip `22 lost`.

## Scene 4: Check your work
*Source: Why you need it*

**Headline:** "Check your work" ==helps less==

**Say:** The obvious fix is to tell the model to check its work, and that helps less than you'd hope.

**Show:** [wood] A memo `Check your work.`; the model; a small tick that fades.

## Scene 5: Nothing new
*Source: Asking the model isn't a check*

**Headline:** Right answers ==turned wrong==

**Say:** In 2023, researchers asked models to review their own answers without giving them anything new. They struggled, and sometimes changed a right answer to a wrong one.

**Show:** [paper] An answer card with a tick goes through the model and comes out with a cross.

## Scene 6: A failed test
*Source: Asking the model isn't a check*

**Headline:** Real feedback ==helped==

**Say:** Another paper from that year got better results. Its agents could learn from what happened in the task, such as a failed test, before they tried again.

**Show:** [night] A failed test card goes to the model; its second try gets a tick.

## Scene 7: Something it didn't know
*Source: Asking the model isn't a check*

**Headline:** Tell it ==something new==

**Say:** Newer models may do better, but the idea still makes sense. Feedback works best when it contains something the model didn't know.

**Show:** [map] The model; an envelope with a fact arrives.

## Scene 8: Are you sure?
*Source: Asking the model isn't a check*

**Headline:** A wrong total ==is a fact==

**Say:** Asking "are you sure?" adds nothing, while a total that doesn't add up is a fact the model can use.

**Show:** [halves] Left, dark: a bubble `Are you sure?`. Right, paper: the red calculator with a different total.

## Scene 9: Let code check
*Source: Check it in code*

**Headline:** Let ==your code== check

**Say:** And your code can find facts like that. It can check exactly whether there's enough stock, whether every guest gets a main, and whether the total is right.

**Show:** [blueprint] The laptop; a checklist: stock, mains, total, each on its words.

## Scene 10: A wrong quote
*Source: Try it*

**Headline:** It found ==both mistakes==

**Say:** We gave ours a wrong quote with nine vegan wraps in it. The check replied that there were only six on Friday, and that the total was wrong too.

**Show:** [paper] The quote card with 9 wraps; the red calculator; the green reply with both problems.

## Scene 11: Say what's right
*Source: Check it in code; Common mistakes*

**Headline:** Say ==what would be right==

**Say:** It also gave the correct total. A useful check says what is wrong and, where it can, what would be right.

**Show:** [wood] Two reply cards: `wrong.` crossed, `124.50, not 120.00` ticked.

## Scene 12: The check as a tool
*Source: The check as a tool*

**Headline:** No quote ==without a pass==

**Say:** The agent gets this check as a tool, with a rule: show the customer only a quote that has passed, and if there are problems, fix them and check again.

**Show:** [night] The model, the red calculator and the guest; the quote loops back once, then goes through.

## Scene 13: What happened
*Source: Try it*

**Headline:** The second try ==was right==

**Say:** When we ran it, the first call failed because the model had invented some of the inputs. The error told it which one was wrong, and the second call went through.

**Show:** [map] Two blue calls one after the other; a cross with an error card, then a tick with € 172.

## Scene 14: Two fixes, then a person
*Source: The check as a tool*

**Headline:** Two fixes, ==then a person==

**Say:** You need a limit as well, or an agent that can't pass might keep trying. After two fixes, ours says a member of staff will confirm the price.

**Show:** [paper] Two tries, a stop sign, the staff member.

## Scene 15: Stricter
*Source: Try it*

**Headline:** Or run it ==on every quote==

**Say:** For a stricter design, let your code run the check on every quote before the customer sees it. Then you don't rely on the model to call it.

**Show:** [blueprint] Quotes in a row pass the laptop with the calculator; the guest behind a barrier that lifts.

## Scene 16: What code can't check
*Source: What code can't check*

**Headline:** Some things ==don't add up==

**Say:** Some qualities can't be calculated, such as whether a reply sounds friendly. For those, a second model call with clear criteria can help.

**Show:** [wood] A reply bubble on the kitchen scale; a second, green model with a criteria card.

## Scene 17: The answer
*Source: Recap*

**Headline:** Yes, with ==something real to check==

**Say:** So can an agent check its own work? Yes, as long as the feedback comes from outside, like a wrong total or too little stock.

**Show:** [paper] The model with the red calculator; two green cards; tick.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==going in circles==

**Say:** Next, we'll deal with an agent that goes in circles.

**Show:** [night] End card, with the red calculator.
