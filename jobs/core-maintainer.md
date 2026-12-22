---
layout: job
title: "Research Software Engineer (Core Maintainer)"
subtitle: "Primary technical maintainer for Every Eval Ever (EEE) and Evaluation Cards, open infrastructure used across industry, academia, and AI governance."
description: "Full-time, globally remote Research Software Engineer (Core Maintainer) at EvalEval Coalition ($75,000–$95,000 USD/year, multi-year grant-funded). Build and maintain Every Eval Ever and Evaluation Cards."
permalink: /jobs/core-maintainer/
image: /assets/img/site-banner.png
stylesheet: /assets/css/jobs.css
employment: "Full-time (1.0 FTE)"
funding: "Grant-funded (renewable, multi-year)"
location_short: "Remote (Global)"
compensation: "$75,000–$95,000 USD / year"
start_date: "Flexible (target Q1 2027)"
review_date: "Jan 11, 2027 (then rolling)"
apply_url: "https://docs.google.com/forms/d/e/1FAIpQLSf9XC1fKaINdOCRfJND-AuMGdUSih4UK55FGDbzCrsqZgc_oQ/viewform"
---

## About EvalEval and This Role

AI evaluation results are scattered across papers, leaderboards, and custom scripts, often missing the metadata needed to reproduce or compare them. The [EvalEval Coalition]({{ '/' | relative_url }}) is an independent coalition of 800+ researchers and practitioners building shared standards and open tools to fix that, governed by a [Steering Committee and Chairs]({{ '/about/' | relative_url }}). Our main projects, **Every Eval Ever (EEE)** ([GitHub](https://github.com/evaleval/every_eval_ever), [Hugging Face Datastore](https://huggingface.co/datasets/evaleval/EEE_datastore)) and **Evaluation Cards** ([eval.cards](https://eval.cards), [GitHub](https://github.com/evaleval/eval-cards)), index 300,000+ evaluation results and are used by Mercor, Red Hat, Hugging Face, and national AI Safety/Security Institutes.

As **Core Maintainer**, you will own the codebase, data pipelines, and schema standards, starting with automating our ~135 community pull requests per month (mostly data submissions and integrations). You will coordinate priorities with a Project Lead and Steering Committee liaison, work as a peer alongside our full-time [Program Manager]({{ '/jobs/program-manager/' | relative_url }}), and collaborate with individual contributors from Hugging Face, EleutherAI, Stanford, MIT, and beyond. Your code will run live at [eval.cards](https://eval.cards), and you will co-author Evaluation Cards and EEE papers you contribute to (with room to co-lead systems papers). This fits an early-to-mid-career engineer or recent MS graduate who wants to own open-source AI evaluation infrastructure.

## What You'll Do

- **Automate ingestion and validation (early priority):** Build pipelines and CI checks to validate, canonicalize, and store incoming evaluation data so routine contributor PRs run automatically.
- **Evolve Evaluation Cards and the EEE schema:** Keep the platform and schema versioned and build new features and views (for engineers, researchers, and policymakers) with our contracted UI/UX designers and contributors.
- **Build framework converters:** Maintain translation layers from Python evaluation harnesses (`lm-evaluation-harness`, Inspect, HELM) into EEE records, along with tooling for custom integrations.
- **Strengthen testing and docs:** Improve test coverage, monitoring, error handling, schema specs, API references, and contributor docs.
- **Run releases and PR triage:** Review technical PRs, cut releases, triage engineering bugs and schema proposals, and keep contributors updated on status and timelines.

## What You'll Bring

*You do not need every bullet or equal depth in both Python data infrastructure and frontend engineering. We care most about the software, pipelines, or open-source projects you have built or maintained.*

### Required

- Strong engineering skills in **Python** (data pipelines, schema validation, tooling) and/or **TypeScript, React, Next.js**, with willingness to work across both
- Experience with structured data schemas and validation pipelines (e.g., JSON Schema or Pydantic, plus Parquet, DuckDB, or relational databases)
- Experience collaborating via Git and GitHub (PRs, code review, automated tests, GitHub Actions)
- Comfort working independently and asynchronously across global time zones

### Nice-to-Have

- MS in Computer Science, ML, or a related field, or equivalent research software experience
- Prior open-source maintainership (issue triage, releases, reviewing external PRs)
- Familiarity with the Hugging Face ecosystem (`datasets`, Hub APIs, Spaces)
- Experience with AI evaluation harnesses (`lm-evaluation-harness`, Inspect, HELM) or ML benchmarking

## Logistics

- **Location:** Globally remote (mostly async, with 1–2 flexible weekly check-ins, subject to US sanctions and local contracting rules)
- **Compensation & Contract:** $75,000–$95,000 USD / year gross. Full-time (1.0 FTE), renewable multi-year grant-funded role fiscally sponsored through EleutherAI (nonprofit). Employment or contractor structure and benefits depend on country of residence.
- **Start Date:** Flexible (target Q1 2027, accommodating notice periods)

## How to Apply {#how-to-apply}

All applications received by **January 11, 2027** will be reviewed together as our first batch, so there is no rush to apply over the holidays. After January 11, applications will be reviewed on a rolling basis until the role is filled.

<p>
  <a href="{{ page.apply_url }}" target="_blank" rel="noopener noreferrer" class="action apply-cta">
    <span>Open Application Form</span>
    {% include arrow.html %}
  </a>
</p>

The form asks for:

1. **CV / Resume** (view-only link, e.g., Google Drive, Dropbox, or personal site)
2. **GitHub profile** plus **1–2 links to code you are proud of** (e.g., an open-source PR, data pipeline, or web app)
3. **Brief statement of interest** (~300–500 words): why EvalEval, plus **one concrete change you would make or automate** after glancing at [every_eval_ever](https://github.com/evaleval/every_eval_ever) or [eval-cards](https://github.com/evaleval/eval-cards)
4. **Location, time zone, and earliest start date**

### What to Expect

We keep the process lean. Expect a few conversations with coalition members, plus a short practical task only if we need a closer look at work not already shown in your public code.

Questions or accommodation requests: [hiring@evalevalai.com](mailto:hiring@evalevalai.com).
