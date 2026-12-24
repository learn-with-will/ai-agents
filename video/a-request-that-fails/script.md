---
lesson: a-request-that-fails
number: "2.5"
title: "A request that fails"
style: paper
topic: "A request that fails"
question: "What do you do when a request fails?"
motif: "red error slip"
next: { number: "2.6", title: "Model adapters" }
url: https://learn-with-will.github.io/ai-agents/lesson/a-request-that-fails
---

# Script: A request that fails

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop, the provider is a server. The red error slip carries
the status code, and is the motif. The voice reads 401 as "four hundred one".

---

## Scene 1: The question
*Source: goal; What you see*

**Headline:** What do you do ==when a request fails?==

**Say:** What do you do when a request fails? A request that fails usually comes back with a number, and that number tells you where to look.

**Show:** [paper] The question. On the right the red error slip.

## Scene 2: The lunch rush
*Source: What you see*

**Headline:** Fine all morning, ==then the lunch rush==

**Say:** Say the café's assistant works all morning, and then in the middle of the lunch rush it stops answering and the terminal shows a long error.

**Show:** [café street set] The café; the model with a green tick; then a terminal window full of red lines.

## Scene 3: Read the status
*Source: What you see*

**Headline:** Read ==the status code== first

**Say:** When a request fails, the provider sends back a status code. Read that first, because each one has its usual cause.

**Show:** [dark] A server on the right sends the red error slip along a thread to the laptop; a ring of light on the number.

## Scene 4: 400
*Source: What you see (table); Why it happens (400)*

**Headline:** 400: ==the request== isn't accepted

**Say:** A 400 means something in the request isn't accepted, like a setting the model doesn't support. The message usually names the field.

**Show:** [paper] Slip `400`; an envelope with a request sheet, one line marked in yellow; note `the message names the field`.

## Scene 5: 401
*Source: What you see (table); Why it happens (401)*

**Headline:** 401: ==it's the key==

**Say:** A 401 is about your key. It's missing, wrong or expired, and often it just isn't set in the terminal you're using.

**Show:** [blueprint] Slip `401`; a key in dashed outline over an empty terminal window.

## Scene 6: 404
*Source: What you see (table); Why it happens (404)*

**Headline:** 404: ==the model's name==

**Say:** With a 404, look at the model's name. Either it's misspelled or that model has been retired, so compare it with the provider's list, letter by letter.

**Show:** [wood] Slip `404`; two name strips one above the other, the wrong letter marked; a magnifier.

## Scene 7: 429
*Source: What you see (table); Why it happens (429)*

**Headline:** 429: ==you hit a limit==

**Say:** A 429 means you reached a limit. If you sent too much in a short time, waiting helps.

**Show:** [paper] Slip `429`; envelopes pile up at a lowered barrier; a stopwatch, green strip `wait`.

## Scene 8: Empty credit
*Source: Why it happens (429); Recap*

**Headline:** No credit? ==Waiting won't help==

**Say:** But you can get the same number when your credit or quota has run out, and then no amount of waiting will help. So read the message as well.

**Show:** [night] Slip `429` again; a coin fades out; the stopwatch struck through; red strip `read the message`.

## Scene 9: 500 and above
*Source: What you see (table); Why it happens (500)*

**Headline:** 500 and up: ==their side==

**Say:** From 500 up, the problem is on the provider's side, and your own request may be fine.

**Show:** [map] Your laptop with a green tick on the left; the provider's server, down, on the right with slip `500`.

## Scene 10: No status
*Source: Why it happens (No status at all)*

**Headline:** No number? ==It never arrived==

**Say:** And if there's no status at all, the request never reached a server. Your connection is down, or Ollama isn't running.

**Show:** [dark] An envelope leaves the laptop on a dashed thread that stops half way; a dashed empty outline of a server.

## Scene 11: Packages retry
*Source: How to fix it (Let the package retry first)*

**Headline:** The package ==already tries again==

**Say:** Now, some of this gets fixed without you. The provider's package repeats a request that hit a limit or a server problem, waiting a little longer each time.

**Show:** [paper] A lane with envelopes; the gaps between them grow; strip `a little longer each time`.

## Scene 12: How often
*Source: How to fix it (table)*

**Headline:** Five tries, ==or three==

**Say:** When we tested the three packages with a server that always fails, one sent five requests before it gave up, and the others sent three.

**Show:** [wood] Three rows, `Gemini`, `OpenAI`, `Claude`, with 5, 3 and 3 envelopes; a downed server on the right.

## Scene 13: What isn't repeated
*Source: How to fix it*

**Headline:** 400, 401, 404: ==fix these yourself==

**Say:** So a short outage is often over before your code sees it. But a 400, a 401 or a 404 isn't retried, because the same request would only fail again.

**Show:** [half paper, half dark] Left: slips `429` and `500` with a green retry arrow. Right: slips `400`, `401`, `404`, red strip `yours to fix`.

## Scene 14: One plain line
*Source: How to fix it (Then explain what is left)*

**Headline:** A long error ==becomes one line==

**Say:** For those, a small helper in your code can turn the long error into one plain line for the café's log.

**Show:** [blueprint] A terminal of red lines, a thread through the laptop, and a log sheet with `404: compare the model name`.

## Scene 15: Half a sentence
*Source: What you see; Why it happens (A cut-off reply)*

**Headline:** One failure ==raises no error==

**Say:** There's one failure that raises no error at all. The assistant answers with half a sentence, because the reply reached a length limit and stopped.

**Show:** [paper] The model with a bubble `Your order will be ready at`, torn off; an empty place where the slip would be, note `no error`.

## Scene 16: Fix a cut-off
*Source: How to fix it (Handle a cut-off reply)*

**Headline:** Check how ==the reply ended==

**Say:** So check how a reply ended before you use its text. If it was cut off, raise the cap, lower the reasoning effort or ask for a shorter answer.

**Show:** [wood] A checklist-like row of three cards, one arriving on each fix.

## Scene 17: Practice
*Source: How to fix it (Practice with a harmless error)*

**Headline:** Cause one ==on purpose==

**Say:** You can practice on a harmless error. Misspell the name of a model, and you'll see a 404 for yourself.

**Show:** [night] A terminal: `model: qwen3:80b`, the wrong part marked; the red error slip `404` drops in.

## Scene 18: The answer
*Source: Recap*

**Headline:** Read the number, ==then fix the cause==

**Say:** So what do you do when a request fails? Read the status first. It points to the request, the key, the model name, a limit or the provider.

**Show:** [paper] The red error slip in the middle; five threads run to an envelope, a key, a name tag, a barrier and a server, one on each phrase.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==model adapters==

**Say:** Next, lesson 2.6 puts all the providers behind one small interface.

**Show:** [night] End card, with the red error slip.
