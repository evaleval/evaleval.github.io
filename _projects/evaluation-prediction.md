---
layout: research
title: Evaluation Prediction
permalink: /research/evaluation-prediction/
order: 4
research: true
illustration: show-traces
summary: Predict missing benchmark scores using responses from previous evaluations.
description: Product Kernel Perspective Space (PKPS) helps researchers estimate how a model will perform on a benchmark, even when different models answered different questions.
resource_url: https://huggingface.co/spaces/evaleval/eee-score-prediction
resource_label: Explore predictions
paper_url: https://arxiv.org/abs/2611.03614
paper_arxiv: "2611.03614"
paper_title: "Benchmark Prediction with Sparse and Unpaired Cached Responses"
paper_authors: "Hayden Helm, Avijit Ghosh, Ben Johnson, and Carey Priebe."
paper_year: 2026
bibtex: |
  @misc{helm2026benchmarkprediction,
    title={Benchmark Prediction with Sparse and Unpaired Cached Responses},
    author={Hayden Helm and Avijit Ghosh and Ben Johnson and Carey Priebe},
    year={2026},
    eprint={2611.03614},
    archivePrefix={arXiv},
    primaryClass={cs.LG},
    url={https://arxiv.org/abs/2611.03614}
  }
---

## What can we learn from incomplete results?

Running every model on every question is expensive. One team might test a model on a sample of math problems, while another uses a different sample. Methods that require identical questions discard much of the evidence those teams collected.

## How PKPS works

PKPS compares responses to similar questions. It uses those comparisons to place models with similar behavior near one another in a mathematical space. Researchers can then use the scores of nearby models to estimate missing results.

In tests on two large benchmark suites, PKPS improved prediction accuracy over the baseline methods in the [paper]({{ page.paper_url }}). These estimates can help researchers decide which evaluations to run next. A predicted score still needs a direct evaluation to confirm it.
