# Module 0 — Foundations & Mental Models
### Days 1–2

---

## What You'll Have After This Module
- A clear mental model of what an agent actually is (and isn't)
- Your development environment fully set up
- An understanding of why agentic AI is different from everything you learned in your master's
- Confidence with the Cursor workflow you'll use throughout this course

---

## Day 1 — The Mental Model

### What Is an Agent? (Real Answer)

In your master's, you built **models**: you fed them data, they produced an output, done. A script ran top to bottom. A pipeline had a fixed flow.

An **agent** is different. It:
1. Receives a goal (not just an input)
2. **Decides** what steps to take to reach that goal
3. **Uses tools** — search the web, read a file, call an API, run Python code
4. **Looks at the result** of each step and decides what to do next
5. Loops until the goal is achieved or it gets stuck

The LLM (GPT-4o, Claude) is the **brain**. It reads the goal, reasons about what tool to use next, calls it, reads the result, and continues. You are the **architect** — you decide what tools exist, what the goal format is, and when a human should step in.

### The Three Building Blocks of Every Agent

```
┌─────────────────────────────────────────────────────┐
│                      AGENT                          │
│                                                     │
│  ┌──────────┐    ┌──────────┐    ┌──────────────┐  │
│  │  BRAIN   │    │  TOOLS   │    │   MEMORY     │  │
│  │ (LLM)    │───▶│ search   │    │ short-term:  │  │
│  │          │    │ python   │    │ conversation │  │
│  │ reasons  │    │ files    │    │              │  │
│  │ decides  │    │ APIs     │    │ long-term:   │  │
│  │ acts     │    │ browser  │    │ vector store │  │
│  └──────────┘    └──────────┘    └──────────────┘  │
└─────────────────────────────────────────────────────┘
```

- **Brain** — the LLM. You pick which one (GPT-4o, Claude Sonnet, etc.)
- **Tools** — functions the LLM can decide to call. Web search, running code, reading a file, posting to Slack
- **Memory** — context the agent carries. Short-term = the current conversation. Long-term = a vector database it can search

### Traditional Code vs Agent Code

| Traditional | Agentic |
|-------------|---------|
| `if X: do Y else: do Z` | "Here's the goal. Figure out the steps." |
| You define every branch | LLM decides the path |
| Deterministic | Non-deterministic (but guidable) |
| Breaks with unexpected input | Adapts to unexpected situations |
| Great for known, fixed workflows | Great for open-ended, multi-step problems |

Both have their place. Your job as an agentic engineer is knowing **when** to use each.

### What Is a Multi-Agent System?

A single agent with 10 tools becomes unwieldy — it gets confused about what to use when. The solution is **specialisation**:

```
                    ┌─────────────────┐
                    │   ORCHESTRATOR  │
                    │  (the planner)  │
                    │                 │
                    │ "Here's the job │
                    │  description.   │
                    │  Score it and   │
                    │  write a cover  │
                    │  letter."       │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │  JOB SCORER  │  │  RESEARCHER  │  │ COVER LETTER │
    │    AGENT     │  │    AGENT     │  │    AGENT     │
    │              │  │              │  │              │
    │ reads JD +   │  │ looks up the │  │ writes cover │
    │ profile,     │  │ company,     │  │ letter using │
    │ outputs 1-10 │  │ finds info   │  │ all context  │
    └──────────────┘  └──────────────┘  └──────────────┘
```

The orchestrator delegates. Each specialist agent does one thing well. Results flow back up. This is what you'll build by Day 30.

### What Is OpenClaw?

OpenClaw is a **self-hosted AI agent platform**. Instead of your agent living in a Python script you run from terminal, it runs 24/7 on your own machine and you interact with it through WhatsApp, Telegram, or a web UI.

You message it: _"Find me data science jobs in London with agentic AI focus"_
It runs your job-scoring agent in the background, and messages you back: _"Found 4 strong matches. Best: [company] — 9/10. Ready to draft an application?"_

You reply: _"Yes"_

It prepares everything and asks for your final review.

---

## Day 2 — Environment Setup

### Step 1: Check Python

```bash
python3 --version
# Should show 3.11 or higher
# If not: brew install python@3.11
```

### Step 2: Check Node.js (for OpenClaw in Module 2)

```bash
node --version
# Should show v22 or higher
# If not: brew install node
```

### Step 3: Install pnpm (for OpenClaw)

```bash
npm install -g pnpm
pnpm --version
```

### Step 4: Create Your Course Workspace

```bash
mkdir ~/agent-course
cd ~/agent-course
mkdir module-1 module-2 module-3 module-4 module-5 module-6 module-7 module-8
```

Open this folder in Cursor: `cursor ~/agent-course`

### Step 5: Set Up Python Virtual Environment

```bash
cd ~/agent-course
python3 -m venv venv
source venv/bin/activate
# You'll see (venv) in your terminal prompt
```

> 💬 **Cursor Prompt — Run this in the module-1 folder**
> _"Create a requirements.txt file for a Python AI agent project. Include: langchain, langchain-openai, langchain-anthropic, langchain-community, langgraph, openai, anthropic, python-dotenv, duckduckgo-search, requests, beautifulsoup4, pandas, playwright, google-auth-oauthlib, google-api-python-client. Pin major versions only (e.g. langchain>=0.3,<0.4). Add a comment above each group explaining what it's for."_

Then install:
```bash
pip install -r requirements.txt
playwright install chromium
```

### Step 6: Create Your .env File

In `~/agent-course`, create a file called `.env`:

```
OPENAI_API_KEY=sk-...your-key-here...
ANTHROPIC_API_KEY=sk-ant-...your-key-here...
GITHUB_USERNAME=dsridhar2110
```

And a `.gitignore`:
```
.env
venv/
__pycache__/
*.pyc
.DS_Store
```

### Step 7: Verify Everything Works

> 💬 **Cursor Prompt**
> _"Create a file called `verify_setup.py` in my project root. It should: (1) Load environment variables from .env using python-dotenv. (2) Check that OPENAI\_API\_KEY is set and print 'OpenAI key: ✓'. (3) Make a simple OpenAI API call asking 'Say hello in one sentence' and print the response. (4) Print 'Setup complete!' if everything works. Handle errors gracefully with clear messages."_

Run it:
```bash
python verify_setup.py
```

If you see `Setup complete!` — you're ready for Module 1.

---

## Key Terms Glossary (You'll Use These Every Day)

| Term | Plain English |
|------|---------------|
| **Agent** | An LLM that can use tools and loop until a goal is done |
| **Tool** | A function the agent can call (search, read file, run code) |
| **AgentSkill** | An OpenClaw-specific tool plugin you write for your agent |
| **Orchestrator** | An agent whose job is to delegate to other agents |
| **RAG** | Retrieval-Augmented Generation — giving the agent a searchable knowledge base |
| **Memory** | Context the agent carries across turns (short) or stores permanently (long) |
| **LangChain** | Python library that makes building agents much easier |
| **LangGraph** | Extension of LangChain for building complex, stateful multi-agent flows |
| **Chain** | A fixed sequence of LLM calls (not an agent — no decision-making) |
| **Prompt template** | A reusable template for how you talk to the LLM |
| **System prompt** | The instructions you give the LLM about who it is and how to behave |
| **Human-in-the-loop** | A step where a real human reviews/approves before the agent continues |
| **OpenClaw** | A self-hosted agent platform that connects LLMs to WhatsApp, Telegram, etc. |

---

## Checkpoint ✓

Before moving to Module 1, make sure:
- [ ] `python verify_setup.py` runs without errors
- [ ] You can explain to yourself what a tool is (in one sentence)
- [ ] You understand the difference between an agent and a script
- [ ] Your `.env` is set up with your API key
- [ ] Cursor is open on your `~/agent-course` folder

**You're ready. Let's build your first agent.**
