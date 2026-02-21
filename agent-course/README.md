# From Data Scientist to Agentic AI Engineer
### A 30-Day Hands-On Course for Deekshita Sridhar

---

> **Who this is for:** You've just finished a data science master's. You know Python, pandas, scikit-learn, and SQL. You use Cursor. You've never built an AI agent before. By the end of this course, you will have built five working agent systems — including one that semi-automates your job search.

---

## What You'll Be Able to Do After This Course

By Day 30 you will:

- Understand what agentic AI is and why it's the paradigm shift replacing traditional automation
- Build single agents that use tools, search the web, read files, and call APIs
- Set up **OpenClaw** on your own machine, connect it to WhatsApp or Telegram, and deploy agents you can talk to on your phone
- Build and deploy **AgentSkills** — custom tool plugins that give your agents new capabilities
- Architect **multi-agent systems** where a planner agent delegates to specialist agents
- Have a working **semi-automated LinkedIn job application engine** that finds matching roles, scores them, writes tailored cover letters, and asks you to approve before applying
- Know how to use **Cursor** as your primary tool for building all of this, using the exact prompting patterns in this course

---

## The 30-Day Plan at a Glance

| Week | Focus | You Build |
|------|-------|-----------|
| **Week 1** | Foundations + First Agent | A working Python agent that uses tools |
| **Week 2** | OpenClaw + Use Cases 1 & 2 | OpenClaw running on your machine + Research Agent + Portfolio Q&A Agent |
| **Week 3** | Use Cases 3 & 4 | Data Analysis Agent + Interview Prep Agent |
| **Week 4** | The Job Engine + Orchestration | LinkedIn Job Application Engine + Multi-agent pipeline |

---

## Course Modules

| # | File | Days | What You Build |
|---|------|------|----------------|
| 0 | [module-0-foundations.md](./module-0-foundations.md) | 1–2 | Mental model, dev environment, how Cursor works for agents |
| 1 | [module-1-first-agent.md](./module-1-first-agent.md) | 3–5 | Your first Python agent with tools and memory |
| 2 | [module-2-openclaw.md](./module-2-openclaw.md) | 6–8 | OpenClaw running locally, first AgentSkill deployed |
| 3 | [module-3-research-agent.md](./module-3-research-agent.md) | 9–11 | Agent that searches the web and summarises any topic |
| 4 | [module-4-portfolio-agent.md](./module-4-portfolio-agent.md) | 12–14 | Agent that knows your GitHub profile and talks about your work |
| 5 | [module-5-data-analysis-agent.md](./module-5-data-analysis-agent.md) | 15–18 | Agent that takes a CSV and produces an executive analysis report |
| 6 | [module-6-interview-prep-agent.md](./module-6-interview-prep-agent.md) | 19–21 | Agent that preps you for any job interview in 60 seconds |
| 7 | [module-7-job-engine.md](./module-7-job-engine.md) | 22–26 | Semi-automated LinkedIn job application engine |
| 8 | [module-8-multi-agent.md](./module-8-multi-agent.md) | 27–30 | Connect everything into a multi-agent orchestration system |

---

## How to Use This Course

### Tools You Need (all free to start)
- **Cursor** — your IDE (you already have this)
- **Python 3.11+** — check with `python3 --version`
- **Node.js 22+** — for OpenClaw: `node --version`
- **pnpm** — `npm install -g pnpm`
- **An OpenAI API key** OR an **Anthropic API key** — get one, $5 credit is enough to complete the whole course
- **Git** — already set up

### How to Use Cursor in This Course

Every module gives you exact **Cursor prompts** — marked like this:

> 💬 **Cursor Prompt**
> _"Create a file called agent.py that..."_

**How to use them:**
1. Open the folder for that module in Cursor (`File → Open Folder`)
2. Press `Cmd+L` to open the AI chat panel
3. Paste the prompt exactly
4. Read the code Cursor generates — don't just run it blindly
5. Ask Cursor follow-up questions if something is unclear: _"Explain what the `tools` parameter does here"_

### The Golden Rule
**You are learning to be an AI architect, not a copy-paste developer.** After each Cursor prompt, spend 5 minutes reading what was generated. Ask Cursor to explain any line you don't understand. The goal is to understand the system, not just have it running.

---

## Your API Key Setup (Do This First)

Before Module 1, set up your API key. You'll use it in every module.

> 💬 **Cursor Prompt**
> _"Create a `.env` file in my project root and add a comment template for the following environment variables: OPENAI\_API\_KEY, ANTHROPIC\_API\_KEY, GITHUB\_USERNAME. Then create a Python file called `config.py` that loads these from the .env file using python-dotenv and raises a clear error if the key is missing. Also create a `.gitignore` that ignores `.env`."_

Then fill in your actual key in `.env`. Never commit `.env` to GitHub.

---

## A Note on Where You're Going

The website we built together positions you as a **Data Scientist × Agentic AI Engineer**. This course is the proof behind that positioning. By the end:

- Module 3–6 become **case studies** you add to your portfolio site
- Module 7 is a live tool you use every day while job hunting
- Module 8 is your capstone — the thing you talk about in interviews

Every project you build here goes straight onto your GitHub and into your portfolio's case study cards.

---

*Built for Deekshita Sridhar · February 2026*
