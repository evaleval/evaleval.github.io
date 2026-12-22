---
layout: page
title: "Jobs"
description: "We are hiring two full-time, globally remote roles (Research Software Engineer / Core Maintainer and Program Manager) to support open AI evaluation infrastructure."
permalink: /jobs/
image: /assets/img/site-banner.png
stylesheet: /assets/css/jobs.css
---

<main class="page-content">
  <div class="wrap">
    <header class="page-heading">
      <div class="mono text-xs tracking-widest uppercase mb-3" style="color: var(--fg-subtle);">
        Open Roles · EvalEval Coalition
      </div>
      <h1>Work with EvalEval</h1>
      <p>
        AI evaluation results are scattered across papers, leaderboards, and custom scripts, often missing the metadata needed to reproduce or compare them. The EvalEval Coalition is an independent, open research coalition of 800+ researchers and practitioners building shared tools and standards to fix that. Backed by multi-year grant funding, we are hiring our first two full-time roles.
      </p>
      <div class="actions">
        <a href="#open-roles" class="action primary">
          <span>View Open Roles</span>
          {% include arrow.html %}
        </a>
        <a href="{{ '/about/' | relative_url }}" class="action">
          <span>Meet the Team</span>
        </a>
      </div>
    </header>

    <section id="open-roles" class="jobs-grid" aria-label="Open positions">
      <article class="study job-listing-card">
        <div class="job-listing-body">
          <div class="mono text-xs tracking-wider uppercase mb-2" style="color: var(--accent);">
            Engineering · Remote (Global)
          </div>
          <h2>
            <a href="{{ '/jobs/core-maintainer/' | relative_url }}">
              Research Software Engineer (Core Maintainer)
              {% include arrow.html %}
            </a>
          </h2>
          <p>
            Own the codebase, Python data pipelines, Next.js frontend, framework converters, and CI automation behind Every Eval Ever and Evaluation Cards (300,000+ evaluation results).
          </p>
          <div class="job-card-meta">
            <span>1.0 FTE</span>
            <span>$75,000–$95,000 USD / year</span>
            <span>Multi-year renewable</span>
          </div>
        </div>
      </article>

      <article class="study job-listing-card">
        <div class="job-listing-body">
          <div class="mono text-xs tracking-wider uppercase mb-2" style="color: var(--accent);">
            Operations &amp; Partnerships · Remote (Global)
          </div>
          <h2>
            <a href="{{ '/jobs/program-manager/' | relative_url }}">
              Program Manager
              {% include arrow.html %}
            </a>
          </h2>
          <p>
            Coordinate project roadmaps, external partnerships (industry, academia, and national AI Safety/Security Institutes), community operations, stakeholder feedback rounds, and grant support.
          </p>
          <div class="job-card-meta">
            <span>1.0 FTE</span>
            <span>$65,000–$85,000 USD / year</span>
            <span>~13:00–17:00 UTC overlap</span>
            <span>Multi-year renewable</span>
          </div>
        </div>
      </article>
    </section>

    <section class="jobs-note" aria-label="Application timeline and how we work">
      <div class="jobs-note-grid">
        <div>
          <h2>Application Timeline</h2>
          <p>
            All applications received by <strong>January 11, 2027</strong> will be reviewed together as our first batch, so there is no rush to apply over the holidays. After January 11, applications will be reviewed on a rolling basis until the roles are filled.
          </p>
        </div>
        <div>
          <h2>How We Work</h2>
          <p>
            We default to working in the open through public GitHub repositories, shared standards, and written async decisions. Both hires will work as peers alongside our <a href="{{ '/about/' | relative_url }}">Steering Committee and Chairs</a>, Project Leads, and volunteer contributors, with fiscal sponsorship through EleutherAI, a nonprofit AI research institute.
          </p>
        </div>
      </div>
    </section>
  </div>
</main>
