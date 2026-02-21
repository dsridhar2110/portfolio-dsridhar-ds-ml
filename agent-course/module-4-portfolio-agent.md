# Module 4 — Use Case 2: Portfolio Q&A Agent (RAG)
### Days 12–14 · Folder: `~/agent-course/module-4`
### 🏆 Portfolio Case Study: "RAG-Powered Personal Portfolio Agent"

---

## What You'll Build
An agent that deeply knows your work. It reads all your GitHub repos, READMEs, code, and your MEMORY.md, stores them in a **vector database**, and can answer any question about your projects — with sources. You'll use it to prepare for interviews, generate project summaries, and answer recruiter questions automatically.

**New concept:** RAG (Retrieval-Augmented Generation) — the most important pattern in enterprise AI.

---

## Day 12 — Understanding RAG

### Why RAG Exists

An LLM's knowledge is frozen at its training cutoff. It doesn't know your projects. You could put everything in the prompt (context window), but that's expensive and has limits.

**RAG solves this:**

```
At index time (once):
  Your documents → split into chunks → embed (convert to numbers) → store in vector DB

At query time (every question):
  Your question → embed → find the most similar chunks → put ONLY those in the prompt → LLM answers
```

The LLM only sees the relevant parts of your knowledge base. It's fast and cheap.

### Build the Knowledge Base

> 💬 **Cursor Agent — Cmd+I**
> _"Create a Python file called `build_knowledge_base.py`. It should: (1) Use the GitHub API to fetch all public repos for the username in my .env file. (2) For each repo, fetch the README.md content and the list of files. (3) For repos with Python files, fetch the content of the main .py files (top 3 by size, max 5000 chars each). (4) Combine repo name, description, README, and code into a single document per repo. (5) Also load my MEMORY.md from a local file path passed as a command-line argument. (6) Split all documents into chunks of 1000 characters with 200 character overlap using LangChain's RecursiveCharacterTextSplitter. (7) Embed all chunks using OpenAI's text-embedding-3-small model. (8) Store in a Chroma vector database persisted to a local folder called `portfolio_db`. (9) Print progress as it runs: 'Indexing repo: [name]'. Load API key from .env."_

Run it:
```bash
python build_knowledge_base.py ~/.openclaw/workspaces/default/MEMORY.md
```

This takes 2-3 minutes the first time. You'll see all your repos being indexed.

---

## Day 13 — The Q&A Agent

### Build the Retrieval Agent

> 💬 **Cursor Agent — Cmd+I**
> _"Create a Python file called `portfolio_agent.py`. Build a RAG-based conversational agent using LangChain: (1) Load the persisted Chroma vector database from `portfolio_db`. (2) Create a retriever that fetches the top 5 most relevant chunks for any query. (3) Build a ConversationalRetrievalChain with: ChatOpenAI gpt-4o-mini as the LLM, the retriever above, a custom system prompt that says 'You are Deekshita Sridhar's portfolio assistant. Answer questions about her projects, skills, and experience using ONLY the provided context. If the answer isn't in the context, say so clearly. Always mention which project or document you're drawing from.' (4) Add ConversationBufferMemory so it remembers the conversation context. (5) Create a main() loop for interactive Q&A. (6) After each answer, print the source documents used."_

Test with realistic recruiter questions:
- _"What's your most technically complex project?"_
- _"Do you have experience with recommender systems?"_
- _"Tell me about your NLP work"_
- _"Which of your projects used the largest dataset?"_
- _"What's the most recent project you've worked on?"_

### OpenClaw Skill: Auto-Answer Recruiter Questions

> 💬 **Cursor Agent — Cmd+I**
> _"Create an OpenClaw AgentSkill TypeScript file called `portfolio-qa.ts`. Skill name: 'answer\_about\_my\_work'. Description: 'Answers questions about Deekshita\\'s projects, skills, and experience using her actual portfolio and GitHub repos. Use this when someone asks about specific projects, technical experience, or past work.' Parameter: one required string 'question'. The handler spawns portfolio\_agent.py as a subprocess, sends the question via stdin, reads the answer from stdout, and returns it."_

---

## Day 14 — Interview Prep Mode

### Add a Structured Interview Q&A Mode

> 💬 **Cursor Agent — Cmd+I**
> _"Add a function to portfolio\_agent.py called `generate_interview_answers(job_description: str)`. It should: (1) Take a job description as input. (2) Extract the 5 most important technical requirements from the JD using the LLM. (3) For each requirement, retrieve relevant context from the vector DB about matching experience. (4) Generate a STAR-format answer (Situation, Task, Action, Result) for each requirement, grounded in real project details from the vector DB. (5) Output a markdown document: 'Interview Prep: [Job Title]' with all 5 answers. Save it to `interview_preps/[company]-[date].md`."_

Test it by pasting a real job description you're interested in.

### Portfolio Case Study Entry

> 💬 **Cursor Agent — Cmd+I**
> _"Write a projectCaseStudies.js entry for 'portfolio-agent'. Summary: RAG-powered agent that answers any question about my work using my actual GitHub repos and project notes. Problem: recruiters ask about specific projects during screening calls and it's hard to recall precise details under pressure. Methodology: GitHub API ingestion, LangChain document splitting, OpenAI embeddings, Chroma vector store, ConversationalRetrievalChain with source citation. Results: retrieves relevant project context in under 2 seconds, generates STAR-format interview answers grounded in real project data, supports multi-turn conversation. Value: directly applicable to enterprise knowledge base, internal documentation search, and customer support RAG systems."_

---

## Checkpoint ✓

- [ ] `build_knowledge_base.py` has indexed all your repos successfully
- [ ] `portfolio_agent.py` answers project questions accurately with sources
- [ ] You've tested it with 10+ realistic recruiter questions
- [ ] It generates STAR-format interview answers from a job description
- [ ] OpenClaw skill works from Telegram
- [ ] Case study entry written and added to portfolio
- [ ] Committed to `agent-projects` repo

**RAG is the most used enterprise AI pattern. You now understand it end-to-end.**
