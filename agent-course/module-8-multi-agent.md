# Module 8 — Multi-Agent Orchestration
### Days 27–30 · Folder: `~/agent-course/module-8`
### 🏆 Graduation Project: "The Career Intelligence System"

---

## What You'll Build
Connect everything you've built into a single **multi-agent orchestration system** — a Career Intelligence System that runs autonomously, orchestrates your four specialist agents, and surfaces the right intelligence at the right time. This is your graduation project and your most impressive portfolio piece.

**New concepts:** Orchestrator patterns, agent communication, shared state, LangGraph for complex flows.

---

## Day 27 — Orchestration Patterns

### The Three Multi-Agent Patterns

**Pattern 1: Sequential (Chain)**
```
Agent A → Agent B → Agent C
Each output feeds the next. No branching.
Used when: tasks must happen in strict order.
```

**Pattern 2: Parallel (Fan-out / Fan-in)**
```
         ┌→ Agent A ─┐
Input ───┤→ Agent B ─├→ Aggregator → Output
         └→ Agent C ─┘
Agents run simultaneously. Results combined.
Used when: tasks are independent and time matters.
```

**Pattern 3: Hierarchical (Orchestrator + Specialists)**
```
        Orchestrator
            │
     ┌──────┼──────┐
     ▼      ▼      ▼
  Agent A  Agent B  Agent C
Orchestrator decides who does what and when.
Used when: tasks are conditional and complex.
```

Your job engine already uses Sequential (Pattern 1). The Career Intelligence System will use Hierarchical (Pattern 3).

### The Orchestrator's Job

The orchestrator doesn't *do* the work — it:
- Interprets the user's goal
- Decides which specialist agents to call
- Passes context between them
- Aggregates and formats the final output
- Handles failures (if Agent A fails, try fallback, or skip and note it)

---

## Day 28 — Build the Orchestrator

### Design the Career Intelligence Orchestrator

> 💬 **Cursor Prompt**
> _"Create a Python file called `career_orchestrator.py` using LangGraph. This is a hierarchical multi-agent orchestrator that coordinates four specialist agents. The state should include: user\_goal (str), active\_agents (list), results (dict mapping agent name to its output), final\_report (str), and iteration\_count (int). Build these nodes: (1) `parse_goal` — takes the user's natural language request and classifies it into one of: RESEARCH (use research agent), PORTFOLIO\_QA (use portfolio agent), DATA\_ANALYSIS (use analysis agent), INTERVIEW\_PREP (use interview prep agent), JOB\_SEARCH (use job engine), COMPOUND (needs multiple agents). Returns a routing decision. (2) `route` — a conditional router that dispatches to the appropriate specialist or to `compound_handler`. (3) `research_handler` — calls the research agent from module-3 as a subprocess. (4) `portfolio_handler` — calls the portfolio agent from module-4. (5) `analysis_handler` — calls the data analysis agent from module-5. (6) `interview_handler` — calls the interview prep agent from module-6. (7) `job_handler` — calls the job engine from module-7. (8) `compound_handler` — for goals needing multiple agents, runs them in parallel using Python's concurrent.futures, then synthesises the combined output. (9) `format_output` — final node that formats all results into a clean response. Use LangGraph's StateGraph with proper edges and a compile step."_

### Test Compound Goals

> 💬 **Cursor Prompt**
> _"Add a test runner to career\_orchestrator.py that processes these compound goals one by one and prints the results: (1) 'I have an interview at Hugging Face for a Senior ML Engineer role tomorrow. Prep me.' — should trigger BOTH research (company) AND interview prep. (2) 'Analyse this dataset and tell me what ML model I should build for it: [path to CSV]' — should trigger data analysis AND portfolio QA (what have I built before that's similar?). (3) 'Find me jobs that match my profile and prep me for the best one' — should trigger job search AND interview prep for the top match."_

---

## Day 29 — OpenClaw Integration + Shared Memory

### Make the Orchestrator Your Single Entry Point

> 💬 **Cursor Prompt**
> _"Create an OpenClaw AgentSkill TypeScript file `career-intelligence.ts`. Skill name: 'career\_intelligence'. Description: 'The master orchestrator for all career-related tasks. Routes requests to the right specialist agent — research, portfolio Q&A, data analysis, interview prep, or job search. Use this for any career, job, project, or professional development request.' Parameters: required string 'goal'. This is the catch-all skill that replaces the individual skills from modules 3-7 as the primary entry point. The handler calls career\_orchestrator.py with the goal, waits up to 180 seconds, and returns the result."_

### Shared Memory Across Agents

> 💬 **Cursor Prompt**
> _"Create a Python module called `shared\_memory.py` that all agents in the career intelligence system use. It should: (1) Maintain a SQLite database at `~/.openclaw/workspaces/default/shared_memory.db`. (2) Have a `remember(key, value, agent_name)` function that stores a fact with timestamp and which agent stored it. (3) Have a `recall(query)` function that does a fuzzy search over stored facts and returns the most relevant ones. (4) Have a `get\_context\_for\_agent(agent\_name)` function that returns the last 10 facts most relevant to that agent's domain. (5) Update each agent (research, portfolio, job, interview prep) to call `remember()` with key findings at the end of their runs, and `get_context_for_agent()` at the start. This creates persistent shared state across all agents."_

---

## Day 30 — Graduation + What Comes Next

### The Graduation Test

Run this end-to-end scenario without any manual intervention except the YES/SKIP gate:

1. Send to Telegram: `"It's Monday morning. What should I focus on for my job search this week?"`

Your system should:
- Check `tracker.py` for outstanding applications and their ages
- Run a quick job search for new roles
- Cross-reference against your profile
- Check your calendar notes in MEMORY.md
- Synthesise a Monday morning brief: applications to follow up, new matches, market observations

2. Send: `"Prep me for a call with [any company] at 2pm today"`
3. Send: `"Analyse [a CSV you have] and tell me if there's anything ML-worth in it"`

### Write Your Capstone Case Study

> 💬 **Cursor Prompt**
> _"Write a comprehensive projectCaseStudies.js entry for 'career-intelligence-system'. This is the capstone project — make it the strongest case study in the portfolio. Summary: a hierarchical multi-agent Career Intelligence System that orchestrates four specialist agents to handle research, portfolio Q&A, data analysis, interview prep, and semi-automated job applications from a single natural language interface. Problem: job searching is fragmented across tabs, apps, and manual work — a Data Scientist spends 60%+ of job search time on research and prep that could be automated. Methodology: LangGraph hierarchical orchestration, parallel agent execution with concurrent.futures, RAG-based portfolio memory (Chroma), code-executing data analysis agent, Playwright-based LinkedIn automation with human-in-the-loop review, OpenClaw deployment for WhatsApp/Telegram access, Google Sheets for application tracking, persistent shared memory via SQLite. Results: reduces job search admin from 3-4 hours/day to 20-30 minutes/day (human review only), generates company-specific cover letters in 45 seconds, surfaces 5-10 matching roles per day, tracks all applications with status. Value: production-quality demonstration of multi-agent orchestration, agentic system design, LLM tool use, RAG, and browser automation — the full agentic AI engineering stack."_

---

## What You've Mastered

| Skill | Where You Built It |
|-------|-------------------|
| ReAct agent loop | Module 1 |
| Tool design and @tool decorator | Module 1 |
| OpenClaw setup and AgentSkill API | Module 2 |
| RAG (embeddings + vector DB) | Module 4 |
| LangGraph state machines | Modules 3, 5, 6, 7, 8 |
| Sandboxed code execution | Module 5 |
| Multi-source context assembly | Module 6 |
| Playwright browser automation | Module 7 |
| Human-in-the-loop design | Module 7 |
| Hierarchical multi-agent orchestration | Module 8 |
| Parallel agent execution | Module 8 |
| Shared persistent memory | Module 8 |
| Production deployment via OpenClaw | Modules 2–8 |

---

## Where You Go From Here

### Immediate Next Steps (Month 2)
1. **Deploy to a VPS** — so your agents run 24/7 even when your laptop is closed. Use a $6/month DigitalOcean droplet with OpenClaw as a systemd service.
2. **Add more LLM providers** — try Claude Sonnet for reasoning-heavy tasks (scoring, cover letters), GPT-4o-mini for fast lookups, Ollama (local) for private data.
3. **Build domain-specific agents** for roles you're applying to — e.g. a `run_ml_experiment` AgentSkill that shows you can automate the ML workflow itself.

### What To Talk About in Interviews
When asked _"Tell me about your experience with AI agents"_:

> _"I've built a full multi-agent Career Intelligence System from scratch — a hierarchical orchestrator that coordinates four specialist agents: a web research agent using iterative deepening search, a RAG-based portfolio Q&A agent over my GitHub repos, a code-executing data analysis agent that writes and runs pandas analysis autonomously, and an interview prep agent. They're deployed on OpenClaw and accessible via WhatsApp. The capstone is a semi-automated LinkedIn application engine with human-in-the-loop review — the agent scores roles against my profile, writes tailored cover letters, and asks for my approval before submitting. I built all of it in Python using LangGraph for orchestration and LangChain for tool use."_

That answer gets callbacks.

---

## Final Checklist ✓

- [ ] All 8 modules complete, all code in `agent-projects` GitHub repo
- [ ] Four case study entries added to your portfolio site
- [ ] OpenClaw running with all skills registered
- [ ] Career Intelligence System responds correctly to compound goals
- [ ] You can explain every part of this system without looking at notes
- [ ] Portfolio site (`redesign` branch) is live and showcases these projects

**You are now an Agentic AI Engineer. The website we built is accurate.**

---

*Course designed for Deekshita Sridhar · February 2026*
*Built by [Shamanth] to get you from data science graduate to agentic AI architect in 30 days.*
