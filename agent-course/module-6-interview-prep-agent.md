# Module 6 — Use Case 4: Interview Prep Agent
### Days 19–21 · Folder: `~/agent-course/module-6`
### 🏆 Portfolio Case Study: "60-Second Interview Prep Agent"

---

## What You'll Build
Send your agent a job description. In 60 seconds it: researches the company, analyses the role requirements, cross-references your portfolio (from Module 4), generates STAR-format answers for the top 5 questions you'll likely be asked, and delivers a personalised prep sheet. You use this every time before an interview.

**New concept:** Combining multiple agents + shared context — your first taste of multi-agent orchestration.

---

## Day 19 — The Prep Pipeline

### Design First

Before writing any code, design the system:

```
Input: Job description text + Company name
         │
         ├──────────────────────────────────────────┐
         │                                          │
         ▼                                          ▼
┌─────────────────┐                      ┌──────────────────┐
│ COMPANY         │                      │ JD ANALYSER      │
│ RESEARCHER      │                      │                  │
│ (Module 3       │                      │ - Extract must-  │
│  research skill)│                      │   have skills    │
│                 │                      │ - Extract likely │
│ - What they do  │                      │   interview qs   │
│ - Tech stack    │                      │ - Identify role  │
│ - Culture/news  │                      │   level & scope  │
│ - Recent raises │                      └────────┬─────────┘
└────────┬────────┘                               │
         │                                        │
         └────────────────┬───────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   CONTEXT ASSEMBLER   │
              │                       │
              │  company info +       │
              │  JD analysis +        │
              │  my portfolio (RAG)   │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   PREP SHEET WRITER   │
              │                       │
              │  STAR answers ×5      │
              │  Questions to ask     │
              │  Red flags to probe   │
              │  Salary guidance      │
              └───────────────────────┘
```

> 💬 **Cursor Prompt**
> _"Create a Python file called `interview_prep_agent.py`. Using LangGraph, build a multi-node pipeline: (1) `analyse_jd` node — takes job description text, extracts: job title, required skills (must-have vs nice-to-have), seniority level, 5 likely interview questions based on the role. (2) `research_company` node — runs web search for: '[company] tech stack', '[company] engineering culture', '[company] recent news 2026', '[company] glassdoor reviews summary'. Synthesise into a company brief. (3) `retrieve_my_experience` node — uses the Chroma vector DB from module-4 (path: `../module-4/portfolio_db`) to find the most relevant project experience for each required skill. (4) `write_prep_sheet` node — generates a full markdown prep sheet with: Company Overview (3 bullets), Role Analysis (skills match percentage + gaps), 5 STAR-format answers grounded in my real projects, 5 Questions To Ask The Interviewer, Salary Negotiation Note (based on role level and market research), Red Flags to Watch For. (5) Save to `prep_sheets/[company]-[date].md` and print the path."_

---

## Day 20 — Test and Refine

### Test with Real Job Descriptions

Find 3 real job descriptions on LinkedIn for roles you're genuinely interested in. Paste them in and run:

```bash
python interview_prep_agent.py --company "Stripe" --jd "$(cat stripe_jd.txt)"
```

Or create an interactive mode:

> 💬 **Cursor Prompt**
> _"Add an interactive mode to interview\_prep\_agent.py: when run without arguments, it asks the user to: (1) Type or paste the company name. (2) Type or paste the full job description (press Enter twice to finish). Then runs the pipeline and opens the output file in the default text editor when done."_

### Improve STAR Answer Quality

> 💬 **Cursor Prompt**
> _"The STAR answers in my interview prep agent are too generic. Update the `write\_prep\_sheet` node's prompt to: (1) Ground every answer in a specific, named project from my portfolio (retrieved from the vector DB). (2) Include specific numbers and metrics where possible (use placeholders like [X%] if the vector DB doesn't have exact figures, but flag them). (3) Keep each answer to 90-120 seconds of speaking time. (4) After each answer, add a 'Follow-up likely' line suggesting the most probable follow-up question."_

---

## Day 21 — OpenClaw Skill + Automation

### Make It Available on Telegram

> 💬 **Cursor Prompt**
> _"Create an OpenClaw AgentSkill TypeScript file called `interview-prep.ts`. Skill name: 'prep\_for\_interview'. Description: 'Prepares a comprehensive interview prep sheet for a specific company and role. Researches the company, analyses the job description, and generates STAR-format answers grounded in my real project experience.' Parameters: required string 'company\_name', required string 'job\_description'. Handler spawns interview\_prep\_agent.py, returns the prep sheet content."_

From Telegram:
- `Prep me for an interview at [Company] for this role: [paste JD]`

### Add a Quick Mode

> 💬 **Cursor Prompt**
> _"Add a `quick_mode` flag to interview\_prep\_agent.py. When True, skip the company research step (saves ~60 seconds), use cached company info if available, and reduce to 3 STAR answers instead of 5. Aim for under 20 seconds total. When False (default), run the full pipeline. Expose this as a `--quick` CLI flag and a 'quick' parameter in the OpenClaw skill."_

### Portfolio Case Study Entry

> 💬 **Cursor Prompt**
> _"Write a projectCaseStudies.js entry for 'interview-prep-agent'. Summary: a multi-agent system that delivers a personalised interview prep sheet for any role in under 60 seconds. Problem: interview preparation is time-intensive and generic advice doesn't connect your actual experience to the role's specific requirements. Methodology: LangGraph multi-node pipeline combining JD analysis, live company research, RAG-based portfolio retrieval, and structured STAR answer generation. Results: generates role-specific prep sheets in 45-90 seconds, STAR answers grounded in real project data, includes salary guidance and red flags. Value: demonstrates multi-agent orchestration, RAG retrieval, and structured generation — the exact capability stack enterprise AI teams are hiring for."_

---

## Checkpoint ✓

- [ ] Agent generates prep sheets for 3+ different companies/roles
- [ ] STAR answers reference your actual projects by name
- [ ] OpenClaw skill works from Telegram
- [ ] Quick mode works in under 20 seconds
- [ ] Case study entry in portfolio
- [ ] Committed to GitHub

**You've now built four working agents. Week 4 is where it all comes together.**
