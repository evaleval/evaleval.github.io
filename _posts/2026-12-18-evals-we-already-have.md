---
layout: post
title: "What Can We Learn from the Evals We Already Have?"
date: 2026-12-18
published: false
category: Research
image: "/assets/img/blogs/eee-score-prediction-banner.webp"
authors:
  - name: "John P. Lalor"
tags:
  - "benchmarks"
  - "score prediction"
  - "every eval ever"
description: "Every new model comes with a partial set of evaluations. A new preprint and the EEE Score Prediction Space use the scores and saved answers already in Every Eval Ever to estimate the scores we don't have."
---

<div class="eee-prediction-post" markdown="1">

<style>
.eee-prediction-post .evaluation-figure {
  margin: 2.25rem 0;
}

.eee-prediction-post .mae-table-wrap {
  overflow-x: auto;
  border-top: 1px solid var(--border-strong);
  border-bottom: 1px solid var(--border-strong);
}

.eee-prediction-post .mae-table {
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  font-size: 0.9rem;
  line-height: 1.45;
}

.eee-prediction-post .mae-table th,
.eee-prediction-post .mae-table td {
  padding: 0.45rem 0.75rem;
  border: 0;
  border-bottom: 1px solid var(--border);
  text-align: left;
}

.eee-prediction-post .mae-table th {
  background: transparent;
  font-weight: 500;
}

.eee-prediction-post .mae-table thead th {
  font-size: 0.8rem;
  font-weight: 600;
  vertical-align: bottom;
}

.eee-prediction-post .mae-table thead th:not(:first-child) {
  text-align: right;
}

.eee-prediction-post .mae-table thead small {
  display: block;
  color: var(--fg-muted);
  font-weight: 400;
}

.eee-prediction-post .mae-table td {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.eee-prediction-post .mae-table .mae-group th {
  padding-top: 0.8rem;
  background: var(--bg-subtle);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.eee-prediction-post .mae-table .pkps th,
.eee-prediction-post .mae-table .pkps td {
  color: var(--accent);
}

.eee-prediction-post .mae-table tbody:last-child tr:last-child th,
.eee-prediction-post .mae-table tbody:last-child tr:last-child td {
  border-bottom: 0;
}

.eee-prediction-post .evaluation-figure iframe {
  display: block;
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg-subtle);
}

/* Starting heights from the Space's own view list; the script below resizes
   each frame to the height the Space reports. */
.eee-prediction-post .evaluation-figure--comparison iframe { height: 420px; }
.eee-prediction-post .evaluation-figure--map iframe { height: 760px; }
/* The benchmark chart and the leaderboard list dozens of rows; keep their
   frames short and let the rows scroll inside them. */
.eee-prediction-post .evaluation-figure--bench-error iframe,
.eee-prediction-post .evaluation-figure--leaderboard iframe { height: 760px; max-height: 760px; }

.eee-prediction-post .evaluation-figure figcaption {
  margin-top: 0.8rem;
  color: var(--fg-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}
</style>

<script>
// Fit and theme the EEE Score Prediction Space embeds. The Space reports its
// height in an `eee-embed-height` message and reads `theme` from its URL hash
// when it loads.
(function () {
  var SPACE = "https://evaleval-eee-score-prediction.static.hf.space";
  function spaceFrames() {
    return Array.prototype.filter.call(document.querySelectorAll("iframe[src]"), function (frame) {
      return frame.src.indexOf(SPACE + "/") === 0;
    });
  }
  window.addEventListener("message", function (event) {
    if (event.origin !== SPACE || !event.data || event.data.type !== "eee-embed-height") return;
    var height = Number(event.data.height);
    if (!isFinite(height)) return;
    spaceFrames().forEach(function (frame) {
      if (frame.contentWindow === event.source) {
        frame.style.height = Math.min(Math.max(height, 200), 2400) + "px";
      }
    });
  });
  function syncTheme() {
    var theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    spaceFrames().forEach(function (frame) {
      var url = new URL(frame.src);
      var params = new URLSearchParams(url.hash.slice(1));
      if (params.get("theme") === theme) return;
      params.set("theme", theme);
      url.hash = params.toString();
      // Changing only the hash does not reload a frame, so swap in a new one.
      var fresh = frame.cloneNode(false);
      fresh.src = url.toString();
      frame.replaceWith(fresh);
    });
  }
  document.addEventListener("DOMContentLoaded", syncTheme);
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
</script>

Let's say that you want to compare two language models for a project. You find a relevant benchmark and pull up the leaderboard, but only one of your models is there. A second leaderboard has both models, but it doesn't quite measure the task that you have in mind. A third matches your task and has both models, but one of them is an older version. How do you choose a model when each leaderboard only gives you part of the picture?

This is a familiar evaluation problem. Every new model comes with a partial set of evaluations, and it's hard to compare two models if their evals don't overlap. You could build and run a new eval for both, but that can be expensive. Before you do, how much can you learn from the evaluations that are already out there?

The [Every Eval Ever]({{ site.baseurl }}/infrastructure/2026/02/17/everyevalever-launch/) (EEE) project provides a shared format and a community repository for evaluation results. For each result, you can see the model, the benchmark, the settings, and, where available, the model's answers to individual questions (for details, check out our [EEE paper](https://arxiv.org/abs/2606.14516)).

## Predicting Scores from Saved Answers

Saved answers tell you more than a score does. Two models with the same score might have gotten very different questions right. So, can those answers help us estimate a score that we don't have? That's the question behind a new preprint from Hayden Helm, Avijit Ghosh, Ben Johnson, and Carey Priebe: [*Benchmark Prediction with Sparse and Unpaired Cached Responses*](https://arxiv.org/abs/2611.03614). The saved answers are *sparse* because many models haven't been run on many of the benchmarks, and *unpaired* because two models may not have seen the same questions. Their proposed method, Product Kernel Perspective Space (PKPS), generates low-dimensional representations of models based on their responses for different tasks. Models that give similar answers to similar questions end up close together.

The unpaired part is where things get interesting. If Model A was asked "what's 15% of 80?" and Model B was asked "what's 20% of 60?", comparing their answers is informative even though the questions are not identical. If Model B was asked to summarize a news article, its response is much less informative. PKPS embeds every question and answer, and takes a weighted average over every pair of questions:

$$
\text{similarity}(A, B) = \frac{\sum_i \sum_j w_{ij} \, s_{ij}}{\sum_i \sum_j w_{ij}}
$$

Here, $$w_{ij}$$ is the similarity between Model A's question $$i$$ and Model B's question $$j$$, and $$s_{ij}$$ is the similarity between their answers, both computed from the embeddings. The more alike the questions are, the more the answers count. Whether an answer was correct doesn't enter into it. To estimate a model's score on a benchmark, PKPS uses distance-weighted k-nearest neighbors over the models with a known score.

## PKPS Evaluation

The paper uses two suites where every model has a score on every task, so that scores can be hidden and then predicted: EEE (45 models and 16 tasks, from MATH-MC, GSM-MC, GPQA-Diamond, JudgeBench, and RewardBench 2) and HELM (93 models and 18 tasks, from MATH, WMT-14, MedQA, and LegalBench). There are two prediction problems:

- *Few questions:* predict a model's full-task score from its answers to one or eight randomly sampled questions per task. The baselines are the sample score (the average on those questions), item response theory (IRT), and DKPS, an earlier method that only compares answers to the same questions.
- *Missing scores:* hide half of the model-task pairs and predict their scores. The baseline is low-rank matrix completion (LRMC), which only uses scores.

The metric is mean absolute error (MAE) against the full-task score, averaged over tasks and 16 random seeds. Models from the same developer as the target can't be used as neighbors.

<figure class="evaluation-figure">
<div class="mae-table-wrap">
<table class="mae-table">
  <thead>
    <tr><th scope="col">Method</th><th scope="col">EEE <small>45 models, 16 tasks</small></th><th scope="col">HELM <small>93 models, 18 tasks</small></th></tr>
  </thead>
  <tbody>
    <tr class="mae-group"><th scope="rowgroup" colspan="3">1 question per task</th></tr>
    <tr><th scope="row">Sample score</th><td>22.4</td><td>29.2</td></tr>
    <tr><th scope="row">IRT</th><td>15.7</td><td>34.8</td></tr>
    <tr><th scope="row">DKPS</th><td>11.6</td><td>17.1</td></tr>
    <tr class="pkps"><th scope="row">PKPS</th><td>7.0</td><td>13.7</td></tr>
    <tr class="pkps"><th scope="row">PKPS + sample score</th><td><strong>6.8</strong></td><td><strong>12.6</strong></td></tr>
  </tbody>
  <tbody>
    <tr class="mae-group"><th scope="rowgroup" colspan="3">8 questions per task</th></tr>
    <tr><th scope="row">Sample score</th><td>8.1</td><td>9.2</td></tr>
    <tr><th scope="row">IRT</th><td>13.9</td><td>34.3</td></tr>
    <tr><th scope="row">DKPS</th><td>7.8</td><td>11.1</td></tr>
    <tr class="pkps"><th scope="row">PKPS</th><td>6.0</td><td>10.9</td></tr>
    <tr class="pkps"><th scope="row">PKPS + sample score</th><td><strong>5.0</strong></td><td><strong>7.3</strong></td></tr>
  </tbody>
  <tbody>
    <tr class="mae-group"><th scope="rowgroup" colspan="3">Missing scores</th></tr>
    <tr><th scope="row">LRMC</th><td>9.6</td><td>10.5</td></tr>
    <tr class="pkps"><th scope="row">PKPS</th><td>7.0</td><td>10.4</td></tr>
    <tr class="pkps"><th scope="row">PKPS + LRMC</th><td><strong>6.9</strong></td><td><strong>10.0</strong></td></tr>
  </tbody>
</table>
</div>
  <figcaption>Mean absolute error, in points out of 100 (lower is better). Adapted from Table 1 of the <a href="https://arxiv.org/abs/2611.03614">paper</a>, which also includes completion with less data. Methods that use PKPS are in blue, "+" is a weighted combination (the paper's "Ensemble"), and the lowest error in each column is in bold. On HELM, IRT excludes the WMT-14 tasks.</figcaption>
</figure>

With one question per task, PKPS cuts the error of the sample score by more than half on both suites. On EEE, it's even more accurate than the sample score with eight questions (7.0 vs. 8.1). On HELM, the sample score is better at eight questions (9.2 vs. 10.9). PKPS also has lower error than DKPS and IRT throughout, although DKPS is close on HELM with eight questions. IRT has a hard time here because the models don't share a common set of questions. For missing scores, PKPS is better than LRMC on EEE (7.0 vs. 9.6), but the two are about the same on HELM (10.4 vs. 10.5). Combining PKPS with the baseline gives the lowest error in every panel.

## The EEE Score Prediction Space

The new [EEE Score Prediction Space](https://huggingface.co/spaces/evaleval/eee-score-prediction) predicts scores that are missing from the EEE repository. At the time of this writing, only about 150 of its more than 10,000 models (under 2%) have saved answers, so most predictions rely on scores alone.[^scores-update] In the paper, LRMC first subtracts each model's average and each benchmark's average, then fits a low-rank model to what remains. The EEE Score Prediction Space instead fits a model similar to the 2PL model from IRT to estimate a latent ability term, which gives one ability parameter per model and an intercept and discrimination slope per benchmark. LRMC then fits what the ability term misses. If a model has saved answers, the Space can add [a version of PKPS](https://huggingface.co/spaces/evaleval/eee-score-prediction/blob/main/README.md) that also considers whether each answer was correct.

<figure class="evaluation-figure evaluation-figure--map">
  <iframe src="https://evaleval-eee-score-prediction.static.hf.space/#embed=map" loading="lazy" title="Behavioral map and score gaps, live from the EEE Score Prediction Space"></iframe>
  <figcaption>Live from the <a href="https://huggingface.co/spaces/evaleval/eee-score-prediction">EEE Score Prediction Space</a>. Each dot is a model with saved answers, placed so that models that answer alike sit close together, and colored by the suite of benchmarks its answers come from. Hover over a dot, search for a model, or click a group to filter. Below the map, pairs of models scored on the same task are grouped by PKPS distance (measured in the full embedding, not on the map), with their average score gap in standard deviations.</figcaption>
</figure>

The Space uses five-fold cross-validation, holding out all of a model's scores on a benchmark together. Its predictions have lower error than three alternatives: guessing the benchmark average, using the ability term on its own, and PKPS as formulated in the paper. Most of the improvement over the benchmark average comes from the ability term.

<figure class="evaluation-figure evaluation-figure--comparison">
  <iframe src="https://evaleval-eee-score-prediction.static.hf.space/#embed=comparison" loading="lazy" title="Mean prediction error, live from the EEE Score Prediction Space"></iframe>
  <figcaption>Live from the <a href="https://huggingface.co/spaces/evaleval/eee-score-prediction">EEE Score Prediction Space</a>. "Our method" is the Space's default, "Ability" is the ability term on its own, and "PKPS" follows the paper's formulation. "Our method" and "PKPS" use only scores for models without saved answers.</figcaption>
</figure>

<figure class="evaluation-figure evaluation-figure--bench-error">
  <iframe src="https://evaleval-eee-score-prediction.static.hf.space/#embed=bench-error&amp;reference=mean" loading="lazy" title="Prediction error by benchmark, live from the EEE Score Prediction Space"></iframe>
  <figcaption>Live from the <a href="https://huggingface.co/spaces/evaleval/eee-score-prediction">EEE Score Prediction Space</a>. Each row is a benchmark, with the error on hidden scores of five methods (left is better): guessing the benchmark average, the ability term on its own ("Ability"), the ability term plus LRMC ("LRMC"), PKPS as formulated in the paper, and the Space's default ("Our method"), which adds answer similarity to LRMC when saved answers are available. The percentage on the right compares "Our method" with the benchmark average. Errors are in standard deviations of each benchmark's metric, so benchmarks on different scales can share an axis; hover over a row to see the error in points on 0-100 benchmarks. Scroll within the chart, search for a benchmark, use the menu to re-sort, or click a row to open that benchmark.</figcaption>
</figure>

Each prediction has a 90% interval. About 90% of held-out scores fell inside, but the intervals are wide (about 18 points in either direction on a typical benchmark). Three other limitations:

- Accuracy varies by benchmark, so look yours up first in the chart above. On a small share of benchmarks, predictions were no better than the benchmark average.
- The strongest models can be underestimated. In a scores-only test that held out the top fifth of models on each of 294 benchmarks, predictions were about 13 points too low on average.
- Sources disagree, and a prediction is for one source. When two sources report the same model on the same benchmark, split, and metric, they differ by more than 5 points in 29% of cases (2,477 in all).

## How to use this?

On the first leaderboard, one of the models was missing. Compare its prediction interval to the other model's score on the same benchmark. If that score falls inside the interval, you probably need to run your own eval. If it falls well outside, you have a good idea of which model to test first. The chart below lets you try this on a real benchmark. On the second leaderboard, the benchmark wasn't quite your task, and a prediction won't fix that. On the third, one of the models was an older version. The Space lists versions separately, so check for a prediction for the newer one. Prediction alone might not be enough to choose a model, but it can be useful for deciding what to test next.

<figure class="evaluation-figure evaluation-figure--leaderboard">
  <iframe src="https://evaleval-eee-score-prediction.static.hf.space/#embed=leaderboard&amp;bench=mmlu-pro" loading="lazy" title="Measured and predicted scores, live from the EEE Score Prediction Space"></iframe>
  <figcaption>Live from the <a href="https://huggingface.co/spaces/evaleval/eee-score-prediction">EEE Score Prediction Space</a>. Each row is a model. An open blue circle with a shaded band is a predicted score and its 90% interval; models with a recorded score show that score instead. Click a predicted row to see what went into the prediction, or pick another benchmark.</figcaption>
</figure>

So is a prediction as good as a second measured score? Not quite. The Space doesn't report this, so we checked it ourselves on its data from December 2, 2026. On the 2,439 two-source cases where the Space has held-out predictions for both scores, the sources differed by 4.6 points on average (median 1.9), and the predictions missed by 6.2 (median 3.9). That holds when each benchmark is left out in turn, but not on every benchmark. If you can find another source for a score, use it first.

To conclude, let's return to that 2% number. Most of the uploads to EEE don't include the saved answers. Saved answers can tell us things that scores alone can't, but for most models we don't have them. Someone has already paid to run these evals. If you have the questions, answers, and settings behind a score, [EEE](https://huggingface.co/datasets/evaleval/EEE_datastore) is a good place to share them.

## Explore the work

- [Read the paper](https://arxiv.org/abs/2611.03614)
- [Explore the score predictions](https://huggingface.co/spaces/evaleval/eee-score-prediction)
- [Method code](https://github.com/hhelm10/dkps/tree/pkps) and [Space implementation](https://huggingface.co/spaces/evaleval/eee-score-prediction/tree/main)
- [Every Eval Ever datastore](https://huggingface.co/datasets/evaleval/EEE_datastore)

[^scores-update]: The Space updates daily. The numbers from the Space in this post's text were current as of December 2, 2026. The embedded charts are live and will show newer numbers.

<div class="citation-block">
<span class="citation-label">BibTeX Citation · Blog Post</span>
<pre><code>{% raw %}@misc{lalor2026evalswealreadyhave,
  author       = {Lalor, John P.},
  title        = {What Can We Learn from the Evals We Already Have?},
  year         = {2026},
  month        = dec,
  howpublished = {EvalEval Coalition Blog},
  url          = {https://evalevalai.com/research/2026/12/18/evals-we-already-have/}
}{% endraw %}</code></pre>
</div>

<div class="citation-block">
<span class="citation-label">BibTeX Citation · Paper</span>
<pre><code>{% raw %}@misc{helm2026benchmarkpredictionsparseunpaired,
  title         = {Benchmark Prediction with Sparse and Unpaired Cached Responses},
  author        = {Hayden Helm and Avijit Ghosh and Ben Johnson and Carey Priebe},
  year          = {2026},
  eprint        = {2611.03614},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url           = {https://arxiv.org/abs/2611.03614}
}{% endraw %}</code></pre>
</div>

</div>
