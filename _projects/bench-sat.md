---
layout: research
title: Benchmark Saturation
permalink: /research/benchmark-saturation/
order: 3
research: true
illustration: chasing-sota
stylesheet: /assets/css/saturation.css
summary: Find out when benchmarks stop distinguishing between the best-performing models.
description: On 29 of the 60 benchmarks we studied, the top five models scored so close together that the tests struggled to tell them apart.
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

## Can a benchmark saturate at 79%?

On **LiveBench**, the five leading models scored around 79%. Just 1.09 percentage points separated first and fifth place. On **MATH-500**, the same gap was one point, but scores ranged from 98.2% to 99.2%. Both tests had trouble distinguishing the leaders, even though LiveBench still had plenty of room for improvement.

We call this **benchmark saturation**. To measure it, we compare the gap between first and fifth place with the uncertainty in that gap. When the gap is small relative to the uncertainty, the saturation index approaches 1. We classify values of 0.70 or higher as high saturation.

## What keeps a benchmark useful?

Larger test sets tended to separate leading models more clearly. Older benchmarks tended to show more saturation, though the evidence for that trend was weak. Once we accounted for age, we found little evidence that keeping questions private or using open-ended tasks helped a benchmark stay useful longer.

If you maintain a leaderboard, report uncertainty alongside scores. When the leading scores cluster within that uncertainty, consider expanding the test before treating a change in rank as evidence of progress.

[Read the study overview]({% post_url 2026-06-30-saturation-blog %})
