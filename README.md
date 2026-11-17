# AI Agents Learn

The content of the AI Agents course at <https://learn-with-will.github.io/ai-agents/>: 96 short lessons ("bites") in 12 topics, each teaching one idea in 3–5 minutes, plus a bank of 144 quiz questions.

It covers:
- **Foundations:** what makes an agent, the autonomy spectrum, agency vs workflows, architecture choices.
- **Prompting & Structure:** system prompt engineering, persona grounding, few-shot examples, JSON schema validation, Pydantic repair loops.
- **Tools & Loop:** function calling schemas, tool execution dispatch, the core agent loop, multi-tool orchestration, error recovery.
- **Context & Memory:** context window mechanics, memory architectures, conversation compaction, session persistence.
- **Tool Engineering & MCP:** tool description craft, parameter design, the Model Context Protocol (MCP), client-server architecture, local and remote transports.
- **RAG & Vectors:** retrieval pipelines, embedding models, vector search, chunking strategies, hybrid search, grounding, reranking.
- **Planning & Reasoning:** hierarchical task decomposition, dynamic replanning, the ReAct pattern, Tree of Thoughts, self-reflection, mitigating over-reasoning.
- **Workflows & Multi-Agent:** workflow patterns, orchestrator-workers, evaluator-optimizer, subagent delegation, inter-agent communication, blackboard architectures.
- **Safety & Security:** prompt injection mechanics, indirect injection, least-privilege tooling, human-in-the-loop gates, covert data exfiltration risks.
- **Evals & Observability:** agent evaluation challenges, benchmark suites, trajectory metrics, LLM-as-a-judge rubrics, execution tracing, production telemetry.
- **Cost & Scale:** agent unit economics, prompt caching mechanics, token streaming, cost per completed task, batch API processing, model cascades, rate limits.
- **Production & Capstone:** resilience, state persistence, worker daemons, canary rollouts, and the end-to-end Capstone Research Agent (multi-query search, grounding, citation enforcement, and hardening).

This repository holds **content only**. The site itself (lesson reader, quizzes, progress, optional sign-in) is the shared [course shell](https://github.com/learn-with-will/course-shell), which every course uses.

```text
course.json              name, brand colours, home page copy, code languages
content/topics.json      the 12 topics
content/lessons/*.md     one bite per file (96 bites)
content/legacy.json      old long-lesson URLs → the bites that replaced them
quiz/questions.json      the question bank (144 questions)
prompts/                 authoring prompt and anti-hallucination contract
```

## Working on the course

Clone the shell next to this folder, then run its commands with this folder as the argument:

```bash
git clone https://github.com/learn-with-will/course-shell.git ../course-shell
cd ../course-shell
npm ci
npm run dev -- ../ai-agents                 # live preview at http://localhost:4200
npm run validate -- ../ai-agents --strict   # the check the deploy runs
```

Node 22.18 or later is required.

## Adding a lesson

1. Create `content/lessons/<slug>.md` with front-matter (`slug`, `title`, `topic`, `kind`, `summary`, `tags`, `related`) and the standard sections.
2. Add questions for it to `quiz/questions.json` with `"topic"` and `"lesson"`.
3. Run `npm run validate -- ../ai-agents --strict` from the shell folder.

The rules (length limits, which visual fits which kind of information, the diagram syntax) are in the shell's [CONTENT_GUIDE.md](https://github.com/learn-with-will/course-shell/blob/main/CONTENT_GUIDE.md).

## Accuracy: zero hallucination

Every definition, default, and code example is verified against primary sources (Anthropic documentation, Anthropic Engineering best practices, Model Context Protocol specifications, and academic literature including Yao et al. and Wei et al.). Runnable examples use the official Anthropic SDK in Python and TypeScript with pinned model snapshots. The full authoring contract lives in `prompts/ai-agents-authoring-prompt.md`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which calls the shell's reusable workflow: it validates this course in strict mode, builds it with the latest shell and publishes it to GitHub Pages. To pick up a shell change without a content change, run the workflow by hand from the Actions tab.
