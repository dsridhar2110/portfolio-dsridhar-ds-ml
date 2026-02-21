# Module 0 — Foundations & Mental Models
### Days 1–2

---

## What You'll Have After This Module
- A clear mental model of what an agent actually is (and isn't)
- A deep understanding of what OpenClaw is, how it works, and why it's the infrastructure for this entire course
- Your development environment fully set up
- Confidence with the Cursor workflow you'll use throughout the next 30 days

---

## Day 1 — Part 1: What Is an Agent?

### The Real Answer (Not the Wikipedia Answer)

In your master's, you built **models**: input → output, done. A script ran top to bottom. Every branch you could encounter, you coded.

An **agent** is fundamentally different. You give it a **goal**, not a procedure. It figures out the steps.

Here's what happens inside every time an agent runs:

```
┌────────────────────────────────────────────────────────────┐
│                    THE REACT LOOP                          │
│                                                            │
│   You: "Find me data science jobs in London"               │
│                           │                               │
│                           ▼                               │
│   THINK ──► "I should search LinkedIn for this"           │
│                           │                               │
│                           ▼                               │
│   ACT ───► Calls: web_search("data science jobs London")  │
│                           │                               │
│                           ▼                               │
│   OBSERVE ► Reads the results from the search             │
│                           │                               │
│                           ▼                               │
│   THINK ──► "I have 12 results. Let me filter for         │
│              agentic AI roles with Easy Apply..."         │
│                           │                               │
│                           ▼                               │
│   ACT ───► Calls: score_job(job_description, profile)    │
│                           │                               │
│                           ▼                               │
│        [loop continues until goal is complete]            │
└────────────────────────────────────────────────────────────┘
```

The LLM (GPT-4o, Claude) is the **brain**. It doesn't just produce text — it **decides what to do next**. That's the paradigm shift.

### The Three Building Blocks of Every Agent

```
┌─────────────────────────────────────────────────────────┐
│                        AGENT                            │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────┐  │
│  │    BRAIN    │  │    TOOLS    │  │    MEMORY     │  │
│  │   (LLM)    │─▶│  web_search │  │  short-term:  │  │
│  │             │  │  run_code   │  │  conversation │  │
│  │  GPT-4o     │  │  read_file  │  │               │  │
│  │  Claude     │  │  call_api   │  │  long-term:   │  │
│  │  Llama      │  │  browser    │  │  vector store │  │
│  └─────────────┘  └─────────────┘  └───────────────┘  │
└─────────────────────────────────────────────────────────┘
```

| Block | What It Is | Example |
|-------|-----------|---------|
| **Brain** | The LLM that reasons and decides | GPT-4o, Claude Sonnet, Llama 3 |
| **Tools** | Functions the LLM can choose to call | web_search, run_python, call_api |
| **Memory** | Context it carries across turns | Conversation history, vector DB |

### Traditional Code vs Agent Code

```python
# Traditional: YOU define every path
if user_asks_about_weather:
    call_weather_api()
elif user_asks_about_news:
    call_news_api()
else:
    return "I can't help with that"

# Agentic: LLM decides the path
agent.run("What's the weather AND top news in London, summarised together?")
# → Agent decides: use weather tool THEN news tool, combine results
# → Handles the question you never explicitly coded for
```

The second approach handles questions you never anticipated. It adapts. Both have their place — your job as an agentic engineer is knowing which to use.

---

## Day 1 — Part 2: OpenClaw — A Full Mental Model

> **Read this section carefully. Everything in this course sits on top of it.**

### The Problem Before OpenClaw

When you build an agent in Python (which you'll do in Module 1), it lives in a terminal window. To use it, you:
1. Open your laptop
2. Navigate to the folder
3. Run `python agent.py`
4. Type your question
5. Wait for a response
6. Close the terminal

That's not a personal AI assistant — that's a script. For an agent to be useful in daily life, it needs to be **always on**, **accessible from anywhere**, and **aware of who it's working for**.

That's exactly what OpenClaw solves.

### Mental Model 1: "The Smart Home Hub"

Think of Philips Hue. The hub doesn't produce light — it sits in the middle and orchestrates all your light bulbs. It knows what's connected, routes commands to the right device, and remembers your scenes and schedules.

**OpenClaw is that hub — but for AI agents.**

- The hub = OpenClaw Gateway (the control centre)
- The light bulbs = your AgentSkills (capabilities)
- The app on your phone = Telegram/WhatsApp (the interface)
- The lighting presets = your MEMORY.md (who you are and what you want)
- You pressing the switch = sending a message from your phone

```
┌──────────────────────────────────────────────────────────┐
│                    OPENCLAW HUB                          │
│                                                          │
│   CHANNELS ──────► GATEWAY ──────► AGENT RUNTIME        │
│   (how you talk)   (router)        (LLM + Skills)        │
│                                                          │
│   WhatsApp ──────►              ◄─── AgentSkill: search  │
│   Telegram ──────►  GATEWAY     ◄─── AgentSkill: jobs    │
│   Discord  ──────►              ◄─── AgentSkill: github  │
│   iMessage ──────►              ◄─── AgentSkill: calendar│
│   Web UI   ──────►              ◄─── your custom skills  │
│                                                          │
│                    MEMORY.md ◄──────── (who you are)     │
└──────────────────────────────────────────────────────────┘
            All of this runs on YOUR Mac.
```

### Mental Model 2: "Your Mac Becomes a Server"

Right now your Mac is a **client** — it requests things from the internet. After installing OpenClaw, it becomes a **server** — it listens for incoming requests and responds to them.

When you send "Find me jobs" from Telegram on your phone in a coffee shop:
- Your message goes to Telegram's servers
- Telegram forwards it to OpenClaw running on your Mac at home
- OpenClaw's Agent Runtime reasons, calls tools, and produces an answer
- The answer goes back through Telegram to your phone

Your Mac is serving you, 24/7, remotely. No cloud subscription. No monthly fee. No data going to a third-party service.

### Mental Model 3: "Three Things You Control (Most AI Products Lock Two Away)"

| What | ChatGPT | OpenAI API wrapper | OpenClaw |
|------|---------|--------------------|----------|
| Which LLM to use | ✗ (OpenAI only) | ✗ | ✓ (any: GPT, Claude, Llama, Gemini) |
| What the agent knows about you | ✗ (cleared on logout) | Partial | ✓ (MEMORY.md — you own it) |
| What tools it can use | ✗ (predefined) | Partial | ✓ (build any AgentSkill) |

OpenClaw gives you full control of all three. You are the architect.

### Mental Model 4: "MEMORY.md Is the Brain. Skills Are the Hands."

There's one file that makes your OpenClaw agent smart about you: `~/.openclaw/workspaces/default/MEMORY.md`

This is a plain markdown file that you write and maintain. Every time your agent handles a request, it reads this file first. Think of it as the briefing document the agent reads before every shift.

A well-written MEMORY.md turns a generic AI assistant into one that:
- Knows you're a Data Scientist looking for agentic AI roles
- Knows your Python and LangChain are strong but you want to develop more LangGraph
- Knows you won't relocate, need at least £X salary, and will only consider remote-first companies
- Knows your GitHub username so it can fetch your actual projects
- Knows your communication style preference (direct, no fluff)

**The MEMORY.md compound effect:** every detail you add makes every future agent interaction smarter. It's a living document. You'll add to it throughout this course.

### Mental Model 5: "AgentSkills Are Apps. And There Are 50+ Already Built."

When you first open OpenClaw, you'll see a skills/extensions area. There are **50+ pre-built AgentSkills** available covering:

```
┌─────────────────────────────────────────────────────────┐
│              BUILT-IN AGENTSKILLS (sample)              │
├─────────────────────────────────────────────────────────┤
│  PRODUCTIVITY        │  DATA & RESEARCH                │
│  ─────────────────   │  ─────────────────────────────  │
│  • Calendar (Google) │  • Web search (DuckDuckGo)     │
│  • Gmail read/send   │  • URL reader / web scraper    │
│  • Notion pages      │  • Wikipedia lookup            │
│  • Todoist tasks     │  • GitHub repos                │
│                      │  • Weather                     │
│  FILES & SYSTEM      │                                │
│  ─────────────────   │  COMMUNICATION                 │
│  • Read local files  │  ─────────────────────────────  │
│  • Write files       │  • Telegram messaging          │
│  • Run shell cmds    │  • Slack messages              │
│  • List directories  │  • WhatsApp (via gateway)      │
│  • Take screenshots  │                                │
│                      │  MEMORY                        │
│  CODE                │  ─────────────────────────────  │
│  ─────────────────   │  • Save notes to MEMORY.md     │
│  • Run Python code   │  • Daily memory log            │
│  • Execute shell     │  • Search memory               │
│  • Code analysis     │  • Recall past conversations   │
└─────────────────────────────────────────────────────────┘
```

You **install** skills just like installing apps. You **configure** them in `config.json`. You **build** custom ones in TypeScript — and that's exactly what this course teaches you to do.

### Mental Model 6: "The Four Extension Points"

OpenClaw has four types of extensions you can build:

| Extension Type | What It Does | When You'd Build One |
|---------------|-------------|---------------------|
| **Tool / AgentSkill** | Adds a new capability the agent can call | LinkedIn scraper, job scorer, cover letter writer |
| **Memory** | Swaps out the default storage (SQLite) for something else | Replace with a Postgres vector store, or a knowledge graph |
| **Provider** | Adds a new LLM provider | Add a self-hosted Ollama model or a company's internal LLM |
| **Channel** | Adds a new messaging platform | Add Matrix, Mattermost, or a custom internal chat tool |

For this course, you'll primarily build **Tool plugins** (AgentSkills). These are the skills your agent can call to get things done.

### The OpenClaw Architecture (How It Actually Works)

```
                    ┌──────────────────────────────────┐
                    │         OPENCLAW PROCESS         │
                    │  (running on your Mac, Node.js)  │
                    │                                  │
  Your Phone ──────►│  GATEWAY                         │
  (Telegram)        │  WebSocket server                │
                    │  • Routes messages               │
                    │  • Manages sessions              │
                    │  • Enforces access control       │
                    │  • Health monitoring             │
                    │           │                      │
                    │           ▼                      │
                    │  AGENT RUNTIME                   │
                    │  • Loads MEMORY.md               │
                    │  • Assembles context             │
                    │  • Calls the LLM (streaming)     │
                    │  • Executes tool calls           │
                    │  • Saves to memory               │
                    │           │                      │
                    │           ▼                      │
                    │  YOUR AGENTSKILLS                │
                    │  [github-profile.ts]             │
                    │  [research-agent.ts]             │
                    │  [job-scorer.ts]                 │
                    │  [linkedin-apply.ts]             │
                    └──────────────────────────────────┘
                               │
                               ▼
                    ┌──────────────────────────────────┐
                    │         EXTERNAL CALLS           │
                    │  OpenAI / Anthropic API ─────►   │
                    │  (only your API key is sent)     │
                    │                                  │
                    │  GitHub API ─────────────────►   │
                    │  DuckDuckGo ─────────────────►   │
                    │  LinkedIn (Playwright) ──────►   │
                    └──────────────────────────────────┘
```

The key insight: **OpenClaw sits between you and everything else.** It manages the security, the routing, the memory, and the tool calling. You just write skills and fill in MEMORY.md.

### The OpenClaw File System — Where Everything Lives

After installation, this is your world:

```
~/.openclaw/
│
├── config.json                    ← The master configuration file
│                                    Controls: which LLM, which skills, access rules
│
└── workspaces/
    └── default/                   ← Your main workspace
        │
        ├── MEMORY.md              ← YOU WRITE THIS
        │                            Everything the agent knows about you
        │                            Read on every request
        │
        ├── memory/
        │   ├── 2026-02-21.md      ← Agent writes daily notes here
        │   ├── 2026-02-22.md        You can also write here
        │   └── ...
        │
        └── credentials/           ← Stored securely (0600 permissions)
            └── (API keys, tokens)

~/openclaw/                        ← The OpenClaw code itself
│
├── extensions/
│   └── tools/                     ← YOUR CUSTOM AGENTSKILLS GO HERE
│       ├── github-profile.ts      ← You'll build this in Module 2
│       ├── research-agent.ts      ← You'll build this in Module 3
│       ├── job-scorer.ts          ← You'll build this in Module 7
│       └── ...
│
└── src/                           ← OpenClaw source (you don't need to edit this)
```

> 💡 **The files that matter for you day-to-day:**
> 1. `~/.openclaw/config.json` — turn skills on/off, change LLM, set permissions
> 2. `~/.openclaw/workspaces/default/MEMORY.md` — teach the agent about you
> 3. `~/openclaw/extensions/tools/*.ts` — add new capabilities

### Why OpenClaw Over the Alternatives?

You might wonder: why not just use n8n, Make.com, or Zapier for automation? Or build everything as Python scripts?

| Option | Pros | Cons |
|--------|------|------|
| **n8n / Make.com / Zapier** | Visual, quick to set up | Not true agents (fixed flows), subscription cost, your data on their servers |
| **Raw Python scripts** | Full control | No interface, no 24/7, you have to run it manually |
| **ChatGPT plugins** | Easy to use | OpenAI's platform, their rules, no custom memory, no 24/7 |
| **OpenClaw** | Self-hosted, 24/7, multi-channel, agentive, open source | Requires setup, TypeScript for skills |

OpenClaw is the only option that gives you a 24/7 autonomous agent, accessible from your phone, with complete control over the LLM, the memory, and the tools.

### What You'll Have Built by Day 30 (Preview)

```
Your Phone
    │ "Find me senior DS jobs, prep me for Stripe"
    ▼
OpenClaw (your Mac)
    │
    ├── MEMORY.md: knows your profile, preferences, deal-breakers
    │
    ├── Skill: job-finder      → scrapes LinkedIn
    ├── Skill: job-scorer      → evaluates fit 1-10
    ├── Skill: cover-letter    → writes tailored application
    ├── Skill: company-research → researches the company
    ├── Skill: interview-prep  → generates STAR answers from your portfolio
    └── Skill: application-tracker → logs to Google Sheets
    │
    │ "Found 3 matches. Stripe: 9/10.
    │  Cover letter ready. Apply? YES/SKIP"
    ▼
You approve from your phone
    │
    ▼
Application submitted. Logged. Done.
```

**This is where you're going. Every module builds one more piece of this system.**

---

## Day 1 — Part 3: What Is a Multi-Agent System?

A single agent with 10 tools becomes unwieldy — it gets confused about which tool to use when. The solution is **specialisation**:

```
                    ┌─────────────────┐
                    │   ORCHESTRATOR  │
                    │  (the planner)  │
                    │                 │
                    │  Reads your     │
                    │  goal. Decides  │
                    │  who does what. │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │  JOB SCORER  │  │  RESEARCHER  │  │ COVER LETTER │
    │    AGENT     │  │    AGENT     │  │    AGENT     │
    │              │  │              │  │              │
    │ One job:     │  │ One job:     │  │ One job:     │
    │ score the    │  │ research the │  │ write the    │
    │ role 1-10    │  │ company      │  │ application  │
    └──────────────┘  └──────────────┘  └──────────────┘
```

The orchestrator delegates. Each specialist does one thing perfectly. This is what you'll build in Module 8.

---

## Day 2 — Environment Setup

> 💡 **All terminal commands in this course run in Cursor's integrated terminal.**
> Open it with `Ctrl+`` (backtick) or from the top menu: **Terminal → New Terminal**.
> Your working directory in the terminal should always match the module folder you're in (check the path shown in the terminal prompt).

### Step 1: Check Your Tools

Open Cursor's terminal (`Ctrl+``) and run:

```bash
# Python — needs 3.11+
python3 --version
# If too old: brew install python@3.11

# Node.js — needs v22+ (for OpenClaw)
node --version
# If missing: brew install node

# pnpm — for OpenClaw's package manager
npm install -g pnpm
pnpm --version
```

### Step 2: Create Your Workspace

In Cursor's terminal:

```bash
mkdir ~/agent-course
cd ~/agent-course
mkdir module-1 module-2 module-3 module-4 module-5 module-6 module-7 module-8
python3 -m venv venv
source venv/bin/activate
# You'll see (venv) in your prompt — this means you're in the right environment
```

After this, open the `~/agent-course` folder in Cursor: **File → Open Folder → select agent-course**. You'll see the module folders in the Explorer panel. This is your workspace for the entire course.

### Step 3: Install Python Dependencies

> 💬 **Cursor Agent — Cmd+I**
> *(Cmd+I opens the Agent panel. Make sure the dropdown at the top says "Agent", not "Ask" or "Edit")*
> _"Create a `requirements.txt` file for a Python agentic AI project. Include these groups, with a comment heading above each group explaining what it's for:\n\nGroup 1 - LLM frameworks: langchain>=0.3,<0.4, langchain-openai, langchain-anthropic, langchain-community, langgraph, openai, anthropic\n\nGroup 2 - Environment and utilities: python-dotenv, requests, beautifulsoup4\n\nGroup 3 - Web search and scraping: duckduckgo-search, playwright\n\nGroup 4 - Data and vector store: pandas, numpy, chromadb\n\nGroup 5 - Google integrations: google-auth-oauthlib, google-api-python-client\n\nPin major versions only where needed. Add a note at the top: 'Run: pip install -r requirements.txt && playwright install chromium'"_

In Cursor's terminal (`Ctrl+``):

```bash
pip install -r requirements.txt
playwright install chromium
```

### Step 4: Create Your .env File

```bash
# ~/agent-course/.env
OPENAI_API_KEY=sk-...your-key-here...
ANTHROPIC_API_KEY=sk-ant-...optional...
GITHUB_USERNAME=dsridhar2110
```

And a `.gitignore` so you never accidentally commit your API keys:
```
.env
venv/
__pycache__/
*.pyc
.DS_Store
*.db
```

### Step 5: Verify Setup

> 💬 **Cursor Agent — Cmd+I**
> *(Make sure agent-course is your open workspace in Cursor. Cursor Agent will create the file in the workspace root automatically.)*
> _"Create `verify_setup.py`. It should: (1) Load .env with python-dotenv. (2) Print 'OpenAI key: ✓' if OPENAI_API_KEY is set. (3) Call the OpenAI API: 'Say hello in exactly one sentence.' Print the response. (4) Print '🚀 Setup complete — you're ready to build agents.' Handle all errors with a clear message explaining what's missing."_

In Cursor's terminal (`Ctrl+``):

```bash
python verify_setup.py
# Expected: OpenAI key: ✓ / Hello! / 🚀 Setup complete
```

---

## Key Terms Glossary

| Term | Plain English |
|------|---------------|
| **Agent** | An LLM that can use tools and loop until a goal is complete |
| **Tool** | A function the LLM can decide to call (search, run code, read file) |
| **AgentSkill** | An OpenClaw-specific TypeScript tool plugin you build and deploy |
| **MEMORY.md** | The file that teaches OpenClaw everything about you — read on every request |
| **Workspace** | Your personal agent environment in `~/.openclaw/workspaces/default/` |
| **Gateway** | The OpenClaw control centre — routes messages, manages sessions |
| **Agent Runtime** | Where reasoning and tool calls actually happen inside OpenClaw |
| **Channel** | A messaging platform connector (Telegram, WhatsApp, Discord, etc.) |
| **Orchestrator** | An agent whose job is to delegate to other specialist agents |
| **RAG** | Retrieval-Augmented Generation — giving the agent a searchable knowledge base |
| **LangChain** | Python library for building agents (brain + tools + memory) |
| **LangGraph** | Extension of LangChain for complex, stateful multi-agent flows |
| **Human-in-the-loop** | A step where you review and approve before the agent continues |
| **Self-hosted** | Runs on your own machine, not a third-party cloud service |

---

## Checkpoint ✓

Before moving to Module 1:
- [ ] `python verify_setup.py` runs and prints "Setup complete"
- [ ] You can draw the OpenClaw hub-and-spoke diagram from memory
- [ ] You can explain what MEMORY.md is and why it matters
- [ ] You understand the difference between a Tool and an AgentSkill
- [ ] You know why OpenClaw is self-hosted (and why that matters)
- [ ] You can articulate what you'll be able to do by Day 30

**You have the mental model. Now let's build the first agent.**
