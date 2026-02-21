# Module 5 — Use Case 3: Data Analysis Agent
### Days 15–18 · Folder: `~/agent-course/module-5`
### 🏆 Portfolio Case Study: "Autonomous Data Analysis Agent"

---

## What You'll Build
An agent that accepts a CSV file, autonomously explores it, writes and executes Python analysis code, interprets the results, and produces an executive report — all without you writing a single line of analysis. You give it data; it gives you insights.

**New concept:** Code execution as a tool — the agent writes code and runs it.

---

## Day 15 — The Code Execution Pattern

### Why This Is Powerful

Most business questions about data follow a pattern:
1. "What's trending in this data?"
2. "Are there anomalies?"
3. "What correlates with [outcome]?"
4. "What would you recommend based on this?"

Traditionally: you write the analysis. With a code-executing agent: it writes and runs the analysis, reads the output, and interprets it. This is exactly what tools like Code Interpreter in ChatGPT do — and you're going to build your own version.

### Build the Code Execution Tool

> 💬 **Cursor Agent — Cmd+I**
> _"Create a Python file called `code_executor.py`. Build a safe Python code execution tool that: (1) Accepts a string of Python code. (2) Executes it in a restricted environment where these are available: pandas (as pd), numpy (as np), matplotlib.pyplot (as plt), scipy.stats, and the variable `df` which will be set before each call. (3) Captures stdout and any matplotlib figures — save figures as PNG files to an `analysis_outputs/` folder. (4) Returns a string containing: the stdout output, any errors (formatted clearly), and a list of figure filenames saved. (5) Has a hard timeout of 30 seconds — kill the process if it runs longer. (6) Blocks any file writes outside the `analysis_outputs/` folder and any network calls. Include a docstring explaining the security considerations."_

### Build the Analysis Agent

> 💬 **Cursor Agent — Cmd+I**
> _"Create a Python file called `analysis_agent.py`. Build a LangGraph agent that: (1) Accepts a CSV file path as input. (2) Has these nodes: `load_data` — loads the CSV with pandas, stores df in state, produces a summary (shape, dtypes, null counts, head(5)). `plan_analysis` — LLM looks at the data summary and produces a numbered analysis plan: 5-7 specific analyses to run (e.g. 'Check distribution of numeric columns', 'Identify top correlations', 'Find outliers using IQR', 'Plot time series if date column exists'). `execute` — for each planned analysis, writes Python pandas/matplotlib code and runs it using code\_executor.py, storing results. `interpret` — LLM reads all outputs and writes plain-English interpretations. `report` — assembles everything into a markdown executive report with sections: Data Overview, Key Findings (numbered), Visualisations (list of saved files), Recommended Actions, Data Quality Notes. (3) Save the report to `analysis_outputs/report-[filename]-[date].md`. Load API key from .env."_

---

## Day 16 — Testing and Improving

### Get Test Data

Download some sample CSVs to test:
```bash
# UK jobs data from ONS (Office for National Statistics)
curl -o test_jobs.csv "https://people.sc.fsu.edu/~jburkardt/data/csv/addresses.csv"

# Or generate synthetic data:
```

> 💬 **Cursor Agent — Cmd+I**
> _"Create a Python script `generate_test_data.py` that creates three CSV files for testing: (1) `sales_data.csv` — 500 rows of synthetic sales data with columns: date (last 2 years), product, region, revenue, units\_sold, customer\_segment. Include realistic patterns: seasonal trends, one region underperforming, one product declining. (2) `job_postings.csv` — 200 rows of synthetic job posting data with columns: title, company, location, salary\_min, salary\_max, skills\_required, posted\_date, remote. Include patterns relevant to a data scientist looking at the market. (3) `model_metrics.csv` — 100 rows of ML experiment tracking data with columns: experiment\_id, model\_type, accuracy, precision, recall, f1, training\_time\_seconds, dataset\_size, feature\_count. Make the data realistic — not perfectly clean."_

Test with each file:
```bash
python analysis_agent.py test_jobs.csv
python analysis_agent.py job_postings.csv
python analysis_agent.py model_metrics.csv
```

### Fix the Common Failures

> 💬 **Cursor Agent — Cmd+I**
> _"My analysis agent sometimes generates code that fails because: (1) it assumes column names that don't exist, (2) it tries to plot when there's no numeric data to plot, (3) it crashes on null values. Update the `execute` node to: before running each piece of code, add a preamble that prints available columns, dtypes, and null counts so the generated code can reference them. If code execution fails, have the agent rewrite the code once with the error message as context. If it fails twice, skip that analysis and note it in the report."_

---

## Day 17 — OpenClaw Integration + File Upload

### Handle File Uploads via Telegram

> 💬 **Cursor Agent — Cmd+I**
> _"Create an OpenClaw AgentSkill TypeScript file called `data-analyst.ts`. Skill name: 'analyse\_csv'. Description: 'Performs autonomous exploratory data analysis on a CSV file. Produces a full executive report with statistical findings, visualisations, and recommendations.' Parameters: one required string 'file\_path' pointing to a local CSV file. The handler calls analysis\_agent.py with the file path as a subprocess, waits for completion (up to 120 seconds), and returns the report text. Also create a second skill `list\_analysis\_outputs` that lists all files in the analysis\_outputs/ folder so the user can see what's been generated."_

### Test from Telegram

Send to your agent:
- `Analyse the file at ~/agent-course/module-5/job_postings.csv`

---

## Day 18 — Polish + Portfolio Case Study

### Add Formatting and Confidence Scores

> 💬 **Cursor Agent — Cmd+I**
> _"Update the `report` node in analysis\_agent.py to add: (1) A confidence score for each key finding (High/Medium/Low) with one sentence of reasoning. High = finding supported by strong statistical evidence; Medium = pattern observed but small sample; Low = interesting but needs more data. (2) A 'What To Do Next' section with 3 specific, actionable recommendations — not vague ('investigate further') but specific ('Run a regression of revenue against region and season to quantify the Q4 North effect'). (3) A one-paragraph 'Analyst's Note' at the top written in first person from the perspective of a senior data scientist who just ran this analysis."_

### Portfolio Case Study Entry

> 💬 **Cursor Agent — Cmd+I**
> _"Write a projectCaseStudies.js entry for 'data-analysis-agent'. Summary: an autonomous agent that analyses any CSV and produces a board-ready executive report in under 3 minutes. Problem: data exploration is repetitive and time-consuming — a typical EDA takes 2-4 hours even for experienced analysts. Methodology: LangGraph state machine, LLM-generated analysis plans, sandboxed pandas/matplotlib code execution, iterative error recovery, structured report generation. Results: produces full EDA reports with statistical findings, visualisations, and recommendations in 2-3 minutes, handles messy real-world data with null handling and error recovery. Value: directly replicable for any business intelligence, analytics automation, or data reporting use case."_

---

## Checkpoint ✓

- [ ] Agent analyses all three test CSVs without crashing
- [ ] Reports are saved as well-formatted markdown
- [ ] Error recovery works when generated code fails
- [ ] OpenClaw skill works from Telegram
- [ ] Case study entry added to portfolio
- [ ] Committed to GitHub

**This is a production-grade skill. Companies pay consultants to do what this agent does in 3 minutes.**
