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
description: We predicted missing benchmark scores from earlier evaluations. Including models’ answers cut error by 28% on Every Eval Ever and 5% on HELM.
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
