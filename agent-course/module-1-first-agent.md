# Module 1 — Your First Python Agent
### Days 3–5 · Folder: `~/agent-course/module-1`

---

## What You'll Build
A Python agent called **"Ask DS"** — you give it a question, it searches the web, reads the results, and gives you a researched answer. It will have:
- A web search tool (DuckDuckGo)
- A "calculate" tool (runs Python maths)
- Short-term conversation memory
- A clean system prompt that gives it a personality

By the end of Day 5, you'll run it in your terminal and have a full back-and-forth conversation with an agent you built yourself.

---

## Day 3 — Tools and How They Work

### What Happens When an Agent Uses a Tool

1. You send a message: _"What's the current unemployment rate in the UK?"_
2. The LLM looks at its available tools and decides: _"I should use web\_search"_
3. It calls `web_search("UK unemployment rate 2026")`
4. The tool returns results
5. The LLM reads the results and formulates an answer
6. It sends the answer back to you

All of this happens in a loop called the **ReAct loop** (Reason → Act → Observe → Reason again).

### Build It: Step 1 — The Search Tool

In Cursor, click on the `module-1` folder in the Explorer panel (left sidebar) to make it the active context. Open Cursor Agent with `Cmd+I`, confirm the dropdown says "Agent", then paste:

> 💬 **Cursor Agent — Cmd+I**
> _"Create a file called `tools.py`. Define three LangChain tools using the @tool decorator: (1) `web_search(query: str)` — uses DuckDuckGo to search the web and returns the top 3 results as formatted text with title, link, and snippet. (2) `calculate(expression: str)` — safely evaluates a mathematical expression using Python's eval with a restricted namespace and returns the result as a string. (3) `get_current_date()` — returns today's date as a formatted string. Add docstrings to each function — LangChain uses these docstrings to explain the tool to the LLM, so make them clear and descriptive."_

Read the generated code carefully. Notice:
- The `@tool` decorator turns a regular function into a LangChain tool
- The docstring is what the LLM reads to know what the tool does — **it's part of the prompt**
- The function's return type should always be a string

### Build It: Step 2 — The Agent

> 💬 **Cursor Agent — Cmd+I**
> _"Create a file called `agent.py`. Import the tools from tools.py. Using LangChain, create a ReAct agent with the following: (1) Use ChatOpenAI with model gpt-4o-mini (cheaper for testing). (2) Load the API key from a .env file using python-dotenv. (3) Give the agent a system prompt that says it is a research assistant named DS, it is precise and cites its sources, and it always states if it's unsure about something. (4) Use the three tools from tools.py. (5) Add conversation memory using ConversationBufferWindowMemory with k=5 (last 5 exchanges). (6) Create a main() function that runs a loop: user types a message, agent responds, until user types 'quit'. Print the agent's response clearly."_

> 💬 **Follow-up Cursor Prompt (run this after seeing the code)**
> _"Add verbose=True to the agent so I can see its reasoning steps — which tools it calls and what it gets back. This is for learning purposes."_

In Cursor's terminal (`Ctrl+``), run:

```bash
cd ~/agent-course/module-1
source ../venv/bin/activate
python agent.py
```

Try asking:
- _"What is the current interest rate in the UK?"_
- _"What's 15% of 87,500?"_
- _"What did you tell me earlier?"_ (tests memory)

Watch the verbose output. You'll see the agent's reasoning: `Thought: I should search for... Action: web_search... Observation: ...`

**This is the ReAct loop.** You are watching an AI think.

---

## Day 4 — Understanding What You Built

### Exercise: Break It On Purpose

Try these inputs and observe what happens:

1. Ask something very recent: _"What happened in the news this morning?"_
2. Ask something ambiguous: _"Who won?"_
3. Ask something it definitely can't do: _"Book me a flight to London"_

> 💬 **Cursor Agent — Cmd+I**
> _"In agent.py, improve the system prompt to handle these edge cases better: (1) When asked about very recent events, it should state its search results may be a few days old. (2) When a query is ambiguous, it should ask a clarifying question before searching. (3) When asked to do something outside its capabilities, it should explain clearly what it can and can't do. Update the system prompt to reflect all three."_

### Exercise: Add a New Tool

> 💬 **Cursor Agent — Cmd+I**
> _"In tools.py, add a new tool called `read_webpage(url: str)`. It should: use the requests library to fetch the page, use BeautifulSoup to extract the main text content (stripping scripts, styles, and nav elements), truncate to 2000 characters, and return the cleaned text. Add a clear docstring. Then add this tool to the agent in agent.py."_

Test it: _"Go to https://en.wikipedia.org/wiki/Machine_learning and summarise the introduction in 3 bullet points"_

---

## Day 5 — Memory Patterns + Saving Conversations

### Understanding Memory Types

There are two types of memory you'll use constantly:

**Short-term (in-context):** The conversation history in the current session. Wiped when you restart. You used `ConversationBufferWindowMemory` — it keeps the last 5 exchanges.

**Long-term (persistent):** Information stored in a file or database that persists across sessions. You'll build this properly in Module 4 (RAG).

### Add Conversation Saving

> 💬 **Cursor Agent — Cmd+I**
> _"Update agent.py to add conversation persistence: (1) At the start of each session, load previous conversation history from a JSON file called `conversation_history.json` if it exists. (2) At the end of each user-agent exchange, append the pair to this file. (3) At startup, print how many previous conversations are loaded. (4) Add a command `/clear` that wipes the history file and starts fresh. (5) Add a command `/history` that prints the last 5 exchanges."_

### Final Challenge: Give It a Persona

> 💬 **Cursor Agent — Cmd+I**
> _"Rewrite the system prompt in agent.py to give the agent a stronger, more specific persona: it is a research assistant built by and for a Data Scientist named Deekshita. It specialises in data science, machine learning, agentic AI, and job market insights. It speaks in a direct, confident tone — concise but thorough. It always cites sources when it uses web search. It knows Deekshita is actively looking for roles in agentic AI and data science, so when relevant, it flags industry trends and job market observations."_

---

## What You Just Learned

| Concept | Where You Used It |
|---------|-------------------|
| Tools with `@tool` decorator | `tools.py` |
| ReAct reasoning loop | Watching verbose output |
| System prompt design | Giving the agent its personality |
| Short-term memory | `ConversationBufferWindowMemory` |
| Persistent history | `conversation_history.json` |
| Tool chaining | Agent decides to search then read a webpage |

---

## Checkpoint ✓

Before moving to Module 2:
- [ ] Your agent runs and responds intelligently
- [ ] You've watched the verbose ReAct loop output and understand what "Thought/Action/Observation" means
- [ ] You've added the `read_webpage` tool yourself
- [ ] You can explain to yourself what a system prompt is and why it matters
- [ ] Push your module-1 folder to a new GitHub repo called `agent-projects`

In Cursor's terminal (`Ctrl+``):

```bash
cd ~/agent-course
git init
git add module-1/
git commit -m "Module 1: first agent with web search, memory, and persona"
git remote add origin https://github.com/dsridhar2110/agent-projects.git
git push -u origin main
```

> 💡 **Cursor tip:** You can also use Cursor's built-in Source Control panel (the branch icon in the left sidebar) to stage, commit and push without touching the terminal.

**You have built an agent. Next: make it live on your phone via OpenClaw.**
