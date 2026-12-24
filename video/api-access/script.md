---
lesson: api-access
number: "2.1"
title: "API access"
style: paper
topic: "API access"
question: "How does your code get to a model?"
motif: "red key"
next: { number: "2.2", title: "Model requests" }
url: https://learn-with-will.github.io/ai-agents/lesson/api-access
---

# Script: API access

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red key is the motif. Providers are names on
paper, never logos.

---

## Scene 1: The question
*Source: goal; Why you need it; Keeping a key safe*

**Headline:** How does your code ==get to a model?==

**Say:** How does your code get to a model? You need API access, and with most providers that starts with a key.

**Show:** [paper] The question. On the right the red key.

## Scene 2: The café's program
*Source: Why you need it*

**Headline:** A program that ==calls a model==

**Say:** Corner Café's assistant is going to be a Python program that sends requests to a model, so first it needs a model it's allowed to call.

**Show:** [café street set] The café; the laptop, a thread, then the model behind a red strip `allowed?`.

## Scene 3: Two ways
*Source: Why you need it*

**Headline:** Hosted, or ==on your own computer==

**Say:** You can use one that a company hosts, with an account and a key, or run one on your own computer.

**Show:** [half night, half paper] Left: a server with the model, the red key, strip `hosted`. Right: a laptop with the model on its screen, strip `your computer`.

## Scene 4: Four options
*Source: Why you need it*

**Headline:** Four options, ==pick one==

**Say:** This course works with four options. You only need to pick one now, because later on you can switch between them with a single setting.

**Show:** [wood] Four cards: `Gemini`, `Ollama`, `OpenAI`, `Claude`; then a red pen circle round one of them.

## Scene 5: Gemini
*Source: Four options (Gemini)*

**Headline:** Gemini has ==a free tier==

**Say:** Two of them cost nothing to start. Gemini, which is Google's, has a free tier for some of its models, with limits.

**Show:** [paper] Slip `Gemini`, price tag `free tier`, note `some models, with limits`.

## Scene 6: The catch
*Source: Four options (Gemini)*

**Headline:** People ==may read it==

**Say:** But on that tier Google may use what you send to improve its products, and people may read it. So don't send customer data or anything private.

**Show:** [dark] An envelope on its way; an eye over it; then a customer file, struck through, red strip `nothing private`.

## Scene 7: Ollama
*Source: Four options (Ollama)*

**Headline:** Nothing you send ==leaves your computer==

**Say:** The other free one is Ollama, a program that runs open models on your own computer, so nothing you send ever leaves it.

**Show:** [blueprint] A big laptop with the model on its screen; an envelope goes in and stays inside a dashed fence; strip `stays here`.

## Scene 8: What it needs
*Source: Four options (Ollama)*

**Headline:** It wants ==a capable machine==

**Say:** It does want a capable machine. Without a good graphics card it still works, but slowly, and a model that size makes more mistakes than a large hosted one.

**Show:** [paper] A graphics card; a stopwatch, strip `slower`; a small model head beside a large one, strip `more mistakes` under the small one.

## Scene 9: Paid options
*Source: Four options (OpenAI and Claude)*

**Headline:** OpenAI and Claude ==charge by the token==

**Say:** OpenAI and Claude charge by the token. If you already pay for a chat subscription, that's separate.

**Show:** [wood] Slips `OpenAI` and `Claude` with coins dropping under both; then a phone with a chat, strip `separate`.

## Scene 10: The key
*Source: Four options (API key); Step 2*

**Headline:** A key is ==a long secret string==

**Say:** For any hosted model, you create an API key on the provider's website. It's a long secret string that lets a program use your account.

**Show:** [paper] A browser window with a button `Create key`; the red key drops out of it; a slip of dots and letters, note `long and secret`.

## Scene 11: Your money
*Source: Four options (API key)*

**Headline:** Anyone who has it ==spends your money==

**Say:** Which also means that anyone who gets hold of it can spend your money.

**Show:** [night] A dark figure holding the red key; coins fly to it.

## Scene 12: Not in the code
*Source: Keeping a key safe*

**Headline:** Keep it ==out of your code==

**Say:** So never write it in a Python file, because code gets shared and pushed to GitHub, and the key goes along with it.

**Show:** [paper] A code sheet with the red key on it; a thread to copies of the sheet, each with its own red key.

## Scene 13: The environment
*Source: Keeping a key safe; Step 2; Step 4; Common mistakes*

**Headline:** Put it in ==an environment variable==

**Say:** Put it in an environment variable, and the provider's package finds it by itself. Just run your code in the same terminal, because the setting doesn't carry over to another.

**Show:** [blueprint] A terminal window with the red key hanging in it and the code beside it, green tick; a second terminal, empty, red cross.

## Scene 14: One key each
*Source: Keeping a key safe*

**Headline:** One key ==for each project==

**Say:** Use a separate key for each project too, so you can delete one without breaking the others.

**Show:** [wood] Three folders of projects, each with a key on a tag; the middle key is struck out, the other two get green ticks.

## Scene 15: If it leaks
*Source: Keeping a key safe*

**Headline:** Leaked? ==Delete it, make another==

**Say:** And if a key leaks, delete it on the provider's website and create a new one. Removing it from your code isn't enough, because someone may already have copied it.

**Show:** [paper] The old key, struck through, then a new green key; below, two code sheets, the copy marked `already copied`.

## Scene 16: Spend limit
*Source: Step 3*

**Headline:** A bug can ==send far too many==

**Say:** If you're paying, set a monthly spend limit before you write any loop. An agent sends requests over and over, so one bug can send far more than you planned.

**Show:** [dark] A laptop; envelopes multiply across the frame; then a barrier comes down in front of the coins, strip `spend limit`.

## Scene 17: First call
*Source: Step 4*

**Headline:** Say hello ==to Corner Café==

**Say:** Now you can make your first call. Ask the model to say hello to Corner Café, and if a greeting comes back, everything works.

**Show:** [café street set] The laptop sends a bubble `Say hello`; the model answers `Hello, Corner Café!`; green strip `it works`.

## Scene 18: The answer
*Source: Recap*

**Headline:** With a key, ==or on your machine==

**Say:** So how does your code get to a model? With an API key, it can call a model that a company hosts. With Ollama, it calls one on your own computer.

**Show:** [paper] The laptop; upper thread with the red key to a hosted model; lower thread to a model on a laptop screen, note `no key`.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==model requests==

**Say:** Next, lesson 2.2 looks at what goes into a request and what comes back.

**Show:** [night] End card, with the red key.
