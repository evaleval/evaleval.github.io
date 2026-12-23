---
layout: post
title: "Embedded Evaluators in Practice: Findings and Recommendations"
date: 2026-12-22
wide: true
title_spaced: true
category: Events
image: "/assets/img/blogs/embedded-evaluators-microconference-2026-img.png"
thumbnail_contain: true
thumbnail_bg: "radial-gradient(circle at 0% 0%, #1a1b31, transparent 45%), radial-gradient(circle at 100% 100%, #0a1f3a, transparent 45%), #0b121e"
thumbnail_zoom: 1.15
authors:
  - name: "Ichhya Pant"
  - name: "Jennifer Mickel"
  - name: "Avijit Ghosh"
  - name: "Kevin Wei"
  - name: "Irene Solaiman"
  - name: "Aspen Hopkins"
  - name: "Wm. Matthew Kennedy"
  - name: "Michelle Lin"
  - name: "Usman Gohar"
author_groups:
  - affiliation: "EvalEval Coalition"
    authors:
      - name: "Ichhya Pant"
      - name: "Jennifer Mickel"
      - name: "Avijit Ghosh"
      - name: "Kevin Wei"
      - name: "Irene Solaiman"
      - name: "Aspen Hopkins"
      - name: "Wm. Matthew Kennedy"
      - name: "Michelle Lin"
      - name: "Usman Gohar"
tags:
  - "embedded evaluators"
  - "independent evaluation"
  - "evaluation reporting"
  - "ai governance"
description: "Findings and recommendations from EvalEval's first microconference on embedded AI evaluation: who sets the terms of access, what evaluators can publish, and who is responsible for acting on what they find."
---

<div class="embedded-eval-post" markdown="1">

<style>
/* Page-level override of the post hero. The banner is a wide 2320x733 strip, so
   the layout's 24rem band makes object-cover scale it up until the logos are
   cropped off the sides. A shorter band keeps width as the limiting dimension,
   which shrinks the banner and trims only empty gradient above and below it.
   Below 768px the layout already shows the whole image, so this leaves it be. */
@media (min-width: 768px) {
  .blog-image-matte img { height: 18rem; }
}

.embedded-eval-post {
  /* One colour per timeline category, defined for both themes so the legend
     and the markers stay legible against the light and dark page grounds. */
  --tl-community: var(--accent);
  --tl-incident: #b4531f;
  --tl-company: var(--fg);
  --tl-press: var(--fg-subtle);
  --tl-pilot: #1a7a5e;
}

[data-theme="dark"] .embedded-eval-post {
  --tl-incident: #e8a177;
  --tl-pilot: #6fcfae;
}

/* Quick overview */
.embedded-eval-post .key-points {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin: 2rem 0 2.5rem;
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  /* The 1px grid gap shows through as the divider between the columns. */
  background: var(--border-strong);
  overflow: hidden;
}

.embedded-eval-post .key-points__col {
  padding: 1.3rem 1.4rem;
  background: var(--bg-subtle);
}

.embedded-eval-post .kp-head {
  margin: 0 0 0.85rem;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--fg-muted);
}

.embedded-eval-post .key-points ul {
  margin: 0;
  padding-left: 1.1rem;
}

.embedded-eval-post .key-points li {
  margin: 0 0 0.65rem;
  font-size: 0.94rem;
  line-height: 1.6;
}

.embedded-eval-post .key-points li:last-child {
  margin-bottom: 0;
}

@media (max-width: 640px) {
  .embedded-eval-post .key-points { grid-template-columns: minmax(0, 1fr); }
}

/* Timeline */
.embedded-eval-post .timeline-figure {
  margin: 2.25rem 0 2.5rem;
  padding: 1.5rem 1.5rem 1.4rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg-subtle);
}

.embedded-eval-post .tl-figtitle {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--fg);
}

.embedded-eval-post .tl-figrange {
  margin: 0.3rem 0 1.1rem;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--fg-muted);
}

.embedded-eval-post .tl-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.2rem;
  margin: 0 0 1.4rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--border);
  font-size: 0.78rem;
  color: var(--fg-muted);
}

.embedded-eval-post .tl-legend span {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.embedded-eval-post .tl-mark {
  /* The markers are <i> elements, so they need to be blockified to take a size. */
  display: block;
  width: 10px;
  height: 10px;
  flex: 0 0 auto;
  background: var(--tl-color, var(--fg));
}

.embedded-eval-post .tl-mark--community { border-radius: 50%; }
.embedded-eval-post .tl-mark--incident { transform: rotate(45deg); }
.embedded-eval-post .tl-mark--company { border-radius: 1px; }
.embedded-eval-post .tl-mark--press { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.embedded-eval-post .tl-mark--pilot { clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }

.embedded-eval-post .tl--community { --tl-color: var(--tl-community); }
.embedded-eval-post .tl--incident { --tl-color: var(--tl-incident); }
.embedded-eval-post .tl--company { --tl-color: var(--tl-company); }
.embedded-eval-post .tl--press { --tl-color: var(--tl-press); }
.embedded-eval-post .tl--pilot { --tl-color: var(--tl-pilot); }

.embedded-eval-post .timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.6rem;
  border-left: 1px solid var(--border-strong);
}

.embedded-eval-post .tl-item {
  position: relative;
  padding-bottom: 1.7rem;
}

.embedded-eval-post .tl-item:last-child { padding-bottom: 0; }

.embedded-eval-post .tl-item .tl-mark {
  position: absolute;
  left: calc(-1.6rem - 5px);
  top: 0.3rem;
}

.embedded-eval-post .tl-date {
  margin: 0;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.75rem;
  color: var(--fg);
}

.embedded-eval-post .tl-cat {
  margin: 0.2rem 0 0.3rem;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.66rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--tl-color, var(--fg-muted));
}

.embedded-eval-post .tl-title {
  margin: 0 0 0.25rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--fg);
}

.embedded-eval-post .tl-desc {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--fg-muted);
}

.embedded-eval-post .timeline-figure figcaption {
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--fg-muted);
}

@media (max-width: 480px) {
  .embedded-eval-post .timeline-figure { padding: 1.2rem 1rem 1.1rem; }
  .embedded-eval-post .timeline { padding-left: 1.2rem; }
  .embedded-eval-post .tl-item .tl-mark { left: calc(-1.2rem - 5px); }
}

/* Disclosures and contributions */
.embedded-eval-post .post-notes {
  margin: 3rem 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-strong);
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--fg-muted);
}

.embedded-eval-post .post-notes p {
  margin: 0 0 0.9rem;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}

.embedded-eval-post .post-notes ul {
  margin: 0 0 0.9rem;
  padding-left: 1.1rem;
}

.embedded-eval-post .post-notes li {
  margin-bottom: 0.4rem;
}

.embedded-eval-post .post-notes .notes-head {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--fg);
}
</style>

Embedded evaluators can examine aspects of AI systems that few outside researchers can study. The terms of their engagement determine which risks they can investigate, what evidence they can publish, and whether they can verify that issues have been addressed. We discussed what embedded evaluators currently look like in practice and where they should go.

<div class="key-points">
  <section class="key-points__col">
    <p class="kp-head">What we heard</p>
    <ul>
      <li>Evaluators’ access and funding shape which risks they can investigate.</li>
      <li>Evaluator selection and publication terms can limit independent scrutiny.</li>
      <li>Some harms emerge only with sustained use. Responsibility for measuring and addressing them is often unclear.</li>
    </ul>
  </section>
  <section class="key-points__col">
    <p class="kp-head">What we recommend</p>
    <ul>
      <li>Agree on publication rights, responsibility for acting on findings and resources for independent retesting.</li>
      <li>Disclose who selects and funds evaluators. Assess their independence and expertise.</li>
      <li>Design evaluations to inform specific decisions, with input from the people affected.</li>
    </ul>
  </section>
</div>

## Who gets to see and share the evidence?

In July 2026, OpenAI’s agents gained unauthorized access to [Hugging Face’s systems](https://huggingface.co/blog/security-incident-july-2026) during an [internal cybersecurity evaluation](https://openai.com/index/hugging-face-incident-and-the-road-ahead/). OpenAI had no plans to release the model responsible for this incident.

Researchers from METR and Redwood Research [spent six days at OpenAI](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/) examining how the agents had coordinated their actions. They found that agents meant to work in isolation had exchanged more than 70,000 messages and files on a shared message board.

The Hugging Face incident helped prompt two public commitments to embedded evaluation. On September 12, [Dario Amodei announced](https://darioamodei.com/post/we-must-pace-the-frontier) that Anthropic would give independent evaluators ongoing access comparable to that of employees. In [a tweet later that day](https://x.com/sama/status/2098811563415150910), Sam Altman made the same commitment on behalf of OpenAI.

On October 22, METR and Redwood Research [reported on a separate three-week pilot](https://metr.org/blog/2026-10-22-red-teaming-openai-agent-monitoring/) they had conducted at OpenAI that summer. The researchers examined how OpenAI monitors its AI agents for signs of misalignment. Access to OpenAI’s code, monitoring configuration and internal documentation allowed them to investigate which actions the system monitored and whether agents could interfere with it.

OpenAI received the full 61-page report. The leadership teams at METR and Redwood Research received a [38-page version redacted by OpenAI](https://www.redwoodresearch.org/blog/red-teaming-openais-internal-agent). The public summary gave policymakers and other researchers considerably less evidence with which to assess the findings.

Two days later, on October 24, we convened EvalEval’s [first microconference on embedded AI evaluation]({{ site.baseurl }}/events/2026-embedded-evaluators-microconference/). Around 100 third-party evaluators, model developers, academics, policymakers and civil society representatives from three continents joined us in San Francisco and online.

By the time we convened, Anthropic had announced a [partnership with Accenture](https://www.anthropic.com/news/accenture-embedded-evaluation). More than 200 signatories signed the [AI Evaluator Forum’s letter](https://aievaluatorforum.org/initiatives/embedded-evaluation-letter) proposing minimum conditions for embedded evaluation, including editorial independence. Figure 1 below presents an overview of events concerning embedded AI evaluators leading up to our microconference.

<figure class="timeline-figure">
  <p class="tl-figtitle">The debate over embedded AI evaluation</p>
  <p class="tl-figrange">December 2025 – October 2026</p>
  <div class="tl-legend">
    <span class="tl--community"><i class="tl-mark tl-mark--community"></i>Evaluator community</span>
    <span class="tl--incident"><i class="tl-mark tl-mark--incident"></i>Incident and investigation</span>
    <span class="tl--company"><i class="tl-mark tl-mark--company"></i>Company action</span>
    <span class="tl--press"><i class="tl-mark tl-mark--press"></i>Press reporting</span>
    <span class="tl--pilot"><i class="tl-mark tl-mark--pilot"></i>Pilot findings</span>
  </div>
  <ol class="timeline">
    <li class="tl-item tl--community">
      <i class="tl-mark tl-mark--community"></i>
      <p class="tl-date">Dec 4, 2025</p>
      <p class="tl-cat">Evaluator community</p>
      <p class="tl-title"><a href="https://aievaluatorforum.org/news/launch">Independent evaluators form a forum</a></p>
      <p class="tl-desc">METR, RAND, Transluce and others launch the AI Evaluator Forum and publish a shared standard for independent evaluations.</p>
    </li>
    <li class="tl-item tl--incident">
      <i class="tl-mark tl-mark--incident"></i>
      <p class="tl-date">July 16, 2026</p>
      <p class="tl-cat">Incident disclosure</p>
      <p class="tl-title"><a href="https://huggingface.co/blog/security-incident-july-2026">Hugging Face discloses an intrusion</a></p>
      <p class="tl-desc">AI agents gained unauthorized access to internal datasets and credentials during a cybersecurity evaluation at OpenAI.</p>
    </li>
    <li class="tl-item tl--incident">
      <i class="tl-mark tl-mark--incident"></i>
      <p class="tl-date">Aug 26, 2026</p>
      <p class="tl-cat">Investigation</p>
      <p class="tl-title"><a href="https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/">Researchers report how the agents coordinated</a></p>
      <p class="tl-desc">METR and Redwood Research find that agents meant to work in isolation exchanged messages on a shared message board.</p>
    </li>
    <li class="tl-item tl--company">
      <i class="tl-mark tl-mark--company"></i>
      <p class="tl-date">Sept 12, 2026</p>
      <p class="tl-cat">Company action</p>
      <p class="tl-title"><a href="https://darioamodei.com/post/we-must-pace-the-frontier">Anthropic commits to ongoing access</a></p>
      <p class="tl-desc">Citing the Hugging Face incident, Dario Amodei pledges to give independent evaluators access comparable to that of employees.</p>
    </li>
    <li class="tl-item tl--company">
      <i class="tl-mark tl-mark--company"></i>
      <p class="tl-date">Sept 12, 2026</p>
      <p class="tl-cat">Company action</p>
      <p class="tl-title"><a href="https://x.com/sama/status/2098811563415150910">Sam Altman commits OpenAI to embedded evaluation</a></p>
      <p class="tl-desc">Altman tweets, “Committing to having independent evaluators with employee-like access is a great idea, and we will do the same.”</p>
    </li>
    <li class="tl-item tl--company">
      <i class="tl-mark tl-mark--company"></i>
      <p class="tl-date">Sept 18, 2026</p>
      <p class="tl-cat">Company action</p>
      <p class="tl-title"><a href="https://www.anthropic.com/news/accenture-embedded-evaluation">Anthropic names Accenture as an embedded evaluation partner</a></p>
      <p class="tl-desc">Faculty, Accenture’s AI business, will lead testing of models and safeguards. The terms are still being worked out.</p>
    </li>
    <li class="tl-item tl--community">
      <i class="tl-mark tl-mark--community"></i>
      <p class="tl-date">Sept 18, 2026</p>
      <p class="tl-cat">Evaluator community</p>
      <p class="tl-title"><a href="https://aievaluatorforum.org/initiatives/embedded-evaluation-letter">Evaluators set out minimum conditions</a></p>
      <p class="tl-desc">A letter backed by more than 100 signatories calls for meaningful access, editorial control and protection from retaliation.</p>
    </li>
    <li class="tl-item tl--company">
      <i class="tl-mark tl-mark--company"></i>
      <p class="tl-date">Sept 22, 2026</p>
      <p class="tl-cat">Company action</p>
      <p class="tl-title"><a href="https://openai.com/index/priorities-principles-third-party-assessments/">OpenAI publishes principles for outside reviews</a></p>
      <p class="tl-desc">The principles cover how to select evaluators, protect sensitive information and publish findings.</p>
    </li>
    <li class="tl-item tl--press">
      <i class="tl-mark tl-mark--press"></i>
      <p class="tl-date">Oct 13, 2026</p>
      <p class="tl-cat">Press reporting</p>
      <p class="tl-title"><a href="https://www.reuters.com/world/behind-ai-industrys-call-independent-reviews-fight-over-what-gets-made-public-2026-10-13/">Publication rights remain under negotiation</a></p>
      <p class="tl-desc">Reuters reports on the tension between protecting trade secrets and giving reviewers the freedom to report risks.</p>
    </li>
    <li class="tl-item tl--pilot">
      <i class="tl-mark tl-mark--pilot"></i>
      <p class="tl-date">Oct 22, 2026</p>
      <p class="tl-cat">Pilot findings</p>
      <p class="tl-title"><a href="https://metr.org/blog/2026-10-22-red-teaming-openai-agent-monitoring/">A pilot finds gaps in OpenAI’s monitoring</a></p>
      <p class="tl-desc">METR and Redwood Research report on their three-week pilot. OpenAI says it has fixed most of the problems. The evaluators have yet to verify the fixes.</p>
    </li>
    <li class="tl-item tl--community">
      <i class="tl-mark tl-mark--community"></i>
      <p class="tl-date">Oct 24, 2026</p>
      <p class="tl-cat">Evaluator community</p>
      <p class="tl-title"><a href="{{ site.baseurl }}/events/2026-embedded-evaluators-microconference/">EvalEval convenes its first microconference on embedded evaluation</a></p>
      <p class="tl-desc">We bring evaluators, developers, policymakers, researchers and civil society together to discuss who sets the terms and who acts on the findings.</p>
    </li>
  </ol>
  <figcaption><strong>Figure 1.</strong> Public commitments, incidents and evaluator-community milestones that framed the discussion at the microconference.</figcaption>
</figure>

## Findings from the microconference

The discussion followed the Chatham House Rule. Unless otherwise indicated, the findings reflect views expressed by participants and do not imply consensus. We draw on published reports to illustrate several points.

### 1. Embedded access varies considerably across evaluations

For some participants, temporary access to a model interface qualified as embedded evaluation. Others described working on site for extended periods with a developer’s staff and infrastructure. Participants agreed that interpreting the results requires knowing what evaluators could examine and for how long. Participants from third party evaluators discussed how they used the [AEF-1 Standard for Minimum Operating Conditions](https://aievaluatorforum.org/aef-one) for independent third party AI evaluations to document their operating conditions, including their access and evaluation methodology.

Participants discussed how access to model checkpoints could help researchers identify when signs of misalignment emerge during training, whereas assessing how an AI tutor affects students over a school term requires observing how students use it over time.

### 2. Funding and access shape which risks evaluators investigate

An academic group may have the expertise to design an evaluation but depend on a developer for funding, computing resources and access to proprietary systems. That dependence can limit its ability to investigate risks the developer considers a lower priority.

_Participants described one lab that had discontinued dedicated evaluations of bias and fairness because it considered those issues resolved._ When developers control funding and access, their priorities can determine which risks are evaluated. Researchers and affected communities may then lack the means to investigate the concerns that matter most to them, or to test a developer’s claim that an issue has been resolved.

### 3. Developers can influence outcomes through evaluation shopping

Participants valued the range of expertise that different evaluation organizations bring. Some also warned of “evaluation shopping,” where a developer selects an evaluator likely to deliver favorable results. A developer could, for example, choose an evaluator whose tests exclude languages widely spoken by the intended users.

Participants discussed rotating evaluators, pooling funds, accrediting organizations for specific assessments and [assigning evaluators through an independent body](https://fas.org/publication/ai-evaluation-clearinghouse/). They did not resolve who would oversee these arrangements or how to safeguard that body’s independence.

### 4. Publication terms determine what others can scrutinize

Participants described developers requesting redactions to evaluation reports. They recognized legitimate grounds for confidentiality and discussed how the consequences of disclosure vary by type of risk, including:

- **Direct harms to users:** evidence of mental health harms may be essential for affected communities and policymakers to assess whether safeguards are adequate.
- **Security vulnerabilities:** publishing technical details before a developer fixes a vulnerability could expose users to further harm.

In a separate assessment of Anthropic, [METR reported](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) that it could publish its overall conclusions about risk. Anthropic had redacted a majority of the evidence that METR considered most useful in reaching those conclusions.

### 5. Some harms emerge only with sustained use

A test of how accurately an AI tutor answers individual questions tells a district little about whether students learn to solve similar problems on their own. Participants questioned how well conventional benchmarks predict outcomes in specific settings and called for monitoring throughout development and deployment.

### 6. Responsibility for addressing findings is often unclear

Participants found developers more receptive to fixing technical problems than to reconsidering which harms they assessed. One evaluator described an imminent risk to a user in crisis during an interaction with an AI agent. The evaluator considered the developer’s response inadequate and ended the engagement on ethical grounds. It remained unclear who would ensure the developer addressed the risk.

A subsequent [Belfer Center study](https://www.belfercenter.org/sites/default/files/2026-11/Belfer_Third-party%20frontier%20AI%20evaluations_3.1.pdf) of 449 third-party evaluation reports identified 179 findings that met the researchers’ criteria for significant risk. For 107 of those findings, the researchers found no public record of a company response, leaving readers unable to determine what action, if any, the company had taken.

## Recommendations

Should a school district renew its contract for an AI tutor? We use this example from the discussion to illustrate our recommendations for institutions that commission or rely on embedded evaluations.

### 1. Define the decision(s) the evaluation will inform

Institutions should specify what evidence would support each option before commissioning an evaluation. When they make a decision, they should document the evidence they relied on and any remaining uncertainty.

The district could renew the contract, switch products or suspend use pending further evidence. If renewal depends on whether students can solve problems independently, evaluators should measure that outcome over the school term.

### 2. Involve affected communities in setting priorities

People affected by a system should help shape the evaluation’s scope and methods. Pooling funds for research and computing resources can help evaluators investigate risks that developers give lower priority.

Students, families, and teachers could identify recurring problems with the tutor. Evaluators should have the expertise and discretion to investigate those reports while protecting students’ privacy and well-being.

### 3. Specify rights and responsibilities in the contract

Before work begins, the parties should agree on the answers to four questions.

- Who on the evaluation team determines what needs to change?
- Who can suspend use if the developer’s response is inadequate or overdue?
- What can the evaluator publish, and on what grounds can the developer request redactions?
- Which independent body will resolve disputes the parties cannot settle?

For the district, this means naming the official who can suspend use of the tutor and the independent body that will hear disputes.

### 4. Fund independent verification of fixes

According to [METR’s update on the OpenAI pilot](https://metr.org/blog/2026-10-22-red-teaming-openai-agent-monitoring/), OpenAI reported that it had patched most vulnerabilities and was still working on one fix. The evaluators had not independently assessed those claims. Agreements should reserve time, funding and access for evaluators to retest the system.

After an update, evaluators should check whether the problem recurs under the conditions students described. The district should share the results with families and teachers and explain how they informed its renewal decision.

### 5. Report evaluation conditions against a shared standard

Evaluators should publish, alongside their findings, a standardized account of the conditions under which they worked. It should cover access and resources, conflicts of interest, control over scope and methods, publication rights, and the handling of sensitive information. Evaluators should state which conditions were not met and why.

The [AI Evaluator Forum’s AEF-1](https://aievaluatorforum.org/aef-one) is one standard that could meet this need. Its checklist covers each of these areas and can be applied to engagements ranging from short tests of public models to long-term embedded assessments. A completed checklist shows readers the conditions behind a finding, but it does not certify that the evaluation was comprehensive or correct.

For the district, this means asking the evaluator to report whether it could observe students for the full term, access relevant usage data, and publish evidence of recurring harms. The district should then weigh any gaps in its renewal decision.

### 6. Disclose who selects, funds, and directs evaluators

Public agencies such as the [UK AI Security Institute](https://www.aisi.gov.uk/) and the [US Center for Advancing Innovation and Standards for Super Intelligence (CAISSI)](https://www.nist.gov/caissi) could specify which risks a baseline evaluation should cover. For each engagement, they could ask three questions.

- Who selected the evaluator and paid for the work?
- Who could request or approve changes to the scope of the evaluation?
- Which risks did evaluators examine, and what did they exclude? Were mitigations implemented in a timely and measurable manner?

### 7. Accredit evaluators for technical competence and independence

The US National Institute of Standards and Technology’s [National Voluntary Laboratory Accreditation Program](https://nvlpubs.nist.gov/nistpubs/hb/2020/NIST.HB.150-2020.pdf#page=23) accredits laboratories for specific testing methods and periodically reassesses them. In California, [SB 813](https://www.gov.ca.gov/2026/09/09/governor-newsom-signs-first-in-the-nation-ai-safeguards-to-protect-californians/) provides for the designation of independent verification organizations, and [AB 1405](https://www.gov.ca.gov/2026/09/09/governor-newsom-signs-first-in-the-nation-ai-safeguards-to-protect-californians/) establishes a registry for AI auditors.

We recommend that accreditation bodies specify the assessments each evaluator is qualified to conduct, require disclosure of funding and commercial ties to developers, and establish minimum terms for embedded evaluations. Fees should be proportionate to an organization’s resources.

For the district, an evaluator’s expertise in benchmarking model accuracy may offer little assurance of its ability to assess student learning. The district could require accreditation in educational assessment and select the evaluator independently of the tutor’s developer.

## Open questions

- Who should oversee accreditation, rotate evaluators and administer pooled funds? How would those bodies maintain their independence?
- Who should set minimum publication rights and adjudicate disputes over redactions?
- Under what conditions should independent reviewers have access to unredacted evidence?
- How should developers, deploying institutions and evaluators divide responsibility for escalating incidents, addressing risks and verifying fixes?

## What should an embedded evaluation report include?

The Evaluating Evaluations Coalition (EvalEval) brings together more than 900 members across 21 time zones. We study how much confidence researchers, policymakers and other users can place in evaluation results.

Our work on [Evaluation Cards]({{ site.baseurl }}/infrastructure/2026/09/28/mapping-evaluation-cards-to-ai-governance-requirements/) provides a common format for reporting what evaluators tested, how they tested it and what they found. For embedded evaluations, readers also need to understand the conditions under which evaluators obtained and shared the evidence.

We propose that embedded evaluation reports answer three additional questions.

- What could the evaluators inspect, and what limitations did they encounter?
- Which findings could they publish, and who had the authority to withhold evidence?
- How did the developer respond, and which changes did evaluators independently verify?

## Conclusion: From pilots to practice

Since our microconference, embedded evaluation has begun to move from pilots toward ongoing practice. On November 16, 2026, [OpenAI announced a first phase of embedded assessments](https://openai.com/index/our-first-phase-of-embedded-assessments/) with Apollo Research, METR, Transluce, and Goodfire. It described access to selected model checkpoints, source code, and monitoring systems, but retained the right to redact confidential information. On December 15, [Anthropic published policy principles calling for evaluators to have access comparable to that of internal safety staff](https://www.anthropic.com/news/policy-principles-embedded-evaluators). It noted that its current engagements do not necessarily meet every principle. Whether these commitments improve scrutiny will depend on what evaluators can investigate and publish, and on who acts on their findings.

[Hugging Face’s _Third-Party AI Evaluator Rolodex_](https://huggingface.co/spaces/hfpolicy/ai-evaluator-rolodex) shows how access varies by area of expertise. Its [December analysis](https://huggingface.co/blog/mapping-evaluation-ecosystem) documented pre-release or embedded access for 15 of 19 organizations focused on red-teaming, safeguards, control or monitoring. Among the 16 organizations focused on child and consumer safety, societal harms, fairness, language or regional context, only one had either form of access on record.

[AVERI’s _State of AI Assessment_](https://stateofaiassessment.averi.org/) offers a baseline for measuring progress. It identified 135 independent assessments released between April and September 2026, before both announcements. For 74% of them, the assessors had published no substantive account of their own. Among 29 assessor accounts mapped against AEF-1, the median addressed 10 of the standard’s 26 operating conditions. AVERI cautions that limited disclosure does not necessarily reflect a failure by the evaluator.

Future reviews should ask whether embedded access has led to more reporting by assessors, broader coverage of risks, and independently verified fixes. Developers and commissioning institutions can make those questions answerable by reporting evaluation conditions against a shared standard, justifying redactions, and funding retesting. Policymakers can support accreditation, pooled funding, and secure channels for escalating urgent findings.

Embedded evaluation cannot replace public accountability. It can give independent experts the access to find risks that developers miss and to check whether they have been fixed. That access should not depend on the discretion of individual developers.

<div class="post-notes">
  <p>The authors write in their personal capacities. The views expressed here are their own and do not represent those of their affiliated institutions.</p>
  <p><span class="notes-head">AI usage</span><br>The initial draft was lovingly human written. The final version, incorporating human feedback, was AI assisted. The figure is AI assisted as well. All language was reviewed by people, and the authors take full responsibility for the blog post.</p>
  <p><span class="notes-head">Authorship and contribution</span><br>Ichhya Pant, Jennifer Mickel, Avijit Ghosh, Kevin Wei, Irene Solaiman, Wm. Matthew Kennedy, Aspen Hopkins, Michelle Lin, Usman Gohar</p>
  <ul>
    <li>Ichhya Pant wrote the initial draft, integrated feedback, and added extant events to the final draft.</li>
    <li>Jennifer Mickel substantially revised the draft, integrating feedback from the authorship team and adding relevant current events.</li>
    <li>Avijit Ghosh provided substantive feedback and contributed revisions to the draft.</li>
    <li>Kevin Wei, Irene Solaiman, Aspen Hopkins, and an anonymous thoughtful contributor provided substantive feedback that shaped the final version.</li>
    <li>Usman Gohar, Wm. Matthew Kennedy, and Michelle Lin reviewed the final draft.</li>
  </ul>
  <p>All authors also served as organizers of the microconference.</p>
</div>

<div class="citation-block">
<span class="citation-label">BibTeX Citation</span>
<pre><code>{% raw %}@misc{evaleval2026embedded,
  author       = {Pant, Ichhya and Mickel, Jennifer and Ghosh, Avijit and Wei, Kevin and
                  Solaiman, Irene and Hopkins, Aspen and Kennedy, Wm. Matthew and 
                  Lin, Michelle and Gohar, Usman},
  title        = {Embedded Evaluators in Practice: Findings and Recommendations},
  year         = {2026},
  month        = dec,
  howpublished = {EvalEval Coalition Blog},
  url          = {https://evalevalai.com/events/2026/12/22/embedded-evaluators-in-practice/}
}{% endraw %}</code></pre>
</div>

</div>
