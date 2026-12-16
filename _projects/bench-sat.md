---
layout: research
title: Benchmark Saturation
permalink: /research/benchmark-saturation/
order: 3
research: true
illustration: chasing-sota
stylesheet: /assets/css/saturation.css
summary: Find out when benchmarks stop distinguishing between the best-performing models.
description: A benchmark saturates when it can no longer reliably distinguish the leading models. Across 60 benchmarks, we compared the gap between first and fifth place with the uncertainty in that gap.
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

{% include saturation-figure.html %}

## Key findings

- **29 of 60 benchmarks** showed high or very high saturation.
- **Saturation can happen well below a perfect score.** On LiveBench, the top five models scored around 79%, with just 1.09 percentage points between first and fifth.
- **Larger test sets** tended to separate leading models more clearly. We found little evidence that keeping questions private helped once we accounted for benchmark age.
