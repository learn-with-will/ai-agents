# AI Agents course: plan to make it general

Approved 22 December 2026, with the four recommendations.

**Status, 22 December 2026.** Steps 0 to 7 are done on branch `revamp/general`: all 82 lessons, the
quiz (295 questions), the glossary (144 terms), README and authoring guide. The code is in `code/`.
Nothing is published. Step 8 (publish, then update the portal card) waits for a yes.

Found while testing: `qwen3:8b` through Ollama reports `completed` even when a length cap cut the reply
off, and Gemini's docs find tool calls by step type, so the adapter does too.

**Goal.** Teach how AI agents work with any model. Claude stays in the course as one example next to
OpenAI, Gemini and open models you can run yourself. Every fact comes from an official source the
reader can click, and the text reads like a person wrote it.

## What the audit found

The current course was planned in December as "Claude-only", so the dependence goes deeper than
wording.

| Checked on 22 December | Result |
|---|---|
| Lessons that mention Claude or Anthropic | 78 of 81 |
| Mentions in lesson text and code | 1,121 for Claude, 2 for all other vendors |
| Quiz questions that mention Claude | 129 of 286 |
| Glossary entries that mention Claude | 42 of 169 |
| Links to an official source, in all lessons | 1 |
| Course color | the same coral as the Claude course |

Three findings shape the plan:

- **The code is tied to one SDK.** 58 of the 100 Python files in the café package import Anthropic's
  SDK, and so does the code in 47 lessons. Replacing the word "Claude" would leave that in place.
- **Model names go out of date fast.** Lesson 2.4 lists Opus 5.5 and Sonnet 5.5 as current. Anthropic's
  models page now lists Opus 5.6 and Sonnet 5.6, two weeks after the course went live.
- **Readers can't check the facts.** Lessons quote the docs without linking to them.

A lot is already general and stays: the café example, the order of the chapters, retrieval,
planning, security, evals, MCP and most of the course's own Python.

## How the course becomes general

**One small interface.** Chapter 2 shows the same request in each provider's SDK. The new lesson 2.6
then writes one interface, `reply(system, messages, tools)`, with a short adapter per provider. From
chapter 3 on, the agents use that interface, so they run on whichever model the learner picked. The
lesson says plainly that this is our own code and that other projects do it differently.

Some features depend on the provider, such as built-in tools, prompt caching and batch jobs. Those
lessons explain the idea first and then show each provider's version in tabs.

I tested this before proposing it. One agent loop ran unchanged through the real OpenAI, Gemini and
Claude Python SDKs, with the network replaced by scripted answers. All three returned the right
result, each adapter was about 30 lines, and the type checker found no errors. No real model was
called.

It works because the three APIs share the same steps under different names:

| Idea | Gemini (Interactions) | OpenAI (Responses) | Claude (Messages) |
|---|---|---|---|
| Send a request | `interactions.create` | `responses.create` | `messages.create` |
| System prompt | `system_instruction` | `instructions` | `system` |
| Tool inputs | `parameters` | `parameters` | `input_schema` |
| Model asks for a tool | `function_call` | `function_call` | `tool_use` |
| Your result | `function_result` | `function_call_output` | `tool_result` |
| Reasoning effort | `thinking_level` | `reasoning.effort` | `output_config.effort` |
| Must use a tool | `any` | `required` | rejected by the newest models |

Local models run through Ollama, which accepts the same Responses requests, so they should need only
a different address in the OpenAI adapter. I read that in Ollama's docs and have not run it yet.

**Where provider names may appear**

1. Chapter 2, where the learner picks a provider.
2. A short "Provider names" table at the end of a lesson, when the providers differ.
3. Credits, when an idea or number comes from one company.
4. Lessons 5.4 and 20.1 to 20.3, which compare SDKs, frameworks and hosted services side by side.

Everywhere else the subject is "the model". Providers are always listed in the same order: Gemini
(it has a free tier), Ollama (free on your own computer), OpenAI, Claude.

## Rules for true content

1. **Sources, in this order:** provider docs and SDK source code; standards (MCP, A2A,
   OpenTelemetry, OWASP, NIST); the original papers; company engineering posts. No blogs or forums.
2. **Every lesson links its sources**, next to the claim or in a source line at the end.
3. **No invented terms.** A word enters the glossary only if an official source uses it, with the
   link. Names from our own code are labelled as ours.
4. **Disagreement is shown.** OpenAI, Google Cloud, AWS and Anthropic each define "agent"
   differently. Lesson 1.1 says so and explains what the definitions share.
5. **One company's number is reported as that company's number.** Example: Anthropic's token figures
   for multi-agent systems.
6. **If no source supports a claim, the claim is removed.**
7. **Facts that change** (model names, prices, limits, beta status) go in `revamp/facts.json` with
   the source and the date checked. Lessons show them in one dated table each.
8. **Code is run and type-checked.** Example replies say which model wrote them, or that they are
   scripted.

## Natural language

Each lesson gets a pass with `/humanizer:humanizer`, then a second fact check, because a rewrite can
drop a number or a condition. The humanizer changes text only, never code.

The current lessons are already fairly plain: 2 stock AI words and 6 long dashes in 81 lessons. What
makes them sound generated is the repeated layout:

- 367 "Key idea" lines, each with one bold word
- 76 lessons that end with "You now know…"
- 403 bullets that start with a bold label

See decision 3 for what I'd do with these.

## Lesson by lesson

The course goes from 81 to 82 lessons and keeps its 3 tracks and 21 chapters. The new lesson
sits at the end of chapter 2, so no lesson number changes.

| Level | Lessons | Meaning |
|---|---|---|
| New | 1 | Written from scratch |
| Rewrite | 9 | New text and code, same place in the course |
| Rework | 35 | Several sections, the code and the diagram change |
| Adapt | 37 | Wording, model calls and source links; the teaching stays |

### Chapter 1. AI agents

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 1.1 AI agents | 12 | Rework | Open with how OpenAI, Google Cloud, AWS and Anthropic each define an agent, say there is no single official definition, then use the parts they share. The diagram actor becomes "Model". |
| 1.2 Workflows and agents | 3 | Rework | Keep Anthropic's workflow/agent distinction, credited, and add Microsoft's and OpenAI's versions of the same line. |
| 1.3 Agent trade-offs | 2 | Adapt | Add OpenAI's "when to build an agent" criteria next to the current four questions. |

### Chapter 2. Model APIs

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 2.1 API access | 44 | Rewrite | Pick a provider: Gemini (free tier), a local model with Ollama, OpenAI or Claude. Keys in environment variables, spend limits, and what each free option costs you in privacy or hardware. |
| 2.2 The Messages API → **Model requests** (`model-requests`) | 24 | Rewrite | One request in each SDK, side by side in tabs, then a table of what each provider calls the same field. |
| 2.3 Conversations | 29 | Rework | Resending the history works on every provider. Provider-stored conversations are shown as an option. |
| 2.4 Models and effort → **Model choice** (`model-choice`) | 71 | Rewrite | How to choose by capability, speed, price and context size; reasoning effort and its three names; fixed model versions. Model names live in one dated table. |
| 2.5 A request that fails | 29 | Rework | The errors all providers share (no key, bad request, unknown model, rate limit, overload, cut-off reply), with each SDK's exception name in a table. |
| 2.6 **Model adapters** (`model-adapters`) | new | New | One small interface (`reply`), one adapter per provider. From chapter 3 on, the agents are built on it. |

### Chapter 3. Prompts for agents

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 3.1 System prompts | 16 | Adapt | Prompt text stays. The call goes through the course interface. |
| 3.2 Examples in prompts | 12 | Adapt | Same change as 3.1. |

### Chapter 4. Tools

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 4.1 Tool use | 31 | Rework | Teach the round trip once with neutral words, then map tool use / function calling / tool calling to each provider's field names. |
| 4.2 Tool schemas | 11 | Rework | JSON Schema is shared. Strict mode is compared across providers. |
| 4.3 Tool choice | 45 | Rewrite | Auto, none, required and one named tool as ideas, then who supports what. The rule that the newest Claude models reject forced tools becomes one table row. |
| 4.4 Server tools → **Built-in tools** (`built-in-tools`) | 35 | Rewrite | Tools the provider runs for you: web search, code execution, file search. Who runs the code, what it costs, what your loop must handle. |

### Chapter 5. The agent loop

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 5.1 The agent loop | 28 | Rework | The loop over the course interface: about 15 lines, no SDK import. Run it on every provider without changing it. |
| 5.2 Parallel tool calls | 17 | Rework | Several calls in one reply, on the course interface. How each provider turns it off goes in the table. |
| 5.3 Loop limits | 14 | Rework | Step, time and token limits in your own code. Claude's task budgets move to one line with a link. |
| 5.4 The Tool Runner → **Agent runners** (`agent-runners`) | 20 | Rewrite | "Runner" is the name OpenAI's Agents SDK, Google's ADK and Anthropic's SDK all use for a loop they run for you. What it saves and what it hides. |
| 5.5 Project: the café's order assistant | 8 | Rework | Same project, chosen provider in one config line. |

### Chapter 6. Tool design

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 6.1 Tool descriptions | 14 | Rework | Keep the design advice, add OpenAI's and Google's guidance, compare tool search across providers. |
| 6.2 Tool results | 23 | Adapt | Errors as tool results without Claude's `is_error` flag as the only way. |

### Chapter 7. Structured outputs

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 7.1 Structured outputs | 22 | Rework | One Pydantic model, three SDKs in tabs, plus the schema limits each documents. |
| 7.2 Output validation | 14 | Adapt | Checks in code are already neutral. Swap the model call. |

### Chapter 8. Context

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 8.1 The context window | 27 | Rework | Tokens and limits in general terms; token counting per provider; why local models often run with a small window. |
| 8.2 Long contexts | 6 | Adapt | Add independent research beside Anthropic's post. |
| 8.3 Context management | 12 | Rework | Trim and summarize in your own code first. Provider-side compaction compared after that. |

### Chapter 9. Memory

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 9.1 Agent memory | 7 | Adapt | Memory types with their sources. Remove Claude as the subject. |
| 9.2 Long-term memory | 16 | Rework | A small file store of our own is the main example. Claude's memory tool becomes one of several options. |

### Chapter 10. Retrieval

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 10.1 Retrieval-augmented generation | 10 | Adapt | Credit the original RAG paper. Swap the subject to "the model". |
| 10.2 Embeddings | 5 | Adapt | Keep the local open embedding model. List hosted options from each provider evenly. |
| 10.3 Chunks and indexes | 2 | Adapt | Wording only. |
| 10.4 Hybrid search | 3 | Adapt | Wording only. |
| 10.5 Agentic retrieval | 9 | Adapt | Search tool on the course interface. |
| 10.6 Wrong answers from retrieval | 4 | Adapt | Wording only. |

### Chapter 11. MCP

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 11.1 The Model Context Protocol | 14 | Rework | MCP as an open standard with its current governance and a spread of host apps. |
| 11.2 MCP servers | 11 | Adapt | Connect the server to any MCP host. Claude Code is one example of several. |
| 11.3 MCP clients | 38 | Rework | The café's own client first. Provider-side MCP support compared in a table. |

### Chapter 12. Planning

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 12.1 Planning | 3 | Adapt | Swap the model call. |
| 12.2 Task decomposition | 4 | Adapt | Wording only. |
| 12.3 ReAct | 5 | Adapt | Already built on the paper. Remove Claude from the modern example. |
| 12.4 Self-correction | 0 | Adapt | Already neutral. Add source links. |
| 12.5 An agent that goes in circles | 5 | Adapt | Swap the model call and the effort name. |

### Chapter 13. Workflows

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 13.1 Prompt chaining | 8 | Adapt | Pattern name stays credited to Anthropic's post. Swap the model call. |
| 13.2 Routing | 14 | Adapt | Route to "a small, fast model" from any provider, or a local one. |
| 13.3 Parallelization | 12 | Adapt | Async version of the course interface. |
| 13.4 Orchestrator-workers | 1 | Adapt | Wording only. |
| 13.5 Evaluator-optimizer | 1 | Adapt | Wording only. |

### Chapter 14. Multi-agent systems

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 14.1 Multi-agent systems | 13 | Rework | Anthropic's token figures stay as one company's measurement. Add OpenAI's advice to push a single agent first. |
| 14.2 Subagents | 26 | Rework | Subagent as a tool on the course interface. Mention OpenAI's manager pattern as the same shape. |
| 14.3 Agent communication | 2 | Adapt | Handoffs as OpenAI documents them, A2A from its own specification. |
| 14.4 Agents that trip over each other | 3 | Adapt | Wording only. |
| 14.5 Project: the café's catering agent | 5 | Rework | Same project on the course interface. |

### Chapter 15. Prompt injection

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 15.1 Prompt injection | 13 | Adapt | OWASP stays the main source. Vendor advice spread over several providers. |
| 15.2 Data exfiltration | 0 | Adapt | Already neutral. Add source links. |
| 15.3 Injection defenses | 16 | Rework | Defenses in your own code on the course interface. No vendor-only trick as the main defense. |

### Chapter 16. Guardrails

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 16.1 Defense in depth | 6 | Adapt | Wording and links. |
| 16.2 Least privilege | 5 | Adapt | Wording and links. |
| 16.3 Sandboxes | 13 | Rework | Containers first, then hosted sandboxes from several providers. |
| 16.4 Human approval | 12 | Rework | Approval in your own loop first, then how agent SDKs offer it. |

### Chapter 17. Evals

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 17.1 Agent evals | 1 | Adapt | Add OpenAI's and Google's eval guidance beside Anthropic's. |
| 17.2 Test sets | 2 | Adapt | Wording and links. |
| 17.3 Eval metrics | 0 | Adapt | Already neutral. Add source links. |
| 17.4 LLM-as-a-judge | 8 | Adapt | Judge on the course interface. Advise a judge from a different model family only if the paper supports it. |
| 17.5 Project: an eval for the order assistant | 5 | Rework | Run the same 20 cases on two providers and compare: a reason to have the interface. |

### Chapter 18. Observability

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 18.1 Traces | 16 | Rework | OpenTelemetry spans written by our own code. SDK-made spans become a short comparison. |
| 18.2 An agent that did the wrong thing | 7 | Adapt | Read a neutral trace. |
| 18.3 Production monitoring | 2 | Adapt | Wording and links. |

### Chapter 19. Cost and speed

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 19.1 Agent costs | 36 | Rework | Cost formula first, then one dated price table with every provider and a link per row. |
| 19.2 Prompt caching | 14 | Rework | The shared rule (keep the start of the prompt unchanged), then how caching is switched on and billed at each provider. |
| 19.3 Cost levers | 12 | Rework | Same order of steps, no Claude model names. |
| 19.4 Batch processing | 8 | Rework | All three hosted providers document a 50% batch discount. One worked example, others in tabs. |
| 19.5 Streaming | 10 | Rework | Streaming through the course interface, event names per provider in a table. |

### Chapter 20. Deployment

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 20.1 Agent platforms | 20 | Rewrite | Four levels that exist at every provider: raw API, runner, framework, managed service. Choose by who runs the loop and the tools. |
| 20.2 The Claude Agent SDK → **Agent frameworks** (`agent-frameworks`) | 26 | Rewrite | The same back-office agent in OpenAI Agents SDK, Google ADK, LangGraph and Claude Agent SDK. What a framework adds, and which models each accepts. |
| 20.3 Managed Agents | 21 | Rewrite | OpenAI's Agents API, Gemini managed agents and Claude Managed Agents compared: sandbox, state, schedule, billing, release status. |
| 20.4 Resilience | 22 | Rework | Retries, timeouts and fallback, including falling back to another provider through the interface. |
| 20.5 Sessions and state | 7 | Adapt | Save the neutral message list plus the provider's own items. |
| 20.6 Versions and rollouts | 21 | Rework | Fixed versions and retirement pages for every provider. Use this course's own outdated model table as the example. |

### Chapter 21. Research agents

| Lesson | Claude mentions now | Level | Change |
|---|---|---|---|
| 21.1 Research agents | 13 | Rework | Search behind one `search_web` function with provider-backed versions. |
| 21.2 Citations | 5 | Rework | Our own source check first, then citation features compared. |
| 21.3 Project: the café's supplier research agent | 10 | Rework | Same project on the course interface. |

Five lessons get a new address. The old ones become aliases, so old links and saved progress carry
over.

**Outside the lessons:** the quiz (the 129 questions that mention Claude, plus new ones for 2.6 and
the rewritten lessons), the glossary, the home page code sample and text, the README, the authoring
prompt and the portal card, which names the Claude API and the Claude Agent SDK as the course's
technologies.

**What the course loses:** detailed teaching of Claude-only features such as task budgets, the memory
tool and the Claude Agent SDK. They shrink to a table row or one example. The separate Claude course
covers Managed Agents and server tools, but has no lesson of its own on the Agent SDK.

## Decisions for you

| # | Question | My recommendation |
|---|---|---|
| 1 | Which providers? | Gemini, Ollama, OpenAI and Claude |
| 2 | Where do example replies come from? | A free local model, run on your computer |
| 3 | Keep the repeated layout? | Keep "Key idea" lines only where they add something, drop "You now know…", use bold labels only for real lists of terms |
| 4 | Course color? | Change it, since coral is the Claude course's color |

**About decision 2.** Today's example replies are written by hand and labelled. A real reply from a
real model would be more honest. It needs Ollama (its docs ask for at least 4 GB of disk space) and a
model such as `qwen3:8b` (5.2 GB), both free, downloaded from ollama.com. Your graphics card has 8 GB
of memory, enough for a small model. Ollama's docs recommend a much larger context for agents than it
gives such cards by default, so long runs may be weak. If they are, those examples stay scripted and
labelled. If you'd rather not install anything, all of them stay scripted.

**Still true from last time:** nothing in this work may cost money. No paid API calls and no paid
services. The hosted providers' code is checked against their SDKs with scripted answers, so I can't
confirm how their live models behave.

## Steps

| Step | Work | You review |
|---|---|---|
| 0 | Separate branch and worktree, test setup, `facts.json`, all source pages saved with their date | |
| 1 | New outline, interface, adapters, checks, color | Outline and color |
| 2 | Four sample lessons: 1.1, 2.2, 4.1, 5.1 | Samples, before anything else is written |
| 3 | Track 1 (chapters 1 to 5) with quiz and glossary | Track 1 |
| 4 | Track 2 (chapters 6 to 14) | Track 2 |
| 5 | Track 3 (chapters 15 to 21) | Track 3 |
| 6 | Home page, README, authoring prompt, final quiz and glossary | |
| 7 | All checks below | Results |
| 8 | Publish and update the portal card | Only after you say yes |

The live course stays as it is until step 8.

## Checks before publishing

- Every program that uses the interface runs through all three hosted adapters with scripted answers.
  Provider-specific code runs against its own SDK. The type checker finds no errors.
- A script lists every provider name outside the four allowed places. The list must be empty.
- In the comparison lessons and tables, no provider takes more than 40% of the mentions.
- Every lesson has at least one official source link, and every link opens.
- Every entry in `facts.json` was re-checked in the week of publishing.
- Every glossary term has a source.
- Every lesson had its humanizer pass and the fact check after it.
- The course validator passes in strict mode, and pages fit a 375 px phone screen in light and dark.
- Old addresses and saved progress still work.

## Sources read for this plan

All opened on 22 December 2026.

- What an agent is: [OpenAI's guide](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf),
  [Google Cloud](https://cloud.google.com/discover/what-are-ai-agents),
  [AWS](https://aws.amazon.com/what-is/ai-agents/),
  [Anthropic](https://www.anthropic.com/engineering/building-effective-agents),
  [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/)
- Tool calling: [OpenAI](https://developers.openai.com/api/docs/guides/function-calling),
  [Gemini](https://ai.google.dev/gemini-api/docs/interactions/function-calling),
  [Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools),
  [Ollama](https://docs.ollama.com/capabilities/tool-calling)
- Models: [OpenAI](https://developers.openai.com/api/docs/models),
  [Gemini pricing and free tier](https://ai.google.dev/gemini-api/docs/pricing),
  [Claude](https://platform.claude.com/docs/en/models/overview)
- Local models: [Ollama's OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility),
  [context length](https://docs.ollama.com/context-length),
  [Windows requirements](https://docs.ollama.com/windows),
  [qwen3](https://ollama.com/library/qwen3)
- Hosted agents and SDKs: [OpenAI](https://developers.openai.com/api/docs/guides/agents),
  [Gemini](https://ai.google.dev/gemini-api/docs/agents),
  [Claude](https://platform.claude.com/docs/en/managed-agents/overview),
  [Google ADK](https://adk.dev/runtime/event-loop/),
  [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)
- Standards: [MCP](https://modelcontextprotocol.io/specification/2026-07-28),
  [A2A](https://a2a-protocol.org/latest/specification/),
  [OWASP LLM Top 10 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/),
  [OpenTelemetry for generative AI](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
