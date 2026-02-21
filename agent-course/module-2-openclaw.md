# Module 2 — OpenClaw Setup & Your First AgentSkill
### Days 6–8 · Folder: `~/agent-course/module-2`

---

## What You'll Build
- OpenClaw running on your Mac, connected to Telegram (or WhatsApp)
- A custom **AgentSkill** that lets your OpenClaw agent read your GitHub profile and talk about your projects
- You'll be able to open Telegram, message your agent, and get back real information about your own work

By Day 8, your personal AI agent lives on your phone.

---

## Day 6 — Installing OpenClaw

OpenClaw is an open-source, self-hosted agent platform. It runs on your Mac, stays alive in the background, and lets you reach your agent through WhatsApp, Telegram, Discord, iMessage, Slack, and more.

### Step 1: Install

```bash
# Clone OpenClaw
git clone https://github.com/openclaw/openclaw.git ~/openclaw
cd ~/openclaw

# Install dependencies
pnpm install

# First-time setup wizard
pnpm start setup
```

The setup wizard will ask you:
- Which messaging platform to connect (choose **Telegram** for easiest setup)
- Which LLM to use (choose **OpenAI** for now, enter your API key)
- Where to store your workspace (accept the default: `~/.openclaw/`)

### Step 2: Connect Telegram

1. Open Telegram on your phone
2. Search for **@BotFather**
3. Send `/newbot`
4. Name it: `DeekshitaAgent` (or anything you like)
5. BotFather gives you a **bot token** — copy it
6. In the OpenClaw setup, enter this token when asked for your Telegram bot token

### Step 3: Start OpenClaw

```bash
cd ~/openclaw
pnpm dev
```

You'll see:
```
✓ Gateway running on ws://127.0.0.1:18789
✓ Telegram connected
✓ Agent ready
```

Open Telegram, find your new bot, and send: `Hello`

Your agent should respond. **You are now talking to an AI running on your own Mac from your phone.**

### Understanding the OpenClaw Folder Structure

```
~/.openclaw/
  workspaces/
    default/
      MEMORY.md          ← Long-term memory (you write here)
      memory/            ← Daily notes (agent writes here)
      credentials/       ← Stored API keys
  extensions/
    tools/               ← Your custom AgentSkill plugins go here
    channels/            ← Custom messaging platform connectors
    providers/           ← Custom LLM providers
```

### Step 4: Set Up Your MEMORY.md

This is the most important file in OpenClaw. It's what your agent reads to know who it's working for. Open `~/.openclaw/workspaces/default/MEMORY.md` and fill it in:

> 💬 **Cursor Prompt**
> _"I need to write a MEMORY.md file for my OpenClaw agent. This file tells the agent about me so it can help me effectively. Write a comprehensive MEMORY.md that includes the following sections: (1) Identity — name Deekshita Sridhar, Data Scientist and Agentic AI Engineer, based in [your city]. (2) Career Goals — actively looking for roles in agentic AI, data science, ML engineering; prefer remote or hybrid; interested in companies using LLMs in production. (3) Technical Profile — Python, LangChain, LangGraph, OpenClaw, scikit-learn, TensorFlow, PyTorch, SQL, PySpark, Tableau — list all skills from her portfolio. (4) Job Preferences — roles to target, roles to avoid, deal-breakers (e.g. no relocation, minimum salary, no financial sector). (5) Communication Style — how the agent should talk to me (direct, concise, no fluff). Format as clean markdown with clear headings."_

Fill in your real details. The more detailed this file, the smarter your agent becomes about you.

---

## Day 7 — Building Your First AgentSkill

An **AgentSkill** is a tool plugin you write for OpenClaw. It's a JavaScript or TypeScript file that the OpenClaw plugin loader discovers automatically. When your agent needs this capability, it calls your skill.

### Understanding the AgentSkill Interface

Every AgentSkill has this shape:

```typescript
// The skill definition — tells OpenClaw what this tool is
export const skill = {
  name: 'tool_name',
  description: 'What this tool does — the LLM reads this to decide when to use it',
  parameters: {
    // JSON Schema for the parameters the tool accepts
  },
}

// The skill handler — the function that runs when the agent calls the tool
export async function handler(params: Record<string, unknown>): Promise<string> {
  // Do the work
  // Return a string — the LLM reads this as the tool result
}
```

### Build the GitHub Profile Skill

Create `~/openclaw/extensions/tools/github-profile.ts`:

> 💬 **Cursor Prompt**
> _"Create a TypeScript file for an OpenClaw AgentSkill plugin called github-profile.ts. This skill should: (1) Export a `skill` object with name 'get\_github\_profile', a clear description that says it fetches the GitHub profile and recent repositories for a given username, and a parameters schema with one required string parameter 'username'. (2) Export an async `handler` function that: fetches the GitHub user profile from the GitHub API (https://api.github.com/users/{username}), fetches their public repos (sorted by last pushed, top 10), filters out forks, and returns a formatted markdown string with: the user's name, bio, followers count, total public repos, and a list of their top 10 repos with name, description, language, and star count. (3) Handle API errors gracefully and return a helpful error message. Use the native fetch API (Node.js 22+). Add a comment at the top explaining this is an OpenClaw AgentSkill."_

### Register the Skill

In `~/.openclaw/config.json`, add your skill:

> 💬 **Cursor Prompt**
> _"Show me how to register a custom tool plugin in an OpenClaw config.json file. The config should enable the tool called 'get\_github\_profile' from the extensions/tools/github-profile.ts file. Show me the minimal config structure needed."_

Restart OpenClaw:
```bash
# Ctrl+C to stop, then:
pnpm dev
```

Test it in Telegram:
- Send: `What projects do I have on GitHub?`
- Your agent should call the tool and return your actual repo list

---

## Day 8 — Making Your Agent Smarter About You

### Add a Job Search Preferences Skill

> 💬 **Cursor Prompt**
> _"Create a TypeScript OpenClaw AgentSkill file called `profile-context.ts`. This skill is called 'get\_my\_profile' and takes no parameters. When called, it reads the file at `~/.openclaw/workspaces/default/MEMORY.md` using Node.js fs/promises, and returns the entire content. This gives the agent access to all my personal context whenever it needs it. Add the OpenClaw skill interface (name, description, parameters as empty object). Handle the case where the file doesn't exist yet."_

### Add a Daily Agenda Skill

> 💬 **Cursor Prompt**
> _"Create an OpenClaw AgentSkill called `daily-log.ts` with the skill name 'add\_daily\_note'. It takes a required string parameter 'note'. When called, it appends the note with a timestamp to a file at `~/.openclaw/workspaces/default/memory/YYYY-MM-DD.md` (using today's date for the filename, creating the file if it doesn't exist). It returns 'Note saved.' This lets the agent remember things for me across sessions."_

### Test Your Full Setup

In Telegram, send these messages to your agent:
1. `Tell me about my GitHub projects` — should use github-profile skill
2. `What are my job preferences?` — should read MEMORY.md
3. `Remember: I had a call with [Company] today and it went well` — should log a note
4. `What do I have noted for today?` — should read today's memory file

---

## Understanding What Just Happened

You now have:

```
Your phone (Telegram)
        │
        │ sends message
        ▼
OpenClaw Gateway (running on your Mac)
        │
        │ routes to Agent Runtime
        ▼
Agent Runtime (LLM + your skills)
        │
        ├── Can call: get_github_profile
        ├── Can call: get_my_profile (MEMORY.md)
        ├── Can call: add_daily_note
        │
        │ formulates response
        ▼
OpenClaw Gateway
        │
        │ sends back to Telegram
        ▼
You read the response on your phone
```

This is the **infrastructure** that Modules 3–7 will plug into. Every agent skill you build from here lives here.

---

## Checkpoint ✓

Before moving to Module 3:
- [ ] OpenClaw is running and responding to messages in Telegram
- [ ] Your MEMORY.md is filled in with your real details
- [ ] The `get_github_profile` skill works — you can ask about your repos
- [ ] You understand what a skill's `description` field does (it's a prompt to the LLM)
- [ ] OpenClaw restarts cleanly: `pnpm dev`

**You now have a personal AI agent living on your phone. Time to teach it real skills.**
