# Module 7 — The LinkedIn Job Application Engine
### Days 22–26 · Folder: `~/agent-course/module-7`
### 🏆 The Main Project

---

## What You'll Build
A **semi-automated job application engine** that:
1. Searches LinkedIn for roles matching your criteria
2. Scores each role against your profile (1–10 with reasoning)
3. For matched roles: researches the company, retrieves your relevant experience, writes a tailored cover letter, and pre-fills the Easy Apply form
4. Sends you a Telegram summary with all context — you review and reply `YES` or `SKIP`
5. On `YES`: submits the application and logs it to a tracking sheet
6. On `SKIP`: logs the rejection reason so the agent learns your preferences

**Why semi-automated (not fully automated):**
- LinkedIn bans accounts that apply too fast — this is your personal account
- Applications reviewed by a human get significantly higher response rates
- The agent does the 95% grunt work; you do the 5% quality gate

---

## Day 22 — Architecture and Profile Setup

### The Full System Map

```
TRIGGER (scheduled or on-demand)
         │
         ▼
┌─────────────────────┐
│   JOB FINDER        │
│                     │
│  Playwright opens   │
│  LinkedIn, runs     │
│  your saved search, │
│  collects job URLs  │
└──────────┬──────────┘
           │ list of job URLs
           ▼
┌─────────────────────┐
│   JOB SCORER        │  ← Uses your MEMORY.md profile
│                     │
│  For each job:      │
│  - Fetch JD         │
│  - Score 1-10       │
│  - Give reasoning   │
│  - Flag deal-        │
│    breakers         │
└──────────┬──────────┘
           │ filtered jobs (score ≥ 7)
           ▼
┌─────────────────────┐
│  APPLICATION PREP   │  ← Uses Module 4 RAG + Module 6 research
│                     │
│  For each match:    │
│  - Company brief    │
│  - Relevant exps    │
│  - Cover letter     │
│  - Easy Apply data  │
└──────────┬──────────┘
           │ prepared application packages
           ▼
┌─────────────────────┐
│  HUMAN REVIEW       │  ← YOU are here
│  (Telegram)         │
│                     │
│  "Found 3 matches.  │
│   Best: [Company]   │
│   Score: 9/10       │
│   Cover letter ✓    │
│   Apply? YES/SKIP"  │
└──────────┬──────────┘
           │ YES
           ▼
┌─────────────────────┐
│  APPLICATOR         │
│                     │
│  Playwright fills   │
│  Easy Apply form,   │
│  attaches cover     │
│  letter, submits    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  TRACKER            │
│                     │
│  Logs to Google     │
│  Sheets: company,   │
│  role, date, score, │
│  status             │
└─────────────────────┘
```

### Set Up Your Search Profile

Update your MEMORY.md with very specific job preferences:

> 💬 **Cursor Prompt**
> _"Help me write a detailed `JOB_SEARCH_PROFILE` section for my MEMORY.md. This section is used by an AI agent to score job postings. Include: TARGET\_ROLES (list of exact job titles to target — e.g. 'Senior Data Scientist', 'ML Engineer', 'AI/ML Platform Engineer', 'Agentic AI Engineer'), MUST\_HAVE (non-negotiable requirements — e.g. Python in JD, remote or hybrid, EU right to work accepted), DEAL\_BREAKERS (instant disqualify — e.g. no visa sponsorship, no finance sector, no 100% on-site), NICE\_TO\_HAVE (things that increase score — e.g. uses LangChain/LangGraph, Series B+ startup, mission-driven company), TARGET\_SALARY (minimum and ideal), LOCATION (cities acceptable, remote preference), COMPANY\_SIZE (preferred range). Format as YAML inside the markdown for easy parsing."_

---

## Day 23 — The Job Finder

### LinkedIn Scraping (Respectfully)

> **⚠️ Important:** This uses Playwright to control a real browser session with your actual login — not an API or scraping service. Apply thoughtfully — not hundreds of applications per day. The human-in-the-loop step is your safety valve.

> 💬 **Cursor Prompt**
> _"Create a Python file called `job_finder.py`. Use Playwright (async) to: (1) Launch a Chromium browser in non-headless mode (visible) so you can see what it does. (2) Load saved LinkedIn cookies from a file `linkedin_session.json` to stay logged in (if the file exists). (3) Navigate to LinkedIn Jobs with a search URL built from parameters: keywords (e.g. 'data scientist agentic AI'), location, date\_posted (last 7 days), remote filter. (4) Scroll to load all jobs on the page (max 25). (5) For each job card, extract: job title, company name, location, job URL, and whether Easy Apply is available. (6) Save results to `found_jobs.json`. (7) If not logged in (redirected to login page), pause and print 'Please log in to LinkedIn in the browser window, then press Enter'. After Enter, save the session cookies to `linkedin_session.json` for future use. The cookie save ensures you only need to log in once."_

> 💬 **Follow-up Cursor Prompt**
> _"Add a function `fetch_job_description(url: str)` to job\_finder.py that: navigates to the job URL, clicks 'See more' if present, extracts the full job description text, and returns it as a clean string. Also extract: the company size (if shown), applicant count (if shown), and whether the 'Easy Apply' button exists."_

### First Run

```bash
cd ~/agent-course/module-7
source ../venv/bin/activate
python job_finder.py --keywords "data scientist" --location "London" --remote "true"
```

The browser will open. If you're not logged in, log in manually. After that, it runs automatically.

---

## Day 24 — The Scorer and Application Prep

### Job Scorer Agent

> 💬 **Cursor Prompt**
> _"Create a Python file called `job_scorer.py`. It should: (1) Load `found_jobs.json`. (2) Load the JOB\_SEARCH\_PROFILE section from MEMORY.md (read the file, extract the YAML block between JOB\_SEARCH\_PROFILE markers). (3) For each job that has Easy Apply enabled, fetch the full job description using `fetch_job_description` from job\_finder.py. (4) Use GPT-4o-mini to score each job 1-10 against the profile. The prompt should include: the YAML profile, the job description, and instruction to return a JSON object with: score (int), reasoning (str, 2-3 sentences), deal\_breakers\_hit (list), strengths (list of 3), gaps (list). (5) Filter to jobs with score >= 7. (6) Sort by score descending. (7) Save filtered results to `scored_jobs.json`. Print a summary table: job title, company, score, top reason."_

### Application Prep

> 💬 **Cursor Prompt**
> _"Create `application_prep.py`. For each job in scored\_jobs.json: (1) Research the company using the research skill from module-3 (import and call it directly as a Python function). (2) Retrieve relevant portfolio experience from the Chroma DB in module-4 using the retriever. (3) Generate a tailored cover letter using this prompt: 'Write a 3-paragraph cover letter for [job title] at [company]. Para 1: Why this specific company (use the company research). Para 2: Why I\\'m a strong fit — reference 2 specific projects from the retrieved portfolio context. Para 3: Forward-looking — what I\\'d bring to this specific role. Tone: confident, specific, human. No clichés. Under 300 words.' (4) Save each application package as `applications/[company]-[role]-[date].json` containing: job details, score, company brief, cover letter, and retrieved experience snippets."_

---

## Day 25 — Human Review via Telegram + Submission

### The Review Flow

> 💬 **Cursor Prompt**
> _"Create an OpenClaw AgentSkill TypeScript file called `job-review.ts`. This skill coordinates the entire review flow: (1) Skill name: `present_job_for_review`. Parameters: required string `application_package_path`. (2) Read the application package JSON. (3) Format a clear Telegram message: '🎯 Job Match Found\n\n[Company] — [Role]\n📊 Score: [X]/10\n💡 [Top reason from scorer]\n\n✅ Strengths: [list]\n⚠️ Gaps: [list]\n\n📝 Cover letter preview:\n[First 150 chars of cover letter]...\n\nReply YES to apply, SKIP to pass, or DETAIL for full cover letter.' (4) Wait for the user's reply. (5) If YES: call the applicator skill. If DETAIL: send the full cover letter and ask again. If SKIP: ask 'Why skipping? (salary/role/company/other)' and log the reason to a SKIP\_LOG.md for future preference learning."_

### The Applicator

> 💬 **Cursor Prompt**
> _"Create `applicator.py`. Given an application package JSON and the job URL: (1) Open the job page with Playwright using saved session cookies. (2) Click the Easy Apply button. (3) Fill in each form field — use the profile from MEMORY.md for standard fields (name, email, phone, LinkedIn URL). (4) For free-text questions like 'Why are you interested in this role?', use the cover letter intro paragraph. (5) For 'How many years of experience do you have with X?' — answer based on profile. (6) Before clicking Submit: take a screenshot and save it as `applications/[company]-[role]-screenshot.png`, then PAUSE and print 'Ready to submit to [company]. Screenshot saved. Press Enter to submit or Ctrl+C to cancel.' (7) After submit: confirm success, return the application status. This pause is the human safety gate."_

---

## Day 26 — Tracking + Automation Schedule

### Google Sheets Tracker

> 💬 **Cursor Prompt**
> _"Create `tracker.py` that logs application outcomes to Google Sheets. (1) Use the Google Sheets API with a service account (show me how to set up the credentials). (2) After each application (submit or skip), write a row to a sheet called 'Applications' with columns: Date, Company, Role, Score, Status (Applied/Skipped), Skip Reason, Cover Letter Used (Y/N), Response Received (blank initially), Notes. (3) Create a function `update\_status(company, role, new\_status, notes)` for updating rows when responses come in. (4) Create a function `weekly\_summary()` that reads the sheet and returns: total applied, total skipped, response rate, top skipped reasons (to improve MEMORY.md targeting)."_

### Daily Run Schedule (Optional)

> 💬 **Cursor Prompt**
> _"Create a shell script `run_job_engine.sh` that runs the full job search pipeline in sequence: job\_finder.py, job\_scorer.py, application\_prep.py, then for each prepared application calls the OpenClaw skill to present it for review. Add a check at the start: if it's before 8am or after 8pm, exit with a message 'Job engine only runs between 8am and 8pm'. Show me how to add this as a macOS launchd job to run every day at 9am."_

---

## Checkpoint ✓

- [ ] `job_finder.py` finds and saves 10+ jobs per run
- [ ] `job_scorer.py` scores correctly — deal-breaker jobs score below 5
- [ ] Cover letters are specific to each company (not generic)
- [ ] Telegram review flow works — YES/SKIP/DETAIL all work
- [ ] Applicator shows screenshot before submitting
- [ ] Google Sheets tracker updates after each action
- [ ] You've actually applied to at least one job through the engine

**This is the capstone of Weeks 1–3. You built it from scratch. Now let's make it a true multi-agent system.**
