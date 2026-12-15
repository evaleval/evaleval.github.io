---
layout: research
title: Benchmark Saturation
permalink: /research/bench-sat/
order: 3
research: true
illustration: chasing-sota
summary: Find out when benchmarks stop distinguishing between the best-performing models.
description: We studied 60 AI benchmarks to understand when differences between leading models become too small to measure reliably.
team: Anka Reuel, Mubashara Akhtar
resource_url: https://github.com/evaleval/benchmark-saturation
resource_label: Code and data
paper_url: https://arxiv.org/abs/2602.16763
paper_arxiv: "2602.16763"
paper_title: "When AI Benchmarks Plateau: A Systematic Study of Benchmark Saturation"
paper_authors: "Mubashara Akhtar, Anka Reuel, Prajna Soni, et al."
paper_year: 2026
bibtex: |
  @misc{akhtar2026aibenchmarksplateausystematic,
    author        = {Mubashara Akhtar and Anka Reuel and Prajna Soni and Sanchit Ahuja and Pawan Sasanka Ammanamanchi and Ruchit Rawal and Vilém Zouhar and Srishti Yadav and Chenxi Whitehouse and Dayeon Ki and Jennifer Mickel and Leshem Choshen and Marek Šuppa and Jan Batzner and Jenny Chim and Jeba Sania and Yanan Long and Hossein A. Rahmani and Christina Knight and Yiyang Nan and Jyoutir Raj and Yu Fan and Shubham Singh and Subramanyam Sahoo and Eliya Habba and Usman Gohar and Siddhesh Pawar and Robert Scholz and Arjun Subramonian and Jingwei Ni and Mykel Kochenderfer and Sanmi Koyejo and Mrinmaya Sachan and Stella Biderman and Zeerak Talat and Avijit Ghosh and Irene Solaiman},
    title         = {When AI Benchmarks Plateau: A Systematic Study of Benchmark Saturation},
    year          = {2026},
    eprint        = {2602.16763},
    archivePrefix = {arXiv},
    primaryClass  = {cs.AI},
    url           = {https://arxiv.org/abs/2602.16763}
  }
---

## When does a benchmark stop measuring progress?

Imagine two models score 92% and 92.3% on a benchmark. If changing the sample of questions could reverse their ranking, the higher score alone tells us little about which model performs better. We call a benchmark **saturated** when it can no longer reliably separate leading models. This can happen well before any model reaches a perfect score.

## What we found

Our saturation index compares gaps between top scores with the uncertainty in those scores. Across 60 benchmarks spanning areas such as reasoning, coding, and factual accuracy, **nearly half showed high saturation**. Once we accounted for benchmark age, we found little evidence that private test sets, open-ended questions, or multilingual coverage kept benchmarks useful for longer.

For benchmark designers, the findings point to the value of reporting uncertainty and deciding in advance when to update or retire a test.

[Read the study overview]({% post_url 2026-06-30-saturation-blog %})
