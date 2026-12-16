---
layout: research
title: Evaluation Prediction
permalink: /research/evaluation-prediction/
order: 4
research: true
illustration: show-traces
stylesheet: /assets/css/prediction.css
# Table 1, full cohorts, half of the model–task scores observed.
suites:
  - name: Every Eval Ever
    models: 45
    baseline: "0.096"
    ensemble: "0.069"
  - name: HELM
    models: 93
    baseline: "0.105"
    ensemble: "0.100"
summary: Predict missing benchmark scores using responses from previous evaluations.
description: Can we predict a model’s score on a benchmark it hasn’t taken? Our method, PKPS, compares how models answered similar questions in past evaluations, even when they saw different prompts.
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

{% include prediction-figure.html %}

## Key findings

- **Past answers improved predictions.** Adding them to a method that used scores alone reduced mean absolute error by **28% on Every Eval Ever** and **5% on HELM**.
- **Fewer questions could be enough.** On Every Eval Ever, PKPS predicted full test scores more accurately from one answer per task than a simple average of eight answers.
