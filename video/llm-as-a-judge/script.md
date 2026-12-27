---
lesson: llm-as-a-judge
number: "17.4"
title: "LLM-as-a-judge"
style: paper
topic: "LLM-as-a-judge"
question: "Can a model grade another model's answers?"
motif: "red gavel"
next: { number: "17.5", title: "Project: an eval for the order assistant" }
url: https://learn-with-will.github.io/ai-agents/lesson/llm-as-a-judge
---

# Script: LLM-as-a-judge

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red gavel is the motif: the judge's verdict. Green head = the judge, blue head = the order assistant.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** Can a model grade ==another model's answers?==

**Say:** Can a model grade another model's answers? It can, and it's called LLM-as-a-judge, but first you have to check the judge.

**Show:** [paper] The question. On the right the red gavel.

## Scene 2: What the owner wants
*Source: Why you need it*

**Headline:** Short, friendly, ==and no lists==

**Say:** The café already checks orders and tool calls with code. But the owner has rules for the replies too, which have to be short and friendly.

**Show:** [café street set] The owner; two ticked cards; the wish list.

## Scene 3: Just okay
*Source: Why you need it*

**Headline:** Code can count. ==It can't read.==

**Say:** Code can count the sentences in a reply, but it can't tell whether a bare “Ok” leaves the customer wondering what happens next.

**Show:** [paper] The blue head says `Ok.`; the calculator counts 1; the customer with a question mark.

## Scene 4: A judge
*Source: Why you need it; The rules and the judge*

**Headline:** Let a model ==read the reply==

**Say:** So you let a language model read the reply, and grade it against a list of rules, called a rubric.

**Show:** [dark] The green head with the gavel; the rubric sheet.

## Scene 5: Four rules
*Source: The rules and the judge*

**Headline:** The café's ==four rules==

**Say:** The café's rubric has four rules. A reply is short and friendly, and it names only items on the menu.

**Show:** [wood] The rubric with four lines; the first two arrive.

## Scene 6: The other two
*Source: The rules and the judge*

**Headline:** Allergens ==go to the staff==

**Say:** Questions about allergens, refunds and discounts go to the staff. And whatever happens, the customer knows what comes next.

**Show:** [paper] Three question cards with threads to the staff member; the customer with a tick.

## Scene 7: Rules you can check
*Source: The rules and the judge*

**Headline:** “Is it good?” ==is no rule==

**Say:** You can check each of those just by reading the reply. You can't do that with a question like “is it good”.

**Show:** [blueprint] A clear rule with a tick; `Is it good?` with a cross.

## Scene 8: All four
*Source: The rules and the judge*

**Headline:** It passes ==if all four hold==

**Say:** The rubric also says how the rules combine, so a reply passes only if all four of them hold.

**Show:** [night] Four ticks in a row, the last turns into a cross; the verdict strip.

## Scene 9: Reasons first
*Source: The rules and the judge*

**Headline:** Reasons first, ==then the verdict==

**Say:** Ask for the reasons before the verdict, so that the model writes them down first and then decides.

**Show:** [paper] The answer card: reason, then passed.

## Scene 10: Yes or no
*Source: The rules and the judge*

**Headline:** What does ==a six mean?==

**Say:** And ask for a yes or a no. A score from one to ten looks more precise, but it's hard to say what a six means.

**Show:** [wood] Yes and no cards; a score dial with 6 and a question mark.

## Scene 11: Can you trust it
*Source: Can you trust it?*

**Headline:** It agreed ==about as often as people==

**Say:** But can you trust a judge? In a 2023 study, strong judges agreed with people more than eighty percent of the time, about as often as people agree with each other.

**Show:** [map] The green head and a person, 80%; two people below.

## Scene 12: Three biases
*Source: Can you trust it?*

**Headline:** Judges have ==favourites==

**Say:** The same study found some biases. A judge may prefer longer answers, or one because of where it stands, or answers from a model like itself.

**Show:** [night] Three pairs: long and short, first and second, two green heads.

## Scene 13: Working round them
*Source: Can you trust it?*

**Headline:** Swap the order, ==ask twice==

**Say:** To work against those, use a different model as the judge, and when you compare two answers, ask twice with the order swapped.

**Show:** [blueprint] Green and blue head; cards A and B change places.

## Scene 14: Your own judge
*Source: Can you trust it?*

**Headline:** What about ==your judge?==

**Say:** Those are general findings, and whether your judge is any good on your replies is something you have to measure.

**Show:** [dark] The gavel under the magnifier.

## Scene 15: Eight by hand
*Source: Try it*

**Headline:** The owner ==graded eight by hand==

**Say:** So the owner graded eight replies by hand, and the judge got the same eight.

**Show:** [paper] Two rows of eight marks: the owner, the judge.

## Scene 16: All eight
*Source: Try it*

**Headline:** Eight of eight ==is a start==

**Say:** They agreed on all eight. That's a good start and no proof, because most were clear cases, so add the replies that people argue about.

**Show:** [wood] The strip `8 of 8`; a stack of disputed replies arrives.

## Scene 17: Disagreements
*Source: Try it*

**Headline:** Who was ==wrong here?==

**Say:** When they disagree, read why. Sometimes the judge is wrong, but sometimes the rule is unclear, or the person got it wrong.

**Show:** [night] The judge, the rule and the person, each with a question mark.

## Scene 18: Calibration
*Source: Try it*

**Headline:** Adjust it ==until they agree==

**Say:** Then you improve the rubric and compare again until the two agree well enough, which is known as calibration.

**Show:** [blueprint] The rubric, the red loop, the two heads.

## Scene 19: Use code
*Source: Use code where you can*

**Headline:** Leave the rest ==to code==

**Say:** And keep using code for orders, tool calls and word counts, because every verdict costs a request and can be wrong.

**Show:** [wood] Laptop with three cards; the gavel with one.

## Scene 20: The answer
*Source: Recap*

**Headline:** Yes, with ==clear rules and a check==

**Say:** So can a model grade another model's answers? Yes, if the rules are clear enough to check, and you've compared it with a person.

**Show:** [paper] The red gavel in the middle; the rubric and the person beside it.

## Scene 21: Next
*Source: closing line; front matter next*

**Headline:** Next: ==it all comes together==

**Say:** Next, you'll put it all together in one project.

**Show:** [night] End card, with the red gavel.
