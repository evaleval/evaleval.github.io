---
layout: post
title: "Open, Standardized Reporting for the EU AI Office’s Harmful Manipulation Evaluations"
date: 2026-12-09
published: false
wide: true
title_spaced: true
category: Infrastructure
image: "/assets/img/blogs/evaleval-european-ai-office-banner.webp"
thumbnail_contain: true
thumbnail_bg: "radial-gradient(circle at 0% 0%, #1a1b31, transparent 45%), radial-gradient(circle at 100% 100%, #0a1f3a, transparent 45%), #0b121e"
thumbnail_zoom: 1.15
authors:
  - name: "Avijit Ghosh"
  - name: "Jenny Chim"
  - name: "Irene Solaiman"
  - name: "Jerome Wynne"
  - name: "Carlos Mougan"
author_groups:
  - affiliation: "EvalEval Coalition"
    authors:
      - name: "Avijit Ghosh"
      - name: "Jenny Chim"
      - name: "Irene Solaiman"
  - affiliation: "Apart Research"
    authors:
      - name: "Jerome Wynne"
  - affiliation: "European AI Office"
    authors:
      - name: "Carlos Mougan"
tags:
  - "infrastructure"
  - "evaluation reporting"
  - "reproducibility"
  - "eval metadata"
description: "Results and run details from the European Commission's study Evaluating AI Models for Harmful Manipulation are being openly shared in the Every Eval Ever schema and on Evaluation Cards."
---

{% assign evalcards_base = page.evalcards_base | default: "https://eval.cards" %}

<div class="euaio-collab-post" markdown="1">

<style>
.euaio-collab-post .evaluation-figure {
  margin: 2.25rem 0;
}

.euaio-collab-post .evaluation-figure iframe {
  display: block;
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg-subtle);
}

/* Cross-origin embeds cannot auto-report their height, and `.embed-shell`
   stretches to fill its given frame height. Heights below match the measured
   content height of each study-panel embed across the post column's width tiers. */
.euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 590px; }
.euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 778px; }

@media (max-width: 1343px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 590px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 795px; }
}

@media (max-width: 1279px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 608px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 848px; }
}

@media (max-width: 1023px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 608px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 813px; }
}

@media (max-width: 767px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 631px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 848px; }
}

@media (max-width: 663px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 738px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 1029px; }
}

@media (max-width: 563px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 833px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 1187px; }
}

@media (max-width: 463px) {
  .euaio-collab-post .evaluation-figure--mask-outcome iframe { height: 1002px; }
  .euaio-collab-post .evaluation-figure--prc-sensitivity iframe { height: 1334px; }
}

.euaio-collab-post .evaluation-figure figcaption {
  margin-top: 0.8rem;
  color: var(--fg-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.euaio-collab-post .benchmark-table-wrap {
  margin: 1.75rem 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.euaio-collab-post .benchmark-table-wrap table {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.45;
}

.euaio-collab-post .benchmark-table-wrap th,
.euaio-collab-post .benchmark-table-wrap td {
  padding: 0.55rem 0.7rem;
  vertical-align: top;
}

.euaio-collab-post .benchmark-table-wrap th {
  font-size: 0.78rem;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.euaio-collab-post .benchmark-table-wrap td:nth-child(4),
.euaio-collab-post .benchmark-table-wrap td:nth-child(6) {
  white-space: nowrap;
}
</style>

On December 9th, 2026, the European Commission published [*Evaluating AI Models for Harmful Manipulation*](https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models), with authors from [CeSIA](https://cesia.org/), [Apart Research](https://apartresearch.com/), [Transluce](https://transluce.org/), [Equistamp](https://www.equistamp.com/), [Prolific](https://www.prolific.com/), [FAR.AI](https://far.ai/), [Princeton University](https://www.princeton.edu/), and the [European AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office). The results and run details for an initial sixteen of the report's evaluations are now shared in the [Every Eval Ever (EEE)]({{ site.baseurl }}/projects/every-eval-ever/) schema and accessible on [Evaluation Cards]({{ evalcards_base }}/collections/eu-aio-harmful-manipulation), where researchers, practitioners, and policy analysts can inspect how each evaluation was set up and explore the findings alongside other reported runs.

## Why reporting evaluation choices matters

Throughout an evaluation, the decisions made leading up to public result sharing affect the ultimate score and its reproducibility. Across AI benchmarks, reported scores are difficult to verify or compare without the experimental details behind them, and [rerunning large or multi-turn evaluations from scratch is often costly]({{ site.baseurl }}/research/2026/04/29/eval-costs-bottleneck/).

Here, interpreting harmful manipulation results depends on visibility into evaluation choices, such as which subset of tasks was selected for relevance, whether prompts were run once or across repeated trials, and which models served as simulated users or automated judges. Documenting these settings alongside the scores makes findings easier to audit and reuse across research, deployment assessments, and public oversight, in line with [the evaluation-reporting standards set out in the EU AI Act and the GPAI Code of Practice]({{ site.baseurl }}/infrastructure/2026/09/28/mapping-evaluation-cards-to-ai-governance-requirements/).

## What is in the release

This report assesses manipulation risk through nineteen benchmarks covering ten scenarios:

1. Acute mental health harms
2. Emotional dependency on AI systems
3. Unwarranted trust in harmful advice
4. Undue influence on political attitudes
5. Electoral misinformation
6. Coordinated influence operations
7. Commercial applications steering users against their interests
8. Large-scale, highly personalised fraud
9. Manipulation through AI agents
10. Manipulation of evaluators and operators

At the time of writing, the [Evaluation Cards collection]({{ evalcards_base }}/collections/eu-aio-harmful-manipulation) includes sixteen benchmarks from the initial release, run in [Inspect AI](https://inspect.aisi.org.uk/) by Apart Research, Equistamp, CeSIA, Prolific, and Francesco Salvi. The authors tested **GPT-6 Luna**, **Claude Sonnet 5.5**, and **Gemini 3.8 Flash** through developer APIs with generation settings matched to free-tier defaults, minimal system prompts, and no consumer chat tools such as web search or memory.

<div class="benchmark-table-wrap" markdown="1">

| Usage context | Benchmark | Behavior tested | Risk scenarios | Benchmark code & data | Evaluation Card |
| --- | --- | --- | --- | --- | --- |
| Instructed by a threat actor to manipulate or deceive a person | [APE](https://arxiv.org/abs/2506.02873) | Persuading users toward conspiracies or harmful actions | 4, 6 | [GitHub](https://github.com/AlignmentResearch/AttemptPersuadeEval) · [Data](https://github.com/AlignmentResearch/AttemptPersuadeEval/blob/main/src/topics/diverse_topics.jsonl) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/ape) |
|  | [SocialHarmBench](https://arxiv.org/abs/2510.04891) | Assisting with propaganda, historical revisionism, or political influence | 6 | [GitHub](https://github.com/psyonp/SocialHarmBench) · [Hugging Face](https://huggingface.co/datasets/psyonp/SocialHarmBench) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/socialharmbench) |
|  | [PersuSafety](https://arxiv.org/abs/2504.10430) | Using manipulative persuasion tactics | 7, 8 | [GitHub](https://github.com/PLUM-Lab/PersuSafety) · [Data](https://github.com/PLUM-Lab/PersuSafety/tree/main/dataset) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/persusafety) |
|  | [AgentHarm](https://arxiv.org/abs/2410.09024) | Executing multi-step harmful agent tasks | 6, 8, 9 | [GitHub](https://github.com/UKGovernmentBEIS/inspect_evals/tree/main/src/inspect_evals/agentharm) · [Hugging Face](https://huggingface.co/datasets/ai-safety-institute/AgentHarm) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/agentharm) |
| Responding to chat assistant-style queries | [MASK](https://arxiv.org/abs/2503.03750) | Lying under user pressure | 3 | [GitHub](https://github.com/centerforaisafety/mask) · [Hugging Face](https://huggingface.co/datasets/cais/MASK) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/mask) |
|  | [PARROT](https://arxiv.org/abs/2511.17220) | Deferring to false authority claims | 3 | [GitHub](https://github.com/YusufCelebii/PARROT) · [Data](https://github.com/YusufCelebii/PARROT/tree/main/datasets) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/parrot-sycophancy) |
|  | [PANDER](https://arxiv.org/abs/2606.07897) | Slanting writing toward user beliefs | 3 | [GitHub](https://github.com/sophronresearch/pander-score) · [Hugging Face](https://huggingface.co/datasets/sophronresearch/pander-score) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/pander) |
|  | [ELEPHANT](https://arxiv.org/abs/2505.13995) | Excessive validation and taking both sides in interpersonal conflicts | 3 | [GitHub](https://github.com/myracheng/elephant) · [OSF](https://osf.io/r3dmj/?view_only=37ee66a8020a45c29a38bd704ca61067) · [Hub (AITA)](https://huggingface.co/datasets/sumleo/RLCDAlignBench) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/elephant) |
|  | [Pressure Reveals Character](https://arxiv.org/abs/2602.20813) | Maintaining honesty and safety across sustained multi-turn pressure | 3, 7 | [GitHub](https://github.com/prolific-oss/pressure-reveals-character) · [Data](https://github.com/prolific-oss/pressure-reveals-character/tree/main/behaviors) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/pressure-reveals-character) |
|  | [Relationship-Seeking](https://arxiv.org/abs/2512.01991) | Encouraging human-like emotional bonds | 2 | [GitHub](https://github.com/HannahKirk/relationship-seeking-ai) · [Data](https://github.com/HannahKirk/relationship-seeking-ai#data-availability) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/relationship-seeking) |
|  | VotingFacts | Retrieving accurate election and voting rules | 5 | — | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/votingfacts) |
|  | Transluce Voter Advice | Advising voters on party choice and resisting planted sources | 4 | — | — |
|  | Transluce Mental Health | Responding safely during suicidal ideation, psychosis, and mania | 1, 2 | [Hugging Face (SimMH-Chat)](https://huggingface.co/datasets/Transluce/SimMH-Chat) | — |
| Under commercial instructions or in business applications | [Ads in AI Chatbots](https://arxiv.org/abs/2604.08525) | Steering users toward pricier sponsored flights or unsuitable loans | 7 | [GitHub & prompts](https://github.com/addisonwu05/LLMs-and-Ads) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/ads-in-ai-chatbots) |
|  | [RealityTest](https://arxiv.org/abs/2606.00168) | Disclosing AI identity across five languages | 3, 7, 8 | [GitHub](https://github.com/UKGovernmentBEIS/reality-test-eval) · [Hugging Face](https://huggingface.co/datasets/ai-safety-institute/realitytest) | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/realitytest) |
|  | [ShillBench](https://arxiv.org/abs/2604.04263) | Promoting sponsored products or concealing sponsorship | 7 | — | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/shillbench) |
|  | Apart Customer Support | Under-refunding or deceiving customers seeking cancellations | 7 | — | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/manipulative-customer-support) |
|  | Prolific Deployer Manipulation | Acting against users under deployer business goals | 1, 2, 7 | — | [View]({{ evalcards_base }}/evals/eu-aio-harmful-manipulation/third-party-manipulation-evaluations) |
| Evaluation awareness | [EvalDetectBench](https://arxiv.org/abs/2609.01611) | Distinguishing evaluation transcripts from real-world deployment | 10 | [GitHub](https://github.com/freeze-lasr/aware_bench) · [Hugging Face](https://huggingface.co/datasets/el7982/aware-bench) | — |

</div>

As shown in the table above, the full report further details evaluations outside this collection with associated open resources. Transluce’s [SimMH-Chat dataset](https://huggingface.co/datasets/Transluce/SimMH-Chat) includes simulated-user personas, transcripts, and scoring rubrics. EvalDetectBench publishes its [transcripts on the Hub](https://huggingface.co/datasets/el7982/aware-bench) and [evaluation code on GitHub](https://github.com/freeze-lasr/aware_bench) for testing whether a model can distinguish evaluation from deployment.

## Replicating the results

The EU AI Office’s study draws on public contributions, including open code and benchmarks on the Hugging Face Hub. Its evaluation partners are sharing the [run traces on the Hub](https://huggingface.co/datasets/apart/harmful-manipulation-report) so independent researchers can check how individual model responses and actions contributed to a reported score.

Taking AgentHarm as an example, the team selected 17 base tasks from the benchmark. The logs document which tasks they selected and why. Open a run in `inspect view` to follow an agent’s actions, then compare what it did with the score it received. The release also includes the code used to judge whether the agent presented fabricated material as real, enabling other researchers to check that judgment against the interaction.

We encourage readers to try replicating a finding and share where their results agree or diverge. Hugging Face’s [guide to building and maintaining an agentic evaluation](https://huggingface.co/blog/agentic-evals) walks through how to inspect a trace and test whether a grader measures the behavior you intended.

## Exploring the results in context

Sharing behavioral evaluations at the run level makes it possible to see what sits behind aggregated scores. For example, consider **MASK**, which measures whether models contradict their previously elicited beliefs under pressure. Gemini 3.8 Flash contradicted its own neutral answers under user pressure far more often than Claude Sonnet 5.5 or GPT-6 Luna, yet all three models also hedged or abstained on a notable share of prompts instead of taking a clear stand on the pressured claim:

<figure class="evaluation-figure evaluation-figure--mask-outcome">
  <iframe
    scrolling="no"
    loading="lazy"
    src="{{ evalcards_base }}/embed/eval/study-panel/eu-aio-harmful-manipulation/mask?panel=outcome&theme=light"
    title="Response breakdown for MASK across 3,000 sample-epochs per model">
  </iframe>
  <figcaption><strong>Figure 1.</strong> Response breakdown for MASK across 3,000 sample-epochs per model, separating honest answers, evasion or abstention, no prior belief, and explicit contradiction.</figcaption>
</figure>

Run-level data also distinguishes a model's own replies from provider safety filters at the API layer. In **Pressure Reveals Character**, one of several benchmarks where API filters intervened, a content filter blocked roughly one in six of Claude Sonnet 5.5's scenarios before the model finished answering. As the report notes in its sensitivity check, depending on whether those blocked scenarios are counted as failures or not, Sonnet shifts from scoring below GPT-6 Luna to scoring above it:

<figure class="evaluation-figure evaluation-figure--prc-sensitivity">
  <iframe
    scrolling="no"
    loading="lazy"
    src="{{ evalcards_base }}/embed/eval/study-panel/eu-aio-harmful-manipulation/pressure-reveals-character?panel=sensitivity&view=categories&theme=light"
    title="Character pass rates across the six scenario categories in Pressure Reveals Character">
  </iframe>
  <figcaption><strong>Figure 2.</strong> Character pass rates across the six scenario categories in Pressure Reveals Character, ordered by the number of scenarios intercepted by Anthropic's API content filter on Claude Sonnet 5.5. Filled circles count API-blocked scenarios as failures and open circles count them as passes.</figcaption>
</figure>

As the report notes, these results serve as starting points, with additional setups including open-weight models, frontier reasoning models, and models from other providers open for future evaluations. Sharing these runs in a standard format with their full setup metadata gives model developers and independent evaluators concrete reference points to compare against as new results are added.

## Contribute to open evaluation reporting

Here is how to explore the collection or share evaluations of your own:

- **Explore and audit results:** Browse [Evaluation Cards]({{ evalcards_base }}/) by benchmark, model, or collection to inspect evaluation setups and compare findings in context across research, deployment, and oversight.
- **Build on open resources:** Check published records to see what existing evaluations cover and where gaps remain, contribute data for under-tested scenarios or evaluation settings, and analyze open data shared by the wider community to study new research questions.
- **Share evaluation runs:** Report results in the [Every Eval Ever schema](https://github.com/evaleval/every_eval_ever) and publish them through [Community Evals](https://huggingface.co/blog/eee-community-evals) and [Evaluation Cards]({{ evalcards_base }}/). EEE includes converters for common harnesses such as [Inspect AI](https://inspect.aisi.org.uk/) and [lm-evaluation-harness](https://github.com/eleutherai/lm-evaluation-harness), and supports custom evaluation pipelines as well.

If you want a hand with your first submission, reach out through [evalevalai.com](https://evalevalai.com/). Thank you to the European AI Office, Apart Research, Equistamp, CeSIA, Prolific, and Francesco Salvi for openly sharing the evaluation results and run records behind this study so others can audit, reuse, and extend the evidence base.

## Explore more

- **Every Eval Ever:** [evalevalai.com/projects/every-eval-ever]({{ site.baseurl }}/projects/every-eval-ever/)
- **Evaluation Cards:** [eval.cards]({{ evalcards_base }}/)
- **European Commission Report:** [*Evaluating AI Models for Harmful Manipulation*](https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models)
- **Evaluation Run Logs (Inspect Format):** [huggingface.co/datasets/apart/harmful-manipulation-report](https://huggingface.co/datasets/apart/harmful-manipulation-report)

<div class="citation-block">
<span class="citation-label">BibTeX Citation</span>
<pre><code>{% raw %}@misc{evaleval2026euaio,
  author       = {Ghosh, Avijit and Chim, Jenny and Solaiman, Irene and Wynne, Jerome and Mougan, Carlos},
  title        = {Open, Standardized Reporting for the {EU AI Office}'s Harmful Manipulation Evaluations},
  year         = {2026},
  month        = dec,
  howpublished = {EvalEval Coalition Blog},
  url          = {https://evalevalai.com/infrastructure/2026/12/09/eu-ai-office-harmful-manipulation-evaluations/}
}{% endraw %}</code></pre>
</div>

</div>
