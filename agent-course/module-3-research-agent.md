# Module 3 — Use Case 1: Research Agent
### Days 9–11 · Folder: `~/agent-course/module-3`
### 🏆 Portfolio Case Study: "Autonomous Research Assistant"

---

## What You'll Build
A research agent that takes any topic, autonomously searches the web across multiple sources, synthesises findings, and produces a structured research brief. You'll deploy it as an OpenClaw AgentSkill so you can trigger it from Telegram with a single message.

**This is your first portfolio case study.** Once built, add it to `src/projectCaseStudies.js` in your portfolio repo.

---

## Day 9 — The Research Pipeline

### How a Research Agent Thinks

A naive approach: search once, answer. A **research agent** approach:

```
1. Decompose the query into 3-4 sub-questions
2. Search for each sub-question separately
3. Read the most relevant pages in full
4. Cross-reference findings
5. Identify gaps — search again if needed
6. Synthesise into a structured brief
```

This is called **iterative deepening** — the agent loops until it has enough information.

### Build the Researcher

> 💬 **Cursor Agent — Cmd+I**
> _"Create a Python file called `research_agent.py` in module-3. Build a LangGraph agent with the following nodes: (1) `decompose` — takes the user's research question and uses the LLM to break it into 3-4 specific sub-questions. (2) `search` — for each sub-question, runs a DuckDuckGo web search and collects results. (3) `read` — for the top result of each sub-question, fetches and extracts the page text using requests and BeautifulSoup. (4) `evaluate` — asks the LLM: 'Do I have enough information to answer the original question thoroughly? If not, what gaps remain?' Returns either 'sufficient' or a list of follow-up searches. (5) `synthesise` — combines all collected information into a structured research brief with sections: Summary, Key Findings, Evidence, Limitations, and Further Reading. Use StateGraph with a typed state dictionary. Add a conditional edge: if evaluate says 'sufficient', go to synthesise; if not, loop back to search with the gap queries (max 2 loops). Load API key from .env."_

> 💬 **Follow-up Cursor Prompt**
> _"Add a function `save_research_brief(topic, brief)` that saves the output to a markdown file in a `research_outputs/` folder with the filename being a slugified version of the topic and today's date. Create the folder if it doesn't exist."_

### Test It

```bash
python research_agent.py "multi-agent AI frameworks 2026"
python research_agent.py "salary benchmarks for AI engineers in London"
python research_agent.py "what is LangGraph and how does it differ from LangChain"
```

---

## Day 10 — OpenClaw Integration

### Turn It Into an AgentSkill

> 💬 **Cursor Agent — Cmd+I**
> _"Convert my research\_agent.py into an OpenClaw AgentSkill. Create a TypeScript file `research-agent.ts` in the OpenClaw extensions/tools folder. The skill name is 'research\_topic', description: 'Performs deep autonomous web research on any topic and returns a structured brief with key findings, evidence, and sources.' It takes one required string parameter 'topic'. The handler should: spawn a Python subprocess running research\_agent.py with the topic as an argument (use Node.js child\_process), wait for the output, and return the resulting brief as a string. Also update research\_agent.py to accept the topic as a command-line argument (sys.argv[1]) and print the brief to stdout instead of saving to a file."_

Restart OpenClaw and test in Telegram:
- `Research: what are the top agentic AI companies hiring right now?`
- `Research: RAG vs fine-tuning — when to use which?`

---

## Day 11 — Quality & Output Formatting

### Improve the Output

> 💬 **Cursor Agent — Cmd+I**
> _"Update the `synthesise` node in research\_agent.py to produce a better-structured output. The research brief should be formatted as: (1) A one-paragraph executive summary at the top. (2) Key Findings as numbered bullet points, each with a cited source URL. (3) A section called 'What This Means For You' — using the context that this is for a data scientist and AI engineer actively job hunting, make the findings personally relevant. (4) A confidence score (Low/Medium/High) with one sentence explaining why. (5) Three suggested follow-up questions to dig deeper."_

### Portfolio Case Study Entry

> 💬 **Cursor Agent — Cmd+I**
> _"Write a case study entry for my portfolio's projectCaseStudies.js file for a project called 'research-agent'. Use these sections: summary (what the project does in one sentence), problem (why manual research is slow and shallow), methodology (LangGraph state machine, iterative deepening, multi-source synthesis), results (concrete outcomes — e.g. reduces research time from 2 hours to 3 minutes, always cites sources), valueAdd (business impact — faster competitive intelligence, market research, technical learning). Make it sound like a real case study a senior engineer would be proud of."_

---

## Checkpoint ✓

- [ ] `research_agent.py` runs end-to-end on any topic
- [ ] The output is saved as a markdown file
- [ ] It works from Telegram via the OpenClaw skill
- [ ] Case study entry written and added to portfolio repo
- [ ] Push to your `agent-projects` GitHub repo

```bash
git add module-3/
git commit -m "Module 3: research agent with iterative deepening + OpenClaw skill"
git push
```
