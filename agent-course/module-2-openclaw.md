# Module 2 — OpenClaw: Installation, Orientation & Your First AgentSkill
### Days 6–9 · Folder: `~/agent-course/module-2`

---

## What You'll Have After This Module
- OpenClaw running on your Mac, connected to Telegram
- Your MEMORY.md filled in — the foundation of your personal AI's knowledge about you
- A full understanding of OpenClaw's built-in skills catalog and how to activate them
- Your first custom AgentSkill built and working (GitHub profile reader)
- A second AgentSkill that gives the agent persistent memory across conversations
- The muscle memory to add new skills going forward

By Day 9, you'll message your phone and get real answers about your own life.

---

## Before You Start — A Quick Orientation

When you first open OpenClaw, you'll see something like 50+ skills listed. Don't be overwhelmed. Here's what you're looking at:

```
┌────────────────────────────────────────────────────────────┐
│            WHAT YOU SEE IN OPENCLAW ON FIRST LOAD          │
├────────────────────────────────────────────────────────────┤
│                                                            │
│   50+ BUILT-IN SKILLS  ──── These come with OpenClaw.     │
│   (most are disabled)        They're not active yet.      │
│                              You turn them on in config.  │
│                                                            │
│   YOUR WORKSPACE      ─────  ~/.openclaw/workspaces/       │
│   (empty at start)           This is where your personal  │
│                              data lives (MEMORY.md, etc.) │
│                                                            │
│   THE GATEWAY         ─────  The WebSocket server         │
│   (the control centre)       Routes Telegram → Agent      │
│                                                            │
│   AGENT RUNTIME       ─────  Where LLM reasoning happens  │
│   (the brain)                Reads config, loads skills,  │
│                              calls tools, returns answers  │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

Think of it like a new Mac. It has Safari, Notes, Calendar pre-installed (built-in skills) — but you need to configure iCloud (connect your accounts), fill in Contacts (MEMORY.md), and install the apps that actually matter to you (custom AgentSkills).

This module takes you through all of that, step by step.

---

## Day 6 — Installation & First Connection

### Step 1: Install OpenClaw

In Cursor's terminal (`Ctrl+``):

```bash
# Clone the repository
git clone https://github.com/openclaw/openclaw.git ~/openclaw
cd ~/openclaw

# Install Node.js dependencies
pnpm install

# Run the first-time setup wizard
pnpm start setup
```

The setup wizard asks you 4 things. Here's what to enter:

| Question | What to Enter |
|----------|--------------|
| Which messaging platform? | **Telegram** (easiest to set up, free) |
| Which LLM provider? | **OpenAI** (paste your API key) |
| Where to store your workspace? | Press Enter (accept default: `~/.openclaw/`) |
| Create a default workspace? | **Yes** |

### Step 2: Create Your Telegram Bot

This takes 60 seconds and it's a one-time setup.

1. Open Telegram → Search for **@BotFather** → Open it
2. Send: `/newbot`
3. When asked for a name, enter: `DeekshitaAgent`
4. When asked for a username, enter: `deekshita_agent_bot` (must be unique; add numbers if taken)
5. BotFather sends you a **bot token** that looks like: `7823456789:AAFxxxxxx...`
6. Copy this token — you need it in the next step

### Step 3: Enter the Bot Token in OpenClaw

Back in the setup wizard (or in `~/.openclaw/config.json` if setup already finished):

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "botToken": "7823456789:AAFxxxxxx..."
    }
  }
}
```

> 💬 **Cursor Agent — Cmd+I**
> _"Show me how to add my Telegram bot token to the OpenClaw config.json file. My token is [PASTE YOUR TOKEN]. The config.json is at ~/.openclaw/config.json. Show me the full config.json structure with the telegram channel enabled, OpenAI as the provider, and gpt-4o as the model."_

### Step 4: Start OpenClaw

> 💡 **Cursor tip:** Open `~/openclaw` as a **second window** in Cursor (`File → New Window → Open Folder → openclaw`). This way you have one Cursor window for your agent-course code and one for your OpenClaw extensions. Both windows share the same Cursor AI context.

In the openclaw Cursor window's terminal (`Ctrl+``):

```bash
cd ~/openclaw
pnpm dev
```

Within a few seconds, you should see:

```
✓ Gateway running on ws://127.0.0.1:18789
✓ Telegram channel connected
✓ Agent Runtime ready
✓ Loaded 0 custom skills (add them to extensions/tools/)
✓ OpenClaw is ready — send a message to your Telegram bot
```

**Now open Telegram on your phone.** Find your new bot (search by username). Send: `Hello`

Your agent will respond. **You are now talking to an AI running on your own machine from your phone.**

If it doesn't respond — common fixes:
- Check the terminal output for error messages
- Make sure the bot token has no spaces around it in the config
- Try sending `/start` first (some bots need this)

---

## Day 6 — Part 2: Exploring the Built-In Skills

This is the part most tutorials skip, and it's a mistake. Spend 30 minutes here. Understanding what's already available prevents you from building things that exist.

### Opening the Skills Panel

In the OpenClaw dashboard (http://localhost:3000 if it has a web UI, or look in the config for the admin port), find the Skills or Extensions section.

Alternatively, look at the source directory:
```bash
ls ~/openclaw/src/skills/
# or
ls ~/openclaw/packages/skills/
# (location varies by version — look for a 'skills' folder)
```

### The Built-In Skills Catalog

Here's what OpenClaw ships with and what each one does:

**MEMORY & CONTEXT SKILLS**
```
memory-write     → Save notes to your memory/YYYY-MM-DD.md file
memory-read      → Read today's memory log
memory-search    → Search across all your memory files
context-load     → Load your MEMORY.md into the conversation context
```

**PRODUCTIVITY SKILLS**
```
web-search       → DuckDuckGo search (no API key needed)
url-reader       → Fetch and parse any URL
wikipedia        → Wikipedia article lookup
calculator       → Run math expressions safely
weather          → Current weather for any city
```

**FILE SYSTEM SKILLS**
```
read-file        → Read any local file by path
write-file       → Write/append to any local file
list-directory   → List files in a directory
search-files     → Find files matching a pattern
```

**CODE EXECUTION**
```
run-python       → Execute Python code snippets
run-shell        → Execute shell commands
code-format      → Format code in various languages
```

**COMMUNICATION**
```
telegram-send    → Send messages to a Telegram chat
slack-message    → Post to a Slack channel (needs token)
email-send       → Send email via SMTP
```

**INFORMATION RETRIEVAL**
```
github-user      → Fetch GitHub user profile
news-search      → Latest news on a topic
google-calendar  → Read/write Google Calendar events (needs auth)
```

### Activating a Built-In Skill

Skills are off by default. Turn them on in `~/.openclaw/config.json`:

> 💬 **Cursor Agent — Cmd+I**
> _"I want to activate the following built-in OpenClaw skills in my config.json: web-search, url-reader, memory-write, memory-read, read-file. Show me exactly how to enable these skills in the `~/.openclaw/config.json` file. Show the full config.json with the openai provider set to gpt-4o, the telegram channel with a placeholder token, and these 5 skills enabled."_

After editing config.json in Cursor, save it (`Cmd+S`), then restart OpenClaw in Cursor's terminal:

```bash
# Ctrl+C to stop the running process, then:
pnpm dev
```

Test immediately in Telegram:
- Send: `Search the web for: latest agentic AI job roles in London`
- It should perform a real web search and return results

> 💡 **AHA MOMENT:** Notice that you didn't write a single line of code. You edited a config file and your agent now has web search capability. This is the power of OpenClaw's skill system — most common capabilities are already built. You only write custom skills for things specific to you.

### Understanding Which Skills Are Worth Activating Now

For this course, activate these right now and leave the rest for when you need them:

| Skill | Why Activate Now |
|-------|-----------------|
| `web-search` | You'll use this in every agent you build |
| `url-reader` | Reading job postings, company pages |
| `memory-write` | The agent needs to remember things across conversations |
| `memory-read` | The agent needs to recall what it saved |
| `read-file` | Reading your MEMORY.md, local documents |
| `run-python` | Executing data processing, analysis |

Leave these for later:
- Google Calendar (needs OAuth — set up in Module 7)
- Slack (set up when you need it)
- Email (set up in the job application module)

---

## Day 7 — Writing Your MEMORY.md

This is the most important thing you'll do in this module. Everything your agent does draws from this file.

### What Goes in MEMORY.md

Think about what a perfect human assistant would need to know about you to be genuinely useful. Not generic — specific.

Open `~/.openclaw/workspaces/default/MEMORY.md` in Cursor.

> 💬 **Cursor Agent — Cmd+I**
> _"I need to write a comprehensive MEMORY.md file for my OpenClaw personal AI agent. This file is read by the agent before every conversation, so it should contain everything the agent needs to know to help me effectively. Create a detailed MEMORY.md with these sections:\n\n1. **Identity** — Name: Deekshita Sridhar. Role: Data Scientist & Agentic AI Engineer. Location: [your city]. GitHub: dsridhar2110.\n\n2. **Career Status** — Currently job hunting. Looking for: Senior Data Scientist or ML Engineer roles with agentic AI components. Prefer: remote-first or hybrid. Open to: contract or permanent. Target industries: tech, fintech, healthtech, AI-native companies.\n\n3. **Job Preferences (Specific)** — What I want (must-haves), what I prefer (nice-to-haves), and deal-breakers (will immediately disqualify). Make these specific and opinionated: e.g., no pure banking/insurance, no roles where ML is just dashboards.\n\n4. **Technical Skills** — Group by: core strengths (Python, LangChain, LangGraph, OpenClaw, sklearn, PyTorch, SQL), growing skills (multi-agent systems, RAG, vector DBs), and tools (Tableau, Spark, Docker, GitHub).\n\n5. **Conversation Style Preferences** — How the agent should communicate with me. Example: direct and concise, no unnecessary preambles, use bullet points for lists, ask clarifying questions before starting big tasks.\n\n6. **Projects** — Brief description of each GitHub project (agent will use this to answer questions about my work).\n\n7. **Daily Routine Notes** — When I'm typically working, how I prefer tasks organised.\n\nFormat as clean, well-organised markdown."_

Fill in every placeholder with your real information. The MEMORY.md is most powerful when it's specific:

```markdown
# Bad MEMORY.md entry:
## Job Preferences
I'm looking for data science roles.

# Good MEMORY.md entry:
## Job Preferences
**Must have:**
- Agentic AI, LLMs, or multi-agent systems in the tech stack
- Python as the primary language
- Remote-first culture (not "remote optional" — actually remote-first)
- Salary: £X minimum (non-negotiable)

**Immediately disqualify if:**
- Core role is building dashboards/BI reports
- Company is pure banking, insurance, or gambling
- Role requires relocation
- "Strong knowledge of Excel" is listed as a key skill
```

### Testing That MEMORY.md Works

Send these to your agent in Telegram:
1. `What's my name and what am I currently looking for in a job?`
2. `What are my technical strengths?`
3. `If someone offered me a BI Analyst role at a bank, should I apply?`

The agent should answer from your MEMORY.md. If the answers are generic or wrong, your MEMORY.md needs more detail.

---

## Day 8 — Building Your First Custom AgentSkill

You've now activated built-in skills and written your MEMORY.md. This is where you go beyond what OpenClaw ships with.

### Understanding the AgentSkill Interface

Every custom AgentSkill is a TypeScript file with two exports:

```typescript
// Export 1: The skill DEFINITION
// The LLM reads this 'description' to decide WHEN to call your skill.
// Write it like you're telling a very smart assistant: "use this tool when..."
export const skill = {
  name: 'tool_name',           // Snake_case. The LLM uses this as a function name.
  description: 'Use this when the user asks about X or wants to Y. ' +
               'It returns Z. Do not use this for...',
  parameters: {
    // JSON Schema — defines what inputs the tool accepts
    type: 'object',
    properties: {
      username: {
        type: 'string',
        description: 'The GitHub username to look up'
      }
    },
    required: ['username']
  }
}

// Export 2: The skill HANDLER
// This function runs when the LLM decides to call your tool.
// Whatever string you return becomes the "tool result" the LLM reads.
export async function handler(params: Record<string, unknown>): Promise<string> {
  const { username } = params as { username: string }
  // Do the actual work
  // Return a string — make it information-dense, the LLM will summarise it
  return `Result: ...`
}
```

The single most important thing about the `description` field: **it is a prompt to the LLM**. It must tell the LLM exactly when to use this skill and what it returns. A vague description means the agent won't know when to call your skill.

| Bad Description | Good Description |
|----------------|-----------------|
| "Gets GitHub info" | "Use this when the user asks about their GitHub projects, repos, or code. Returns a formatted list of their public repositories with descriptions, languages, and star counts." |
| "A tool for memory" | "Use this when you want to save something to remember for later, when the user asks you to 'remember' something, or after a significant interaction worth logging. Takes a note string." |

### Build the GitHub Profile Skill

In the openclaw Cursor window, navigate to `extensions/tools/` in the Explorer. Open Cursor Agent (`Cmd+I`), make sure "Agent" is selected in the dropdown. The file will be created directly in the correct folder.

> 💬 **Cursor Agent — Cmd+I**
> _"Create a TypeScript file called `github-profile.ts` for an OpenClaw AgentSkill. This is placed in the extensions/tools/ directory. The file should:\n\n1. Export a `skill` object with:\n   - name: 'get_github_profile'\n   - description: Detailed description telling the LLM to use this when the user asks about their GitHub projects, repositories, or code work. Should describe that it returns a formatted markdown summary.\n   - parameters: JSON Schema with one required string property 'username' (the GitHub username to look up)\n\n2. Export an async `handler` function that:\n   - Fetches https://api.github.com/users/{username} for the profile\n   - Fetches https://api.github.com/users/{username}/repos?sort=pushed&per_page=15 for repos\n   - Filters out forked repositories\n   - Returns a formatted markdown string with: display name, bio, location, followers, following, public repos count, then a numbered list of top 10 repos showing: repo name (as bold), description, primary language, star count, last updated date\n   - Uses native fetch (Node.js 22+)\n   - Handles 404 (user not found), rate limit errors, and network errors with helpful messages\n\nAdd a comment at the top: '// OpenClaw AgentSkill — GitHub Profile Reader'"_

### Register the Skill

> 💬 **Cursor Agent — Cmd+I**
> _"Show me how to register the custom skill 'get_github_profile' from the file extensions/tools/github-profile.ts in the ~/.openclaw/config.json file. I already have web-search, url-reader, memory-write, memory-read, and read-file skills enabled. Add the github-profile skill to the existing config without removing anything."_

Restart OpenClaw in Cursor's terminal (`Ctrl+C` to stop, then):

```bash
pnpm dev
```

In Telegram:
- Send: `What projects do I have on GitHub?`
- The agent should call `get_github_profile` with username "dsridhar2110" (from MEMORY.md) and describe your actual repositories

**If it works — you've just built and deployed a production AgentSkill.**

---

## Day 9 — Two More Skills That Change Everything

### Skill 2: Profile Context Loader

This skill gives your agent on-demand access to your full MEMORY.md. Without it, the agent only reads MEMORY.md at the start of each session. With it, the agent can explicitly pull your profile mid-conversation when it needs it.

Create `~/openclaw/extensions/tools/profile-context.ts`:

> 💬 **Cursor Agent — Cmd+I**
> _"Create a TypeScript OpenClaw AgentSkill file called profile-context.ts. Requirements:\n\n1. skill object:\n   - name: 'get_my_profile'\n   - description: Tell the LLM to use this whenever it needs to recall details about the user — their preferences, career goals, skills, job preferences. Say it reads the user's personal profile document.\n   - parameters: empty object (no parameters needed)\n\n2. handler function:\n   - Uses Node.js fs/promises to read the file at path.join(os.homedir(), '.openclaw/workspaces/default/MEMORY.md')\n   - Returns the full file content as a string\n   - If the file doesn't exist, returns 'MEMORY.md not found. Please create it at ~/.openclaw/workspaces/default/MEMORY.md'\n   - Import os from 'os' and path from 'path' and { readFile } from 'fs/promises'\n\nComment at top: '// OpenClaw AgentSkill — Profile Context Loader'"_

### Skill 3: Memory Journal

This skill lets your agent save notes that persist between conversations. The agent (or you) can add things worth remembering to a daily log. Think of it as your agent's notebook.

Create `~/openclaw/extensions/tools/memory-journal.ts`:

> 💬 **Cursor Agent — Cmd+I**
> _"Create a TypeScript OpenClaw AgentSkill file called memory-journal.ts with TWO skills (export them as skill1 and skill2, and handler1 and handler2 — or if OpenClaw supports multiple exports per file, use that pattern. If not, create two separate files):\n\nSkill 1 - add_memory:\n- name: 'add_memory'\n- description: Use this when the user says 'remember', 'note this', 'save this', or after any important interaction worth recording. Saves a timestamped note.\n- parameters: one required string 'note'\n- handler: Appends the note with a timestamp to ~/.openclaw/workspaces/default/memory/YYYY-MM-DD.md (use today's date for filename). Creates the file and any missing directories. Returns 'Memory saved: [note]'\n\nSkill 2 - recall_memory:\n- name: 'recall_memory'\n- description: Use this when the user asks what was noted recently, what happened today/yesterday, or asks the agent to recall something.\n- parameters: one optional string 'date' (defaults to today in YYYY-MM-DD format)\n- handler: Reads ~/.openclaw/workspaces/default/memory/{date}.md and returns the content, or 'No notes for {date}.' if file doesn't exist."_

### Register All New Skills and Test

> 💬 **Cursor Agent — Cmd+I**
> _"Update my ~/.openclaw/config.json to add the new skills: get_my_profile (from extensions/tools/profile-context.ts), add_memory and recall_memory (from extensions/tools/memory-journal.ts). Show me the full updated config file."_

Restart:
```bash
pnpm dev
```

**The Full Test Suite — Run All of These in Telegram:**

```
Test 1 — Built-in skills:
"Search for: agentic AI engineer jobs in London 2026"
→ Should use web-search skill, return real results

Test 2 — Your GitHub profile:
"Tell me about my GitHub projects"
→ Should call get_github_profile with dsridhar2110, describe your real repos

Test 3 — MEMORY.md awareness:
"What are my job deal-breakers?"
→ Should read from MEMORY.md, return your actual preferences

Test 4 — Saving a memory:
"Remember: I had an exploratory call with [Company] today. Seemed like a good culture fit. Role was 70% ML, 30% agentic."
→ Should call add_memory, confirm it was saved

Test 5 — Recalling a memory:
"What did I note today?"
→ Should call recall_memory, return what was just saved

Test 6 — Multi-skill conversation:
"I'm looking at a job at Google DeepMind as a Research Scientist — ML infrastructure. Should I apply? Look at my profile and give me an honest opinion."
→ Should call get_my_profile, reason about your profile vs the role, give a specific recommendation
```

---

## Understanding What You've Built

```
┌──────────────────────────────────────────────────────────┐
│              YOUR OPENCLAW SYSTEM — END OF MODULE 2      │
│                                                          │
│  Your Phone (Telegram)                                   │
│         │                                                │
│         │ message                                        │
│         ▼                                                │
│  OpenClaw Gateway (ws://127.0.0.1:18789)                 │
│         │                                                │
│         │ route to agent runtime                         │
│         ▼                                                │
│  Agent Runtime                                           │
│  ├── Reads: MEMORY.md (who you are)                      │
│  ├── Loads: Active skills list from config               │
│  │                                                       │
│  │   BUILT-IN SKILLS (activated):                        │
│  ├── web-search        ← real-time internet access       │
│  ├── url-reader        ← read any webpage                │
│  ├── memory-write      ← save notes                      │
│  ├── memory-read       ← recall notes                    │
│  ├── read-file         ← read local files                │
│  │                                                       │
│  │   YOUR CUSTOM SKILLS (built today):                   │
│  ├── get_github_profile  ← your actual repos             │
│  ├── get_my_profile      ← your MEMORY.md on demand      │
│  ├── add_memory          ← save things to remember       │
│  └── recall_memory       ← retrieve saved notes          │
│         │                                                │
│         │ response                                       │
│         ▼                                                │
│  Back to your phone                                      │
└──────────────────────────────────────────────────────────┘
```

This is the infrastructure that **every module from here** plugs into:
- Module 3: Add a Research Agent skill
- Module 4: Add a Portfolio skill
- Module 5: Add a Data Analysis skill
- Module 7: Add Job Application skills (the end goal)
- Module 8: Connect them all into a multi-agent orchestrator

Each module = more skills in the runtime above. Same infrastructure. Growing capability.

---

## The Skill-Building Pattern (Memorise This)

Every time you build a new AgentSkill, follow this pattern:

```
1. DEFINE THE GOAL
   "I want my agent to be able to [do X]"

2. WRITE THE SKILL FILE
   → exports: skill (definition) + handler (implementation)
   → description: be very specific about WHEN to use it

3. REGISTER IN CONFIG
   → Add skill name + file path to ~/.openclaw/config.json

4. RESTART
   → pnpm dev

5. TEST IN TELEGRAM
   → Ask a natural language question that should trigger the skill
   → Does the agent call it? Does it return useful output?

6. ITERATE
   → Improve the description if the agent calls it at wrong times
   → Improve the handler if the output isn't useful enough
```

You'll repeat this loop dozens of times across this course. By Module 7, you'll do it in 15 minutes per skill.

---

## Checkpoint ✓

Before moving to Module 3:
- [ ] OpenClaw starts with `pnpm dev` and responds to Telegram messages
- [ ] At least 5 built-in skills are activated (web-search, url-reader, memory-write, memory-read, read-file)
- [ ] MEMORY.md is filled in with your real details (not placeholder text)
- [ ] `get_github_profile` works — asking "what are my GitHub projects" returns your actual repos
- [ ] `add_memory` and `recall_memory` work — save a note, then recall it
- [ ] You can write a new AgentSkill without looking at a reference (skill object + handler function)
- [ ] You understand why the `description` field is actually a prompt to the LLM

> 💡 **You now have a personal AI agent living on your phone, aware of who you are, able to search the web, read your GitHub, and remember things you tell it. This is your launchpad. Every module adds more power to this exact setup.**

**Modules 3 and 4 build specialised skills. Module 7 connects them into your job application engine. You're building toward something real.**
