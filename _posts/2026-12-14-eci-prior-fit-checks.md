---
layout: post
title: "ECI holds at the frontier, but one capability does not explain the data"
date: 2026-12-14
published: false
wide: true
category: Research
authors:
  - name: "Yanan Long"
tags:
  - "Benchmarks"
  - "AI Evaluation"
  - "Measurement"
description: "We stress-tested Epoch AI's Capabilities Index under its own model. Its uncertainty intervals are well calibrated and the frontier stays put, but one capability per model does not fit the data and weaker models move with the starting assumptions."
---

<div class="eci-style tex2jax_ignore mathjax_ignore">
<style>
.eci-style, .prose .eci-kpi, .prose .eci-fig, .prose .eci-table-card, .prose .eci-blueprint {
  --c1: #257de0;
  --c2: #e76624;
  --c3: #7a5af8;
  --ok: #1f8f63;
  --bad: #c2414b;
  --warn: #b8761d;
  --rep: #a9a7a2;
  --grid: #e8e6e1;
  --axis: #c8c6c0;
  --shade: #f5f4f1;
}
[data-theme="dark"] .eci-style,
[data-theme="dark"] .prose .eci-kpi,
[data-theme="dark"] .prose .eci-fig,
[data-theme="dark"] .prose .eci-table-card,
[data-theme="dark"] .prose .eci-blueprint {
  --c1: #4da3f7;
  --c2: #f4864b;
  --c3: #a68efb;
  --ok: #45be8d;
  --bad: #ea737c;
  --warn: #dfa042;
  --rep: #6b6963;
  --grid: #2e2c28;
  --axis: #484540;
  --shade: #1a1916;
}
.prose .bluf { margin: 8px 0 22px; padding: 18px 22px; background: var(--bg-subtle); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 4px; font-size: 0.98rem; line-height: 1.62; color: var(--fg); }
.prose .bluf > strong:first-child { display: block; margin-bottom: 6px; color: var(--accent); font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.prose .callout { margin: 26px 0; padding: 16px 18px 16px 20px; background: var(--bg-subtle); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 4px; font-size: 0.95rem; line-height: 1.6; color: var(--fg); }
.prose .callout > strong:first-child { color: var(--accent); }
/* KPI Scorecard Strip */
.prose .eci-kpi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 0 0 34px; }
@media (max-width: 900px) { .prose .eci-kpi { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .prose .eci-kpi { grid-template-columns: 1fr; } }
.prose .eci-kcard { display: flex; flex-direction: column; gap: 5px; padding: 14px 15px; background: var(--bg-subtle); border: 1px solid var(--border); border-top: 3px solid var(--kcol, var(--accent)); border-radius: 4px; text-decoration: none; transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease; }
.prose .eci-kcard:hover { border-color: var(--border-strong); transform: translateY(-1px); box-shadow: var(--shadow-card); }
.prose .eci-kcard[data-st="ok"] { --kcol: var(--ok); }
.prose .eci-kcard[data-st="bad"] { --kcol: var(--bad); }
.prose .eci-kcard[data-st="warn"] { --kcol: var(--warn); }
.prose .eci-ktag { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; letter-spacing: .09em; text-transform: uppercase; color: var(--kcol); }
.prose .eci-kval { font-size: 1.45rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.15; color: var(--fg); font-variant-numeric: tabular-nums; }
.prose .eci-ksub { font-size: 12px; line-height: 1.45; color: var(--fg-muted); margin-top: auto; }
/* Interactive Figure Chrome */
.prose .figure.eci-fig { margin: 34px 0; padding: 18px 20px 16px; background: var(--bg-warm, var(--bg)); border: 1px solid var(--border); border-top: 2px solid var(--border-strong); border-radius: 4px; }
@media (max-width: 640px) { .prose .figure.eci-fig { padding: 14px 12px; } }
.prose .eci-fig-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 14px; margin-bottom: 4px; }
.prose .chart-title { margin: 0; font-size: 15px; font-weight: 650; line-height: 1.35; color: var(--fg); }
.prose .eci-fig-kicker { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; letter-spacing: .09em; text-transform: uppercase; color: var(--accent); }
.prose .chart-subtitle { margin: 0 0 12px; color: var(--fg-muted); font-size: 12.5px; line-height: 1.45; }
.prose .eci-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 9px 11px; margin: 0 0 12px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 4px; font-size: 12px; }
.prose .eci-pill-group { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.prose .eci-tlabel { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--fg-muted); margin-right: 4px; }
.prose .eci-pill { appearance: none; border: 1px solid var(--border-strong); background: var(--bg); color: var(--fg-muted); font-family: inherit; font-size: 11.5px; font-weight: 500; padding: 4px 10px; border-radius: 999px; cursor: pointer; line-height: 1.35; transition: all .12s ease; white-space: nowrap; }
.prose .eci-pill:hover { border-color: var(--accent); color: var(--fg); }
.prose .eci-pill.active, .prose .eci-pill[aria-pressed="true"], .prose .eci-pill[aria-selected="true"] { background: var(--fg); color: var(--bg); border-color: var(--fg); font-weight: 600; }
.prose .eci-input { font-family: inherit; font-size: 12px; padding: 4px 9px; border: 1px solid var(--border-strong); border-radius: 4px; background: var(--bg); color: var(--fg); min-width: 170px; }
.prose .eci-input:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
.prose .eci-slider-wrap { display: flex; align-items: center; gap: 8px; flex: 1 1 230px; }
.prose .eci-slider { flex: 1 1 110px; accent-color: var(--c1); cursor: pointer; }
.prose .eci-mono { font-family: 'IBM Plex Mono', monospace; font-variant-numeric: tabular-nums; }
.prose .eci-readout { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; margin: 10px 0 12px; }
.prose .eci-stat { padding: 8px 10px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 4px; }
.prose .eci-stat-l { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 10px; text-transform: uppercase; letter-spacing: .07em; color: var(--fg-muted); }
.prose .eci-stat-v { display: block; font-size: 14px; font-weight: 650; color: var(--fg); font-variant-numeric: tabular-nums; margin-top: 2px; }
.prose .eci-stat-s { display: block; font-size: 11px; color: var(--fg-muted); margin-top: 1px; }
.prose .eci-headroom { margin: 10px 0 4px; padding: 9px 11px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 4px; }
.prose .eci-hr-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; font-size: 12px; color: var(--fg); margin-bottom: 6px; }
.prose .eci-hr-track { position: relative; height: 10px; background: var(--bg-surface); border-radius: 999px; overflow: hidden; }
.prose .eci-hr-lt90 { position: absolute; inset: 0 auto 0 0; background: var(--c1); transition: width .15s ease; }
.prose .eci-hr-lt80 { position: absolute; inset: 0 auto 0 0; background: var(--c2); transition: width .15s ease; }
.prose .chart-legend { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 4px 0 8px; color: var(--fg-muted); font-size: 11.5px; line-height: 1.35; }
.prose .legend-item { display: inline-flex; align-items: center; gap: 6px; color: var(--fg-muted); }
.prose .swatch { display: inline-block; width: 10px; height: 10px; border-radius: 50%; flex: none; }
.prose .swatch.sq { border-radius: 2px; }
.prose .swatch.tri { width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent; border-bottom: 9px solid var(--c2); border-radius: 0; background: transparent !important; }
.prose .chart-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.prose .eci-svg { display: block; width: 100%; min-width: 540px; height: auto; font-family: 'Inter', sans-serif; }
.prose .eci-svg text { fill: var(--fg-muted); font-size: 11.5px; }
.prose .eci-svg .tick { fill: var(--fg-muted); font-size: 10.5px; font-variant-numeric: tabular-nums; }
.prose .eci-svg .lab, .prose .eci-svg .lab2 { paint-order: stroke; stroke: var(--bg-warm, var(--bg)); stroke-width: 3px; stroke-linejoin: round; }
.prose .eci-svg .axt { fill: var(--fg-muted); font-size: 11px; }
.prose .eci-svg .lab { fill: var(--fg); font-size: 11.5px; font-weight: 500; }
.prose .eci-svg .lab2 { fill: var(--fg-muted); font-size: 11px; }
.prose .eci-svg .ptitle { fill: var(--fg); font-size: 12px; font-weight: 600; }
.prose .eci-svg .grid { stroke: var(--grid); stroke-width: 1; }
.prose .eci-svg .axis { stroke: var(--axis); stroke-width: 1; }
.prose .eci-svg .rowrule { stroke: var(--grid); stroke-width: 1; }
.prose .eci-svg .ref { stroke: var(--axis); stroke-width: 1; }
.prose .eci-svg .refd { stroke: var(--border-strong); stroke-width: 1.25; stroke-dasharray: 4 3; }
.prose .eci-svg .shade { fill: var(--shade); }
.prose .eci-svg .ln1 { stroke: var(--c1); stroke-width: 2; stroke-linecap: round; fill: none; }
.prose .eci-svg .ln2 { stroke: var(--c2); stroke-width: 2; stroke-linecap: round; fill: none; }
.prose .eci-svg .ln3 { stroke: var(--c3); stroke-width: 2; stroke-linecap: round; fill: none; }
.prose .eci-svg .proj { stroke-dasharray: 5 4; }
.prose .eci-svg .band1 { stroke: var(--c1); stroke-width: 3.5; stroke-linecap: round; }
.prose .eci-svg .band0 { stroke: var(--fg-muted); stroke-width: 3.5; stroke-linecap: round; }
.prose .eci-svg .m1 { fill: var(--c1); stroke: var(--bg); stroke-width: 1.4; }
.prose .eci-svg .m2 { fill: var(--c2); stroke: var(--bg); stroke-width: 1.4; }
.prose .eci-svg .m3 { fill: var(--c3); stroke: var(--bg); stroke-width: 1.4; }
.prose .eci-svg .m1.open, .prose .eci-svg .m2.open, .prose .eci-svg .m3.open { fill: var(--bg); stroke-width: 2.5; }
.prose .eci-svg .m1.open { stroke: var(--c1); }
.prose .eci-svg .m2.open { stroke: var(--c2); }
.prose .eci-svg .m3.open { stroke: var(--c3); }
.prose .eci-svg .rep { fill: var(--rep); opacity: 0.72; }
.prose .eci-svg .hit { fill: transparent; cursor: pointer; }
.prose .eci-svg .pt { outline: none; cursor: pointer; }
.prose .eci-svg .pt:hover circle, .prose .eci-svg .pt:focus circle, .prose .eci-svg .pt:hover rect, .prose .eci-svg .pt:focus rect, .prose .eci-svg .pt:hover path, .prose .eci-svg .pt:focus path { stroke: var(--fg); stroke-width: 2.2; }
.prose .eci-badge { display: inline-block; font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; padding: 2px 7px; border-radius: 999px; line-height: 1.4; text-transform: uppercase; letter-spacing: .04em; white-space: nowrap; }
.prose .eci-badge.ok { background: color-mix(in srgb, var(--ok) 15%, transparent); color: var(--ok); border: 1px solid color-mix(in srgb, var(--ok) 40%, transparent); }
.prose .eci-badge.bad { background: color-mix(in srgb, var(--bad) 15%, transparent); color: var(--bad); border: 1px solid color-mix(in srgb, var(--bad) 40%, transparent); }
.prose .eci-badge.warn { background: color-mix(in srgb, var(--warn) 15%, transparent); color: var(--warn); border: 1px solid color-mix(in srgb, var(--warn) 40%, transparent); }
.prose .eci-badge.neutral { background: var(--bg-surface); color: var(--fg-muted); border: 1px solid var(--border-strong); }
.prose .figure-caption { margin: 12px 0 0; padding: 12px 0 0; border-top: 1px solid var(--border); color: var(--fg-muted); font-size: 12.5px; line-height: 1.55; }
.prose .figure-caption strong { color: var(--fg); }
/* Leaderboard & Heatmap in Fig 5 */
.prose .eci-lb-grid { display: flex; flex-direction: column; gap: 5px; margin: 6px 0; }
.prose .eci-lb-row { display: grid; grid-template-columns: 28px minmax(120px, 165px) 1fr 78px 66px; align-items: center; gap: 8px; padding: 5px 8px; border-radius: 4px; border: 1px solid transparent; font-size: 12px; }
.prose .eci-lb-row:hover { background: var(--bg-subtle); border-color: var(--border); }
.prose .eci-lb-row.t1 { background: color-mix(in srgb, var(--c1) 7%, transparent); border-color: color-mix(in srgb, var(--c1) 25%, transparent); }
.prose .eci-lb-track { position: relative; height: 14px; background: var(--bg-subtle); border-radius: 3px; }
.prose .eci-lb-ci { position: absolute; top: 5px; height: 4px; background: color-mix(in srgb, var(--c1) 45%, transparent); border-radius: 2px; }
.prose .eci-lb-pt { position: absolute; top: 2px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: var(--c1); border: 1.5px solid var(--bg); }
@media (max-width: 640px) { .prose .eci-lb-row { grid-template-columns: 24px 115px 1fr 64px; } .prose .eci-lb-next { display: none; } }
.prose .eci-hm-wrap { overflow-x: auto; margin: 8px 0; }
.prose .eci-hm-table { width: 100%; border-collapse: separate; border-spacing: 2px; margin: 0; font-size: 11px; font-variant-numeric: tabular-nums; }
.prose .eci-hm-table th, .prose .eci-hm-table td { border: 0 !important; padding: 5px 4px !important; text-align: center !important; border-radius: 3px; }
.prose .eci-hm-table th.rh { text-align: left !important; font-weight: 500; white-space: nowrap; max-width: 140px; overflow: hidden; text-overflow: ellipsis; padding-right: 8px !important; color: var(--fg); background: transparent !important; }
.prose .eci-hm-table th.ch { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--fg-muted); background: transparent !important; }
.prose .eci-hm-cell { cursor: pointer; font-weight: 500; transition: transform .08s ease; }
.prose .eci-hm-cell:hover, .prose .eci-hm-cell.sel { outline: 2px solid var(--fg); outline-offset: -1px; font-weight: 700; }
.prose .eci-hm-diag { background: var(--bg-subtle); color: var(--fg-subtle); }
.prose .eci-duel-bar { padding: 8px 11px; margin: 8px 0 4px; background: var(--bg-subtle); border: 1px solid var(--border); border-left: 3px solid var(--c2); border-radius: 4px; font-size: 12.5px; color: var(--fg); }
/* Structured Tables (Tables 1-4) */
.prose .eci-table-card { margin: 28px 0; }
.prose .eci-table-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 8px; }
.prose .table-title { margin: 0; font-size: 14px; font-weight: 650; color: var(--fg); }
.prose .table-wrap { margin: 0 0 8px; overflow-x: auto; border-top: 1px solid var(--border-strong); border-bottom: 1px solid var(--border-strong); }
.prose .table-wrap table { width: 100%; margin: 0; border-collapse: collapse; font-size: 12.5px; line-height: 1.45; }
.prose .table-wrap th, .prose .table-wrap td { padding: 8px 10px; border: 0; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; color: var(--fg); }
.prose .table-wrap th { background: var(--bg-subtle); font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--fg-muted); }
.prose .table-wrap tbody tr:last-child td { border-bottom: 0; }
.prose .table-wrap tbody tr:hover td { background: color-mix(in srgb, var(--accent) 6%, transparent); }
.prose .table-wrap tbody tr[hidden] { display: none; }
.prose .table-note { margin: 0; color: var(--fg-muted); font-size: 12px; line-height: 1.5; }
/* Blueprint Grid */
.prose .eci-blueprint { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 22px 0 26px; }
@media (max-width: 900px) { .prose .eci-blueprint { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .prose .eci-blueprint { grid-template-columns: 1fr; } }
.prose .eci-bcard { display: flex; flex-direction: column; gap: 6px; padding: 13px 14px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 4px; }
.prose .eci-bfind { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; color: var(--bad); text-transform: uppercase; letter-spacing: .05em; }
.prose .eci-btitle { font-size: 13.5px; font-weight: 650; color: var(--fg); line-height: 1.3; }
.prose .eci-bdesc { font-size: 12px; line-height: 1.5; color: var(--fg-muted); }
/* Sources */
.prose .sources { margin: 40px 0 0; padding: 18px 0 18px; border-top: 1px solid var(--border-strong); color: var(--fg-muted); font-size: 13px; line-height: 1.6; }
.prose .sources > strong:first-child { color: var(--fg); text-transform: uppercase; letter-spacing: .1em; font-size: 11px; }
.prose .source-list { list-style: decimal; margin: 12px 0 0; padding-left: 24px; font-size: 12.5px; line-height: 1.55; }
.prose .source-list li { margin-bottom: 4px; color: var(--fg-muted); }
.prose .source-list cite { font-style: italic; color: var(--fg); }
/* Floating Viewport-Clamped Tooltip */
.eci-tip { position: fixed; z-index: 300; pointer-events: none; opacity: 0; max-width: min(320px, calc(100vw - 24px)); padding: 9px 11px; background: var(--bg); color: var(--fg); border: 1px solid var(--border-strong); border-radius: 6px; box-shadow: var(--shadow-card); font-family: 'Inter', sans-serif; font-size: 12px; line-height: 1.45; transition: opacity .08s ease; }
.eci-tip.show { opacity: 1; }
.eci-tip strong { display: block; color: var(--fg); font-size: 12.5px; margin-bottom: 2px; }
.eci-tip .eci-tip-sub { color: var(--fg-muted); font-size: 11.5px; }
</style>
</div>

<p class="bluf"><strong>Summary.</strong> We refitted the Epoch Capabilities Index (ECI) on Epoch AI's data and stress-tested it against its own model. ECI's 90% uncertainty intervals work as advertised, capturing true values 88.2% of the time in simulation and 89.8% of held-out scores (Epoch reports 89.6%), while frontier scores and ranks stay steady across priors. Both pre-registered tests fail, however. One capability per model fails on curve shape, correlated benchmark errors and lab offsets (adjusted tail probability 0.0053 across 187 replicates), while replacing Epoch's flat prior with a bell curve lifts weak models by up to 28.9 points. Adding developer offsets improves predictions and preserves the frontier, yet the structural misfit stays. None of this proves any published ECI score or ranking wrong. We close with a proposal, not yet built or tested, for an open index in Every Eval Ever.</p>

<div class="eci-kpi tex2jax_ignore mathjax_ignore" aria-label="Audit scorecard">
<a class="eci-kcard" data-st="ok" href="#how-we-audited-eci-and-where-calibration-holds">
<span class="eci-ktag">Calibration · Pass</span>
<span class="eci-kval">89.8%</span>
<span class="eci-ksub">Held-out 90% coverage across 2,704 cells (Epoch reports 89.6%).</span>
</a>
<a class="eci-kcard" data-st="bad" href="#residual-checks">
<span class="eci-ktag">Model fit · Fail</span>
<span class="eci-kval">p = 0.0053</span>
<span class="eci-ksub">3 residual checks outside all 187 replicates; 16 flagged benchmarks.</span>
</a>
<a class="eci-kcard" data-st="warn" href="#prior-shift">
<span class="eci-ktag">Capability priors · Sensitive</span>
<span class="eci-kval">+28.9 pts</span>
<span class="eci-ksub">Peak jump below ECI 100 (59–61/254 fail 0.25W); frontier &le; 1.68 pts.</span>
</a>
<a class="eci-kcard" data-st="ok" href="#frontier-tiers">
<span class="eci-ktag">Frontier ranks · Tiered</span>
<span class="eci-kval">3.29 pts</span>
<span class="eci-ksub">Span across ranks #2–#9. Exact top-10 order holds in 0.75% of draws.</span>
</a>
</div>

## A projection that asks too much of one number

In late November 2026, OpenAI published [a chart of base-model log-perplexity](https://openai.com/index/perplexity-and-intelligence/) ending at an unreleased internal model at 0.732. A widely shared X reply fitted a straight line against Epoch's ECI scores for OpenAI's reasoning flagships, projecting near ECI 178.

Fitted to our 2026-11-13 snapshot of Epoch's data, those seven available flagships project **179.1** (correlation -0.962; GPT-6.2 Astra is absent).[^snapshot] Separate 5th to 95th percentile bands run 175.1 to 183.8 across posterior draws and 177.2 to 183.9 across 82 benchmark subsets. Yet the projection breaks once you stop cherry-picking flagships:

- **Non-reasoning bases diverge:** GPT-4.5 sits roughly 18 points below the flagship trend. Switching to one model per OpenAI base quadruples residual scatter (from 2.26 to 9.49–10.10 points) and pushes the projection to 192.6–195.6.
- **Benchmarks top out:** ECI's hardest test, CL-bench, has midpoint difficulty 180.3. At ECI 177, 19 of 57 benchmarks sit below 90%; by ECI 190, only 7 remain.
- **Pretraining and ECI diverge:** METR [estimates](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/) OpenAI's codebase log-perplexity accelerated sharply in 2026 without a matching jump in ECI, meaning a straight extrapolation risks overshooting.

Use the toggles and slider in **Figure 1** to explore how model selection and benchmark ceilings shift the projection. This motivates our core question: **how much weight can one ECI score carry?**

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="perplexity-line">
<div class="eci-fig-head">
<div class="chart-title">Where the perplexity projection lands, and how few benchmarks stay unsaturated</div>
<span class="eci-fig-kicker">Interactive · Fig 1</span>
</div>
<div class="chart-subtitle">Toggle model sets and adjust log-perplexity to inspect projected ECI and remaining benchmark headroom</div>
<div id="fig1-root"></div>
<figcaption class="figure-caption"><strong>Figure 1.</strong> OpenAI base log-perplexity (read from OpenAI's chart; lower is further right) against refitted ECI. At 0.732, separate 5th to 95th percentile intervals span 175.1 to 183.8 (posterior draws) and 177.2 to 183.9 (82 benchmark subsets). Sources: Epoch snapshot (2026-11-13) and OpenAI chart.</figcaption>
</figure>

## How we audited ECI, and where calibration holds

ECI borrows its math from standardised testing via a one-dimensional Bayesian Beta item-response model: 256 models each get one latent capability, and 57 benchmarks get difficulty, slope and noise across 2,879 scores (anchored at Claude 3.5 Sonnet = 130, GPT-5 = 150).

Before any refits, we locked in two tests (unreviewed outside the project):

- **Model adequacy:** We refitted Epoch's model cleanly,[^mcmc] simulated 199 synthetic **model-true replicates**, refitted all 187 converged replicates identically, and adjusted tail probabilities across seven residual checks (failing below 0.01).
- **Prior robustness:** We swapped Epoch's priors for ten alternatives (a prior counts as resolved once it converges), tested check power on five planted flaws, and ran five-fold cross-validation.

**Under Epoch's assumptions, 90% intervals are well calibrated.** Across 187 of 199 converged model-true replicates, 90% intervals capture true ECI 88.2% of the time across all non-anchor models (90.3% frontier), inside our 85% to 95% target band. In five-fold cross-validation across 217 models with at least six scores, 90% predictive intervals cover **89.8% of 2,704 held-out scores** (Epoch: 89.6%), leave-one-out coverage is 89.5%, and 0 of 44 tested benchmarks fail.

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="residual-checks">
<div class="eci-fig-head">
<div class="chart-title">Residual checks against model-true replicates across four model specifications</div>
<span class="eci-fig-kicker">Model switcher · Fig 2</span>
</div>
<div class="chart-subtitle">Switch between Epoch's baseline (F0) and structural extensions (F2, G3, H1)</div>
<div id="fig2-root"></div>
<figcaption class="figure-caption"><strong>Figure 2.</strong> Standard deviations from each model's converged replicate mean (grey dots). Developer offsets (F2: 115/120), family offsets (G3: 107/180), and exact-0/1 boundary mass (H1: 105/200) still leave residual correlation and curve shape rejected. Source: posterior predictive checks (2026-11-13).</figcaption>
</figure>

## One capability leaves correlated clusters, lab offsets and broken curves

Calibration within a model's own world does not mean those assumptions match reality. **Under Epoch's model, one capability fails decisively.** On residual correlation (3.40, roughly 30 SD above the replicate mean), curve shape (9.5 SD) and lab-by-benchmark offsets (5.5 SD), real data fall outside all 187 replicates (adjusted tail probability 0.0053; Figure 2).

Removing all 16 culprit benchmarks strips out nearly half the dataset (1,398 of 2,879 rows) without fixing residual correlation or curve shape (0.0055 across 180 replicates). Inspecting the residuals in **Figure 3** shows three distinct patterns:

- **Correlated clusters (Tab 1):** 26% of 445 benchmark pairs exceed the 5% independence cutoff *q* = 3.84 (median 1.25 vs. ~0.45 expected). Errors cluster within FrontierMath tiers (*q* = 80.6), OTIS Mock AIME and LMCA (45.1), ARC-AGI versions (44.2) and classic tests like HellaSwag, PIQA, Winogrande, TriviaQA and GSM8K.
- **Lab offsets and source ties (Tab 2):** Anthropic trails prediction on GPQA diamond (*t* = -4.45), while OpenAI beats prediction on FrontierMath Tiers 1 to 3 (+3.92). Swapping 149 Epoch GPQA cells with Every Eval Ever reports crosswalk-classified as independent stops the lab-offset check from failing (0.0155, typical resampled 0.0104), suggesting a source or protocol effect alongside real domain profiles.
- **Broken S-curves (Tab 3):** Observed model scores bend away from Epoch's assumed single logistic slope, a signature also reproduced when planting a second capability dimension (tripping 4 of 7 converged planted-2D fits).

Notice one asymmetry: only the noise-level check showed high planted-flaw power (19 of 19, passing cleanly at 0.81). Low power elsewhere limits what passes can prove, never what rejections expose.[^power]

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="misfit-workbench">
<div class="eci-fig-head">
<div class="chart-title">Inside the structural misfit: clusters, lab offsets and skewed curves</div>
<span class="eci-fig-kicker">3-tab inspector · Fig 3</span>
</div>
<div class="chart-subtitle">Switch tabs to inspect error pairs (T2), developer residuals (T5), and observed vs. fitted curves (T1)</div>
<div id="fig3-root"></div>
<figcaption class="figure-caption"><strong>Figure 3.</strong> Residual-localisation breakdown for Figure 2: top benchmark-pair correlations (Tab 1), standardised lab residuals across 185 cells (Tab 2), and observed scores against Epoch's 90% curve band (Tab 3).</figcaption>
</figure>

## Extensions predict better, yet structural misfit stays

Can extending Epoch's model absorb the misfit? Under our pre-declared gate (convergence, held-out predictive gain, and simulation-based calibration), only **developer-by-benchmark offsets (F2)** qualified cleanly (Table 1). F2 raises five-fold expected log predictive density by +167.1 (SE 20.1), preserves the frontier (within 0.21 interval widths) and identical top-10 set (*r* = 0.9993), yet shifts 109 of 254 non-anchor models past a quarter interval width and flips top-model win odds by up to 18.0 percentage points.

A second candidate, **per-model noise (F5)**, stayed unresolved because fold 0 failed to converge (7 divergences at 16,000 draws; 29 of 30 calibration replicates; +28.6, SE 9.7 on four converged folds).[^f5] Worse, toggling Figure 2 from F0 to F2, exploratory family offsets G3 (4/5 folds converged; 107/180 replicates, 73 capped),[^expansions] and boundary-mass H1 (105/200 replicates, 95 capped) reveals the same bottleneck: developer and family offsets remove lab bias and boundary spikes, **but curve shape and residual correlation still fail outside every simulated dataset.** Attempts to fit a true second dimension (F1, G2, G4) hit time or convergence caps because sign symmetries stall chains.

<div class="eci-table-card tex2jax_ignore mathjax_ignore" id="extensions-table">
<div class="eci-table-head">
<p class="table-title"><strong>Table 1.</strong> Candidate model extensions tested against our convergence, prediction and SBC adoption rule</p>
<div class="eci-pill-group" id="tbl1-filter">
<button type="button" class="eci-pill active" data-filter="all" aria-pressed="true">All (7)</button>
<button type="button" class="eci-pill" data-filter="converged" aria-pressed="false">Converged (5)</button>
<button type="button" class="eci-pill" data-filter="adopted" aria-pressed="false">Adopted (1)</button>
</div>
</div>
<div class="table-wrap" role="region" aria-label="Table 1: Candidate model extensions" tabindex="0">
<table>
<thead><tr><th>Candidate</th><th>Held-out / LOO ELPD gain (SE)</th><th>CV &amp; SBC checks</th><th>Residual checks</th><th>Status</th></tr></thead>
<tbody id="tbl1-body">
<tr data-status="converged"><td><strong>F0 · Epoch baseline (1D Beta-IRT)</strong></td><td>Ref: 3,450 (57) LOO</td><td>5/5 CV (89.8% cov)</td><td>Rejects T1, T2, T5 (0.0053; 187/199)</td><td><span class="eci-badge neutral">Baseline</span></td></tr>
<tr data-status="converged adopted"><td><strong>F2 · + Developer-by-benchmark offsets</strong></td><td>+167.1 (20.1) 5-fold</td><td>5/5 CV; 30/30 SBC</td><td>T5 fixed (0.80); rejects T1, T2 (0.0086; 115/120)</td><td><span class="eci-badge ok">Adopted</span></td></tr>
<tr data-status="converged"><td><strong>G3 · + Dev &amp; family offsets (ta99)</strong></td><td>+379.4 (25.8) LOO; +216.2 (20.8) 4-fold</td><td>4/5 CV (fold 1 failed)</td><td>T5 0.76; rejects T2 (0.0093); T6 spike 27.2 (107/180)</td><td><span class="eci-badge warn">Exploratory</span></td></tr>
<tr data-status="converged"><td><strong>H1 · + Dev, family &amp; 0/1 bounds (ta99)</strong></td><td>+376.1 (26.8) interior LOO</td><td>Exploratory fit</td><td>T5 0.95; T6 fixed (0.085); rejects T1, T2 (0.0094; 105/200)</td><td><span class="eci-badge warn">Exploratory</span></td></tr>
<tr data-status="unresolved"><td><strong>F5 · + Per-model noise level</strong></td><td>+28.6 (9.7) on 4 folds</td><td>4/5 CV (fold 0: 7 div at 16k); 29/30 SBC</td><td>Not run</td><td><span class="eci-badge warn">Unresolved</span></td></tr>
<tr data-status="converged"><td><strong>F4 / F6 · Time drift / Reference prior</strong></td><td>-0.6 (2.5) / -12.8 (9.4) LOO</td><td>No ELPD gain</td><td>Not run</td><td><span class="eci-badge neutral">Not preferred</span></td></tr>
<tr data-status="failed"><td><strong>F1 / F3 / F7 · 2nd dim / Skew / Dev+noise</strong></td><td>Not scored</td><td>Failed checks or 6h cap</td><td>Not run</td><td><span class="eci-badge bad">Did not converge</span></td></tr>
</tbody>
</table>
</div>
<p class="table-note">Only F2 clears all gates. G3 covers 4 converged folds (2,129/2,704 rows); H1's discrete 0/1 bounds compare with F0 on 2,798 interior rows; F5 failed fold 0 (16,000 draws, 7 divergences) and missed SBC replicate 7.</p>
</div>

## Priors lift the bottom 42 models, leaving the frontier steady

Under our pre-registered prior checks, **prior robustness fails at the low end while holding at the frontier.** Epoch places a flat uniform prior on raw capability. Replacing it with a fixed normal (P8) or hierarchical normal (P9) prior moves 59 and 61 of 254 models past a quarter of their 90% interval width (limit: 12). Nearly all movement hits the 42 models below ECI 100, which jump +14.0 (P8) and +17.2 (P9) points on average, led by Cerebras-GPT-13B (+23.4 and +28.9). Use the search box in **Figure 4** to inspect any model; none of the 20 frontier models moves more than 1.68 points, and the top-10 set never alters.

By contrast, alternative hyperpriors and noise priors barely register (rank correlation at least 0.9999), and our local power-scaling screen passes cleanly (0.018 peak vs. 0.05 limit; Table 2).[^p3] Epoch's claim that hyperparameters barely matter is well supported.

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="prior-shift">
<div class="eci-fig-head">
<div class="chart-title">Bell-curve capability priors lift weak models while the frontier holds</div>
<span class="eci-fig-kicker">254-model explorer · Fig 4</span>
</div>
<div class="chart-subtitle">Toggle priors, switch metric units, or search any of the 254 non-anchor models</div>
<div id="fig4-root"></div>
<figcaption class="figure-caption"><strong>Figure 4.</strong> Posterior-mean shift from Epoch's flat prior against baseline ECI (shaded: 42 models below 100; right: 20 frontier models). Source: prior-sensitivity refits (2026-11-13).</figcaption>
</figure>

<div class="eci-table-card tex2jax_ignore mathjax_ignore" id="priors-table">
<div class="eci-table-head">
<p class="table-title"><strong>Table 2.</strong> Ten alternative priors, power-scaling screen, and exploratory priors</p>
</div>
<div class="table-wrap" role="region" aria-label="Table 2: Alternative prior sensitivity summary" tabindex="0">
<table>
<thead><tr><th>Prior group</th><th>Change vs. baseline</th><th>Convergence</th><th>&gt; 0.25 W</th><th>Main finding</th></tr></thead>
<tbody>
<tr><td><strong>P1, P2, P4–P7, P10</strong></td><td>Hyperpriors &amp; noise prior</td><td>7/7</td><td>0 / 254</td><td>Rank r &ge; 0.9999; backs Epoch claim</td></tr>
<tr><td><strong>P3 (noise floor)</strong></td><td>Tighter noise median (ln 0.05)</td><td>2h cap (8k)</td><td>Unresolved</td><td>Grid gap</td></tr>
<tr><td><strong>P8 / P9 (capability)</strong></td><td>Normal(0,3) &amp; hierarchical Normal</td><td>2/2</td><td>59 / 61 (0 frontier)</td><td>&lt;100 +14.0/+17.2 (peak +28.9); frontier &le; 1.68</td></tr>
<tr><td><strong>S5 local screen</strong></td><td>Power-scaling gradient</td><td>254 models</td><td>0 / 254</td><td>Max sensitivity 0.018 (&lt; 0.05 bar)</td></tr>
<tr><td><strong>PR / J2 (exploratory)</strong></td><td>Reference &amp; Jeffreys capability priors</td><td>2/2</td><td>62 (PR) / 40 (J2)</td><td>0 frontier; top 10 unchanged</td></tr>
</tbody>
</table>
</div>
<p class="table-note">Threshold: &le; 12 models overall (&le; 1 frontier) past 0.25 interval widths (W). Peak P9 shift: +28.86 on Cerebras-GPT-13B.</p>
</div>

## First place is clear, while ranks below behave like tiers

On the leaderboard, first place (Claude Fable 5.2) leads by 3.64 points and beats #2 in 99.8% of posterior draws. Below it, **ranks 2 through 9 pack within 3.29 points** and act like overlapping tiers: adjacent win odds run from 51% to 76%, and the exact top-10 ordering appears in only 0.75% of posterior draws (64.7% carry the same 10 models; Figure 5). Because single-capability residuals correlate across tests, Epoch's pairwise win probabilities may also be miscalibrated, as highlighted by View 2's jump when adding developer offsets (GPT-6 Astra vs. Claude Opus 5.5 moves from 71.3% to 89.3%).

Exploratory perturbations in **Figure 6** show benchmark choice affects gaps and weak models as strongly as capability priors:[^exploratory]

- **Single benchmark drops:** Dropping any one benchmark leaves the top-10 set intact across all 57 refits, yet removing anchor-bridge benchmark OTIS Mock AIME shifts every frontier model past 0.25 W and stretches the #1 to #20 span by 2.51 points (-18.36 low-end max).
- **Random 20% drops & anchors:** Dropping a random 20% of benchmarks alters the top-10 set in 4 of 20 runs and swings models below ECI 100 by -14.8 to +15.4 points (mean shift). Swapping anchor models never changes within-draw rankings or pairwise probabilities (at most 1.27 points in gap shifts), though single-model interval widths rescale by factors of 0.45 to 2.01.
- **Evaluator source choice:** Resampling across available Every Eval Ever sources leaves frontier models steady (largest SD 0.38 points overall, or 0.13 among crosswalk-independent sources; up to 6.7% of interval width across frontier models, and 5% for the model with the largest point spread) while weaker 2023 models spread up to 4.27 points.

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="frontier-tiers">
<div class="eci-fig-head">
<div class="chart-title">First place leads cleanly, ranks 2 to 9 form a tier, and pairwise odds shift under F2</div>
<span class="eci-fig-kicker">Tiers & duel matrix · Fig 5</span>
</div>
<div class="chart-subtitle">Compare top-12 interval overlap (View 1) and baseline vs. developer-offset win odds (View 2)</div>
<div id="fig5-root"></div>
<figcaption class="figure-caption"><strong>Figure 5.</strong> Top-12 posterior means and 90% intervals (View 1) plus exact 10x10 win probabilities (View 2). Switching baseline P0 to adopted F2 keeps the top-10 set identical yet shifts pairwise odds up to 18.0 percentage points (GPT-6 Astra vs. Claude Opus 5.5: 71.3% to 89.3%).</figcaption>
</figure>

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="benchmark-drops">
<div class="eci-fig-head">
<div class="chart-title">Benchmark selection moves weak models and frontier gaps as much as priors</div>
<span class="eci-fig-kicker">57 LOBO + 20 random · Fig 6</span>
</div>
<div class="chart-subtitle">Explore single leave-one-out drops, 20 random 20% drops, and the frontier vs. low-end contrast</div>
<div id="fig6-root"></div>
<figcaption class="figure-caption"><strong>Figure 6.</strong> Orange bars ([A4]) mark anchor-evaluated benchmarks. Dropping OTIS Mock AIME stretches the #1–#20 span +2.51 pts; random 20% drops flip the top-10 set in 4/20 runs and swing models below 100 by -14.8 to +15.4 pts.</figcaption>
</figure>

## Checking against Every Eval Ever confirms every verdict

To test whether Epoch's curation drives these results, we built an Every Eval Ever (EEE) mirror swapping 688 of 2,879 cells (366 changed). **Every headline verdict repeats (Table 3):** model adequacy still fails on shape and correlation (17 benchmarks flagged), priors move weak models while holding the frontier within 0.3 points, and unchanged weak models shift up to 13.5 points via shared benchmark curves.

Provenance sets clear limits: 2,191 cells keep Epoch values, 210 EEE cells reuse Epoch's sources, and 280 cells (9.7%) are crosswalk-classified as independent (149 on GPQA diamond; 39 citing aggregator relays alone). An internal third-pass audit of 50 pairs found 0 errors (below 5.8% at 95% confidence). **Figure 7** shows Epoch's 90% intervals cover 87.5% of 520 crosswalk-independent EEE reports (7 with Pareto-k above 0.7) and 96.4% agreement across 418 matched non-Epoch pairs, yet toggling off GPQA diamond (382 reports at 91.4%; 411 of 418 pairs) lowers non-GPQA coverage to 76.8% (106 of 138).

<figure class="figure eci-fig tex2jax_ignore mathjax_ignore" id="eee-transfer">
<div class="eci-fig-head">
<div class="chart-title">Every Eval Ever coverage clears 80% pooled, driven by GPQA diamond</div>
<span class="eci-fig-kicker">Cross-evaluator check · Fig 7</span>
</div>
<div class="chart-subtitle">Toggle GPQA diamond across 520 crosswalk-independent reports (172 models, 17 benchmarks)</div>
<div id="fig7-root"></div>
<figcaption class="figure-caption"><strong>Figure 7.</strong> Share of crosswalk-independent Every Eval Ever reports inside Epoch's 90% leave-cell-out interval (7 reports Pareto-k &gt; 0.7). Non-Epoch source pairs agree 96.4% (411/418 on GPQA diamond).</figcaption>
</figure>

<div class="eci-table-card tex2jax_ignore mathjax_ignore" id="eee-mirror-table">
<div class="eci-table-head">
<p class="table-title"><strong>Table 3.</strong> Epoch snapshot vs. Every Eval Ever partial mirror (688 swapped cells)</p>
</div>
<div class="table-wrap" role="region" aria-label="Table 3: Epoch vs EEE mirror comparison" tabindex="0">
<table>
<thead><tr><th>Check / metric</th><th>Epoch snapshot (2,879)</th><th>EEE mirror (688 swapped, 366 changed)</th></tr></thead>
<tbody>
<tr><td><strong>Simulation 90% ECI coverage (all / frontier)</strong></td><td>88.2% / 90.3% (187/199)</td><td>87.5% / 86.8% (192/199)</td></tr>
<tr><td><strong>Held-out / LOO 90% coverage</strong></td><td>89.8% / 89.5% (0/44 flagged)</td><td>90.0% / 90.0% (0/44 flagged)</td></tr>
<tr><td><strong>Rejected residual checks (adj p &lt; 0.01)</strong></td><td>T1, T2, T5 (0.0053; 16 bench)</td><td>T1, T2 (0.0052; T5 0.0155; 17 bench)</td></tr>
<tr><td><strong>Capability priors P8 / P9 (&gt; 0.25 W)</strong></td><td>59 / 61 (max +28.9)</td><td>58 / 61 (max +19.0)</td></tr>
<tr><td><strong>Shift from EEE score swap alone</strong></td><td>Baseline (seed SD &le; 0.25)</td><td>Top-10 identical; frontier &le; 0.28; low end +13.5</td></tr>
</tbody>
</table>
</div>
<p class="table-note">688 EEE cells: 210 reuse Epoch citations; 280 crosswalk-independent (149 GPQA diamond, 39 aggregator relays). Third-pass 50-pair audit: 0 errors (&lt; 5.8% at 95% confidence).</p>
</div>

<div class="callout tex2jax_ignore mathjax_ignore">
<strong>Every Eval Ever.</strong> An adapter for Epoch's Benchmarking Hub in EvalEval's <a href="https://evalevalai.com/projects/every-eval-ever/">Every Eval Ever</a> (<a href="https://github.com/evaleval/every_eval_ever/pull/346">evaleval/every_eval_ever#346</a>, merged) converts 2,784 of the 2,879 ECI cells (96.7%, up from 688), and <a href="https://huggingface.co/datasets/evaleval/EEE_datastore">datastore</a> ingestion has begun. Because those records ingest Epoch's own scores rather than independent runs, they expand open access without adding independent provenance. Genuine independence still requires independent runs of benchmarks only Epoch currently scores.
</div>

## What this means, and a blueprint for an open index

**Treat ECI as a tier-level frontier summary, not a precision ruler for tight gaps or sub-100 models.** Epoch notes weak-model prior sensitivity, yet two public framings outrun our checks (Table 4): published coverage and PIT diagnostics cannot detect correlated errors, and both linearity and stability fade below ECI 100, where developer-reported scores cluster (463 cells across 13 tests, mean ECI 95.7 vs. 146 to 154 elsewhere).[^sbc] None of this proves any published score or rank wrong.

<div class="eci-table-card tex2jax_ignore mathjax_ignore" id="claims-table">
<div class="eci-table-head">
<p class="table-title"><strong>Table 4.</strong> Epoch's public claims compared with what we find under Epoch's model</p>
<div class="eci-pill-group" id="tbl4-filter">
<button type="button" class="eci-pill active" data-filter="all" aria-pressed="true">All (6)</button>
<button type="button" class="eci-pill" data-filter="supported" aria-pressed="false">Supported (3)</button>
<button type="button" class="eci-pill" data-filter="frontier" aria-pressed="false">Frontier only (2)</button>
<button type="button" class="eci-pill" data-filter="contradicted" aria-pressed="false">Contradicted (1)</button>
</div>
</div>
<div class="table-wrap" role="region" aria-label="Table 4: Epoch claims vs findings" tabindex="0">
<table>
<colgroup><col style="width: 34%;"><col style="width: 44%;"><col style="width: 22%;"></colgroup>
<thead><tr><th>Epoch's claim</th><th>What we find under Epoch's model</th><th>Our reading</th></tr></thead>
<tbody id="tbl4-body">
<tr data-verdict="supported"><td>90% intervals contain <a href="https://epoch.ai/publications/eci-bayesian-methodology#:~:text=89.6%25%20for%20the%20Bayesian%20fit">89.6% of out-of-sample scores</a></td><td>Pooled CV covers 89.8% (2,704 rows), LOO 89.5%, and 520 EEE crosswalk-independent reports 87.5% (91.4% GPQA diamond, 76.8% elsewhere)</td><td><span class="eci-badge ok">Supported</span></td></tr>
<tr data-verdict="supported"><td>A <a href="https://epoch.ai/publications/eci-bayesian-methodology#:~:text=compare%20models%20by%20giving%20the%20probability">72% chance</a> GPT-6 Astra beats Claude Opus 5.5</td><td>Reproduces at 71.3% (jumps to 89.3% under F2). Correlated errors and lab offsets mean pairwise odds may be miscalibrated (untested)</td><td><span class="eci-badge ok">Supported, caveat</span></td></tr>
<tr data-verdict="supported"><td>Hyperparameters by grid search; <a href="https://epoch.ai/publications/eci-bayesian-methodology#:~:text=chose%20fixed%20hyperparameters%20via%20grid%20search">"results are not sensitive to them"</a></td><td>Hyperpriors, noise priors and power-scaling screen (max 0.018 &lt; 0.05) barely move any model; P3 noise-floor timed out</td><td><span class="eci-badge ok">Supported</span></td></tr>
<tr data-verdict="contradicted"><td>Captures <a href="https://epoch.ai/eci#:~:text=designed%20to%20capture%20a%20broad">"a broad, underlying capability"</a> via <a href="https://epoch.ai/publications/eci-bayesian-methodology#:~:text=depends%20on%20a%20single%20capability%20dimension">one dimension</a></td><td>Curve shape, residual correlation and lab offsets fall outside all 187 replicates (0.0053); PIT and coverage miss correlated errors</td><td><span class="eci-badge bad">Contradicted</span></td></tr>
<tr data-verdict="frontier"><td><a href="https://epoch.ai/eci#:~:text=The%20ECI%20scale%20is%20linear">"The ECI scale is linear"</a>, hedged "in theory"</td><td>Gaps hold at the frontier; below 100, scores shift +14 to +17 pts on average under normal priors and -14.8 to +15.4 under random drops</td><td><span class="eci-badge warn">Frontier only</span></td></tr>
<tr data-verdict="frontier"><td>Values <a href="https://epoch.ai/eci#:~:text=values%20may%20shift%20slightly%20even%20for%20models">"may shift slightly"</a> as models/evals are added</td><td>Top-10 holds across all 57 single-benchmark drops; random 20% drops change the top-10 in 4/20 refits and swing the low end</td><td><span class="eci-badge warn">Frontier only</span></td></tr>
</tbody>
</table>
</div>
<p class="table-note">Quoted from Epoch ECI pages; measured on our 2026-11-13 snapshot (2,879 cells vs. Epoch's 2,810). Frontier = 20 models; below 100 = 42 models under Epoch's priors. None of this proves any published ECI score or ranking wrong.</p>
</div>

With OpenAI's chart and [Anthropic's call](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) for an aggregate post-training metric raising the stakes, the six-card blueprint below sets out our **proposal, not yet built or tested**, for an open index inside Every Eval Ever. Next, we need independent runs of Epoch-only benchmarks and vetting for Health and Law candidates (MedQA and LegalBench) absent from ECI.

<div class="eci-blueprint tex2jax_ignore mathjax_ignore" aria-label="Six principles linking audit findings to the proposed Every Eval Ever index">
<div class="eci-bcard">
<span class="eci-bfind">1D fit failed · q = 80.6 clusters</span>
<span class="eci-btitle">1 · Lead with a family profile; earn any scalar</span>
<span class="eci-bdesc">Report coherent benchmark-family scores first. Publish one headline number only if a scalar preserves rankings without hiding cross-domain tradeoffs.</span>
</div>
<div class="eci-bcard">
<span class="eci-bfind">Low-end prior jump · +28.9 pts</span>
<span class="eci-btitle">2 · Show evidence beside capability</span>
<span class="eci-bdesc">Display benchmark counts, unique evaluators, first- vs. third-party share and replicate disagreement right beside every score. Too little data means abstain.</span>
</div>
<div class="eci-bcard">
<span class="eci-bfind">Ranks 2–9 in 3.29 pts · 4/20 flips</span>
<span class="eci-btitle">3 · Publish stability and explicit tiers</span>
<span class="eci-bdesc">Test leave-one-family-out stability automatically and group close models into tiers whenever evidence cannot settle an ordering.</span>
</div>
<div class="eci-bcard">
<span class="eci-bfind">Coupled refits shift models +13.5</span>
<span class="eci-btitle">4 · Pin snapshots; never alter raw logs</span>
<span class="eci-bdesc">Version the derived index against frozen datastore commits. Keep imputed estimates out of measured scores and evidence counts.</span>
</div>
<div class="eci-bcard">
<span class="eci-bfind">F2 fixes T5 (+167 ELPD), keeps T2</span>
<span class="eci-btitle">5 · Start simple; earn complexity out-of-sample</span>
<span class="eci-bdesc">Begin with transparent weighted family means and adopt multidimensional IRT only where it improves held-out predictions and stays calibrated.</span>
</div>
<div class="eci-bcard">
<span class="eci-bfind">Only 9.7% crosswalk-indep cells</span>
<span class="eci-btitle">6 · Build open metadata plumbing first</span>
<span class="eci-bdesc">Canonicalise model/benchmark IDs, deduplicate relays, and capture scaffold, budget and trial counts in the EEE schema.</span>
</div>
</div>

We are building this in the open under Eval Cards. Critiques, family groupings and independent benchmark runs submitted to Every Eval Ever are welcome.

**Acknowledgement.** We thank Epoch AI for publishing the data, code and methodology behind ECI in sufficient detail to audit and refit cleanly.

[^snapshot]: Our 2026-11-13 snapshot holds 2,879 scores against 2,810 in Epoch's published Bayesian fit; flagship refit values differ by -0.24 to +1.69 points from chart-read Epoch figures.
[^mcmc]: Baseline fit diagnostics: 0 divergences, maximum R-hat 1.004 and minimum bulk effective sample size 1,076.
[^power]: Planted-flaw power among converged runs: residual correlation caught 7/7 converged planted-2D fits (only 7/20 converged), curve shape 2/14, lab offsets 0/18, time drift 0/16; boundary pile-up and tail spread had no planted test.
[^f5]: Earlier automated notes counted non-converged fold 0 (+33.4, SE 10.4) and marked F5 adopted; manual audit caught 7 divergences at 16,000 draws in fold 0 and missing SBC replicate 7.
[^expansions]: On 4/5 converged folds (2,129/2,704 rows), family-plus-dev offsets (G3) gained +216.2 ELPD (SE 20.8); fold 1 failed twice and 73/180 replicates hit the 6-hour cap. Boundary-mass H1 hit the 6-hour cap in 95/200 replicates.
[^p3]: One noise prior needed three attempts after hitting 2-hour timeouts; converged sensitivity remained below 0.0067 interval widths.
[^exploratory]: Benchmark-drop, anchor-swap and resampling analyses are exploratory (single fit seed; sampler noise up to 0.25 pts between seeds; anchor swaps re-applied to posterior draws without refitting).
[^sbc]: Preset simulation-based calibration flagged 33 of 311 parameters (19 small/early model ECIs, 14 benchmark difficulties, none at the frontier); separating simulation from model quirks would require posterior SBC.

<div class="sources tex2jax_ignore mathjax_ignore">
<strong>Sources</strong>
<ol class="source-list">
<li>Säilynoja, Schmitt, Bürkner and Vehtari (2025). <cite>Posterior SBC: Simulation-Based Calibration Checking Conditional on Data</cite>. <a href="https://arxiv.org/abs/2502.03279" rel="noopener noreferrer" target="_blank">arXiv:2502.03279</a>.</li>
<li>Epoch AI (2026). <cite>Updating the ECI methodology to use a Bayesian model</cite>. <a href="https://epoch.ai/publications/eci-bayesian-methodology" rel="noopener noreferrer" target="_blank">epoch.ai</a>.</li>
<li>Pachocki (2026). <cite>Perplexity and Intelligence</cite>. OpenAI, 22 November 2026. <a href="https://openai.com/index/perplexity-and-intelligence/" rel="noopener noreferrer" target="_blank">openai.com</a>.</li>
<li>Cotra, Denain and Cunningham (2026). <cite>Interpreting a recent acceleration in pretraining loss</cite>. METR, 24 November 2026. <a href="https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/" rel="noopener noreferrer" target="_blank">metr.org</a>.</li>
<li>Kaplan (2026). <cite>Measuring model capabilities for pacing the frontier</cite>. Anthropic, 4 December 2026. <a href="https://www.anthropic.com/research/measuring-capabilities-pacing-frontier" rel="noopener noreferrer" target="_blank">anthropic.com</a>.</li>
<li>Long (2026). <cite>ECI prior and fit checks</cite>, full study record and Every Eval Ever companion analyses. <a href="https://github.com/yananlong/every_eval_ever/tree/da777517d8248cdb9fa95471bdbfe87d3bd466f3/docs/research/eci-prior-fit-checks" rel="noopener noreferrer" target="_blank">study folder, commit da77751</a>; <a href="https://github.com/yananlong/every_eval_ever/pull/14" rel="noopener noreferrer" target="_blank">PR #14</a>.</li>
<li>Epoch AI (live). <cite>Epoch Capabilities Index</cite>. <a href="https://epoch.ai/eci" rel="noopener noreferrer" target="_blank">epoch.ai/eci</a>.</li>
<li>Epoch AI (live). <cite>ECI documentation: Methodology</cite>. <a href="https://epoch.ai/data/eci-documentation/methodology" rel="noopener noreferrer" target="_blank">epoch.ai</a>.</li>
<li>Epoch AI (live). <cite>Benchmarking Hub</cite> data, snapshot of 2026-11-13. <a href="https://epoch.ai/benchmarks" rel="noopener noreferrer" target="_blank">epoch.ai/benchmarks</a>.</li>
<li>EvalEval Coalition (live). <cite>Every Eval Ever datastore</cite>. <a href="https://huggingface.co/datasets/evaleval/EEE_datastore" rel="noopener noreferrer" target="_blank">huggingface.co</a>.</li>
</ol>
</div>

<div class="eci-scripts tex2jax_ignore mathjax_ignore">
<script type="application/json" id="eci-data">{"fig1":{"flagships":[{"m":"o3","b":"GPT-4.1/o3","l":0.902,"e":147.06,"g":"flagship"},{"m":"GPT-5","b":"GPT-5/5.1","l":0.893,"e":150.0,"g":"flagship"},{"m":"GPT-5.2","b":"GPT-5.2","l":0.889,"e":154.48,"g":"flagship"},{"m":"GPT-5.4","b":"GPT-5.4","l":0.871,"e":157.83,"g":"flagship"},{"m":"GPT-5.5","b":"GPT-5.5","l":0.849,"e":160.11,"g":"flagship"},{"m":"GPT-5.6 Sol","b":"GPT-5.6 Sol","l":0.828,"e":162.99,"g":"flagship"},{"m":"GPT-6 Astra","b":"GPT-6 Astra","l":0.783,"e":169.02,"g":"flagship"}],"min_pts":[{"m":"GPT-3.5 Turbo (Jun 2023)","b":"GPT-3.5","l":0.986,"e":106.05,"inFlag":false},{"m":"GPT-4 (Jun 2023)","b":"GPT-4","l":0.913,"e":120.13,"inFlag":false},{"m":"GPT-4 Turbo (Nov 2023)","b":"GPT-4 Turbo","l":0.909,"e":124.77,"inFlag":false},{"m":"GPT-4o (Aug 2024)","b":"GPT-4o/o1","l":0.904,"e":127.09,"inFlag":false},{"m":"GPT-4.5","b":"GPT-4.5","l":0.876,"e":136.44,"inFlag":false},{"m":"GPT-4.1","b":"GPT-4.1/o3","l":0.902,"e":136.15,"inFlag":false},{"m":"GPT-5","b":"GPT-5/5.1","l":0.893,"e":150.0,"inFlag":true},{"m":"GPT-5.2","b":"GPT-5.2","l":0.889,"e":154.48,"inFlag":true},{"m":"GPT-5.4","b":"GPT-5.4","l":0.871,"e":157.83,"inFlag":true},{"m":"GPT-5.5","b":"GPT-5.5","l":0.849,"e":160.11,"inFlag":true},{"m":"GPT-5.6 Sol","b":"GPT-5.6 Sol","l":0.828,"e":162.99,"inFlag":true},{"m":"GPT-6 Astra","b":"GPT-6 Astra","l":0.783,"e":169.02,"inFlag":true}],"max_pts":[{"m":"GPT-3.5 Turbo (Jan 2024)","b":"GPT-3.5","l":0.986,"e":113.12},{"m":"GPT-4 (Mar 2023)","b":"GPT-4","l":0.913,"e":121.77},{"m":"GPT-4 Turbo (Apr 2024)","b":"GPT-4 Turbo","l":0.909,"e":125.82},{"m":"o1","b":"GPT-4o/o1","l":0.904,"e":141.16},{"m":"GPT-4.5","b":"GPT-4.5","l":0.876,"e":136.44},{"m":"o3-pro","b":"GPT-4.1/o3","l":0.902,"e":147.46},{"m":"GPT-5 Pro","b":"GPT-5/5.1","l":0.893,"e":151.23},{"m":"GPT-5.2 Pro","b":"GPT-5.2","l":0.889,"e":157.28},{"m":"GPT-5.4 Pro","b":"GPT-5.4","l":0.871,"e":160.24},{"m":"GPT-5.5 Pro","b":"GPT-5.5","l":0.849,"e":162.71},{"m":"GPT-5.6 Sol","b":"GPT-5.6 Sol","l":0.828,"e":162.99},{"m":"GPT-6 Astra","b":"GPT-6 Astra","l":0.783,"e":169.02}],"fits":{"flagships":{"label":"7 reasoning flagships","n":7,"a":304.35,"b":-171.066,"sd":2.26,"r":-0.962,"p0732":179.13,"xmin":0.783,"xmax":0.902},"all_min":{"label":"12 bases (lowest ECI per base)","n":12,"a":453.85,"b":-352.839,"sd":9.49,"r":-0.89,"p0732":195.57,"xmin":0.783,"xmax":0.986},"all_max":{"label":"12 bases (highest ECI per base)","n":12,"a":418.928,"b":-309.148,"sd":10.1,"r":-0.849,"p0732":192.63,"xmin":0.783,"xmax":0.986}},"band_post":[175.08,183.79],"band_bsel":[177.24,183.9],"headroom":{"160":[41,30,14],"161":[40,28,14],"162":[36,26,13],"163":[35,25,13],"164":[34,25,10],"165":[32,23,9],"166":[31,23,7],"167":[30,22,7],"168":[29,20,7],"169":[28,19,6],"170":[28,19,5],"171":[28,18,5],"172":[27,15,5],"173":[25,15,5],"174":[22,14,4],"175":[21,11,4],"176":[20,10,4],"177":[19,9,3],"178":[19,9,1],"179":[18,8,1],"180":[17,7,1],"181":[14,7,0],"182":[12,7,0],"183":[11,7,0],"184":[11,6,0],"185":[10,5,0],"186":[10,4,0],"187":[9,4,0],"188":[8,4,0],"189":[7,4,0],"190":[7,4,0],"191":[6,4,0],"192":[6,4,0],"193":[6,4,0],"194":[6,3,0],"195":[6,3,0],"196":[6,3,0],"197":[6,2,0],"198":[6,1,0],"199":[6,1,0],"200":[6,1,0],"201":[6,1,0],"202":[6,1,0],"203":[5,1,0],"204":[5,1,0],"205":[5,1,0],"206":[4,1,0],"207":[4,1,0],"208":[3,0,0],"209":[3,0,0],"210":[3,0,0]},"hardest":[{"b":"CL-bench","edi":180.3,"slp":0.051},{"b":"SpireClimb","edi":177.5,"slp":0.222},{"b":"CL-bench Life","edi":177.1,"slp":0.073},{"b":"Remote Labor Index","edi":176.6,"slp":0.153},{"b":"PostTrainBench","edi":173.2,"slp":0.068},{"b":"OSWorld 2.0","edi":169.8,"slp":0.151},{"b":"WeirdML v3","edi":168.1,"slp":0.158},{"b":"Furniture Assembly","edi":165.8,"slp":0.301}],"gpt45_gap":18.1},"fig2":{"order":["T2","T1","T5","T3","T6","T7","T4"],"names":{"T1":"Curve shape","T2":"Residual correlation","T3":"Noise level","T4":"Time drift","T5":"Lab by benchmark","T6":"Boundary pile-up (0/1)","T7":"Extreme tail spread"},"power":{"T3":"19/19 planted flaws caught (verified power)","T2":"7/7 converged fits of 20 caught planted 2nd dim","T1":"2/14 converged fits caught planted 2nd dim","T5":"0/18 converged fits caught planted lab offset","T4":"0/16 converged fits caught planted drift","T6":"No planted-flaw power test","T7":"No planted-flaw power test"},"models":{"F0":{"label":"Epoch baseline (F0)","conv":"187/199 replicates converged","pFloor":0.0053,"note":"Primary audit model. Reality sits beyond all 187 model-true replicates on residual correlation, curve shape and lab-by-benchmark offsets.","checks":{"T2":{"obs":3.402,"mean":1.185,"max":1.383,"z":29.94,"p":0.0053,"eti90":[1.071,1.316],"z_eti90":[-1.55,1.76],"z_max":2.67,"z_reps":[0.22,0.13,-1.79,-1.23,-0.99,-0.15,-1.61,1.75,-2.36,0.81,-2.36,-0.28,-0.7,-0.24,1.04,0.16,1.03,-0.35,0.32,-1.29,1.93,0.42,0.33,0.45,0.29,2.67,-2.11,-0.18,1.56,-0.07,-0.98,0.63,1.35,1.16,-0.82,-0.19,0.4,-0.37,-0.39,1.19,-0.68,0.03,-0.41,-0.65,-1.57,-0.3,-0.32,-0.47,0.82,-1.53,-0.15,1.77,-0.49,1.47,-0.12,-0.19,-0.45,-0.51,-0.94,0.37,-0.51,0.91,-1.0,0.85,-1.4,-1.47,-0.15,0.17,0.07,-0.52,-1.77,-0.71,-1.45,1.05,1.97,0.95,0.23,2.27,-0.6,-0.25,-0.95,-0.43,-0.52,0.82,-0.06,-0.3,-0.36,0.49,-0.45,0.25,1.83,1.74,-0.16,0.3,1.87,-1.01,1.4,-1.43,-0.33,-0.22,-0.13,-0.29,0.4,-0.4,0.21,-0.48,1.03,-0.23,-0.11,1.26,0.15,-0.42,-0.01,-1.5,0.34,0.25,0.53,-0.52,0.27,-0.38,0.74,-0.31,-0.29,-1.06,-0.84,2.08,2.35,1.32,-1.17,-1.12,0.47,1.04,0.46,0.33,-0.61,0.18,-0.8,-1.21,1.7,0.24,-0.72,-0.5,0.03,-1.12,-0.01,1.41,0.22,-0.35,0.81,-0.33,-0.58,0.35,1.31,-1.14,-1.56,0.33,-0.65,0.21,0.64,1.45,-0.95,-0.03,-1.13,0.01,-0.42,0.15,-0.5,-1.74,-0.02,1.37,1.53,-0.15,1.55,-0.16,-0.91,-1.07,-2.14,2.51,0.78,0.73,-0.5,-0.48,0.43,1.66,-0.25,1.09,-0.74]},"T1":{"obs":4.503,"mean":2.09,"max":2.764,"z":9.53,"p":0.0053,"eti90":[1.668,2.492],"z_eti90":[-1.67,1.59],"z_max":2.66,"z_reps":[0.03,0.7,-0.06,-1.32,0.77,-0.46,1.59,-0.09,1.2,-0.9,0.88,0.08,0.07,1.41,-0.07,0.84,-0.96,1.59,0.51,-0.96,-0.26,0.25,1.15,-0.58,0.76,1.07,0.11,0.75,-1.06,0.22,-0.34,1.32,-1.1,1.18,0.59,-0.11,-1.96,1.16,-0.68,0.9,0.67,0.95,-0.63,-0.21,1.35,-1.0,0.56,-1.28,1.29,-0.73,-1.08,0.26,0.09,-0.5,-2.58,0.94,1.29,-0.35,-0.07,1.55,1.32,-1.78,-0.89,0.1,-0.11,1.8,0.67,-0.24,0.63,-0.02,0.99,2.66,0.2,0.77,1.38,1.44,0.29,-0.79,-0.94,-0.48,-1.44,-0.26,1.58,-1.81,0.9,-1.51,-0.07,0.24,0.39,-1.86,0.11,-0.46,-1.74,0.36,-0.49,1.82,-0.14,-0.37,-1.33,-0.79,-0.8,0.13,2.21,0.66,1.47,-0.62,-1.43,1.22,-0.9,0.32,-0.02,-1.0,-0.21,-1.03,-0.56,-1.01,1.97,0.16,-1.23,-0.13,-1.0,-0.43,-1.93,0.49,-0.46,1.64,-0.5,0.26,-0.53,-0.78,-0.74,0.04,-1.46,-0.38,0.74,0.57,-0.02,0.3,-0.68,-0.37,-0.31,0.19,-0.84,-0.13,-0.13,1.53,2.05,-1.27,0.19,1.04,0.2,0.41,0.51,-0.95,-0.01,1.21,1.26,0.78,-0.5,0.35,-0.23,-0.77,0.24,0.43,-1.76,0.15,-0.41,-0.96,-1.19,1.64,2.04,-0.17,1.49,1.45,-1.91,-0.26,-1.02,-0.23,-0.97,-0.47,0.69,-1.18,-0.37,-1.81,-0.71,-1.19,-1.03]},"T5":{"obs":4.455,"mean":2.468,"max":3.966,"z":5.53,"p":0.0053,"eti90":[1.987,3.158],"z_eti90":[-1.34,1.92],"z_max":4.17,"z_reps":[-0.71,-0.79,-0.26,-0.49,0.22,0.16,-1.13,0.15,3.46,-2.18,-0.19,1.45,0.79,-0.66,0.19,-0.64,-0.17,0.52,1.94,0.4,-0.44,0.31,-1.26,-1.1,-0.18,-0.03,-1.21,-0.58,-1.25,0.93,-0.43,-0.16,0.25,-0.69,0.4,-0.51,-1.57,-0.99,-1.0,2.08,1.61,0.58,1.29,0.64,-0.18,-0.47,-0.3,-1.34,-0.72,-0.39,0.14,-1.21,-0.39,0.46,-1.45,-0.04,0.3,0.79,0.68,-0.97,0.35,-1.29,0.3,-0.57,-0.33,0.55,0.14,3.03,1.04,3.08,1.47,-0.75,-0.36,-0.68,-0.51,-0.61,0.4,-1.0,-0.94,1.32,0.08,1.88,0.39,2.1,0.12,0.49,-1.52,-0.4,0.65,-1.01,0.72,-0.38,0.17,-0.92,1.53,-0.26,0.06,-0.08,-1.43,0.29,0.7,-0.3,-0.29,0.93,-1.17,0.27,-1.08,-0.39,-1.34,2.11,0.33,-0.83,1.05,0.63,-0.19,-0.04,-0.48,-0.17,1.59,-0.8,-0.59,-0.2,-0.79,-1.49,-1.88,-0.54,0.96,0.1,-0.14,0.0,1.44,0.54,-0.26,0.8,-0.03,0.28,-0.84,0.66,-0.26,-0.07,1.09,-0.56,0.51,1.13,-0.51,0.31,0.3,0.3,-0.85,-0.08,4.17,-0.88,-0.56,2.09,-0.38,-0.27,-0.38,-1.62,0.09,-0.82,0.03,0.12,-0.1,0.93,-0.36,-0.74,-1.03,1.32,-0.83,0.76,-0.7,-1.46,-1.11,-0.31,-0.68,1.94,0.15,-0.96,-0.07,0.84,0.99,0.96,-1.28,0.27,-0.42,-0.47,0.06]},"T3":{"obs":0.081,"mean":0.073,"max":0.11,"z":0.7,"p":0.8138,"eti90":[0.059,0.092],"z_eti90":[-1.38,1.76],"z_max":3.46,"z_reps":[1.77,-0.77,-1.4,-0.89,-0.46,1.35,1.49,-0.29,0.69,0.76,0.12,0.12,-1.05,-0.4,1.2,0.12,-1.29,1.09,2.49,1.87,-0.8,-0.54,3.46,1.06,-0.74,-0.93,1.88,-0.39,-1.95,-1.07,0.22,0.09,-0.23,-1.93,1.62,0.29,0.3,-0.01,-0.6,-0.64,1.74,-0.19,0.43,0.49,-1.1,-0.44,0.68,-0.65,-0.69,-0.4,0.31,-0.08,-0.54,0.84,0.74,-0.67,-0.57,0.16,-0.21,-0.35,-0.89,1.71,-0.09,1.75,0.76,0.09,-0.64,1.11,-1.09,1.06,-1.37,-0.93,0.18,0.77,0.81,0.07,-0.33,-0.75,0.69,0.4,-0.24,-1.06,-1.38,-0.29,-0.13,0.36,-1.26,-1.94,1.42,-0.4,0.29,0.14,-0.59,-1.19,0.22,-0.73,-0.27,-0.08,-1.55,-1.12,0.8,-0.61,0.84,-0.31,-0.42,-1.08,1.43,1.85,-0.71,0.31,-0.86,0.2,-0.59,-0.3,-0.86,-0.14,0.36,-0.83,1.38,-1.13,1.37,0.85,-0.54,1.25,0.69,-0.75,0.87,0.64,-0.32,-1.65,0.44,-1.83,-0.44,2.39,-0.68,0.13,0.83,0.78,0.6,-0.47,0.6,-0.49,-0.22,-0.22,-1.26,0.41,-0.39,1.06,-0.64,1.47,-1.15,-1.3,-1.19,-0.3,-0.84,0.01,1.03,-0.94,-0.72,1.11,1.52,2.01,2.05,-0.52,-0.07,-0.19,0.93,-0.96,-0.53,0.0,-0.17,-0.01,1.16,-0.8,0.94,1.58,0.71,-1.77,0.2,-0.88,-1.24,-1.16,-1.54,1.9,-0.86,-0.69,0.27]},"T6":{"obs":11.561,"mean":2.496,"max":11.334,"z":4.41,"p":0.2181,"eti90":[0.188,6.418],"z_eti90":[-1.12,1.91],"z_max":4.3,"z_reps":[1.49,0.91,-0.63,-0.47,0.14,0.37,0.57,-0.98,0.55,1.94,-0.69,-0.45,-1.01,0.4,0.66,-1.16,-1.2,-0.01,-0.0,-0.17,-0.64,0.07,-0.92,0.28,0.04,-0.99,1.25,0.29,-0.31,-1.19,0.74,-0.57,0.17,-0.92,-1.02,-0.08,-0.22,-0.85,-0.34,-0.99,0.6,-1.11,-0.13,0.85,-1.02,-0.09,-0.82,-0.73,-0.98,-0.51,-0.59,0.11,1.34,-0.0,-0.36,1.78,-0.19,1.33,-0.48,-0.93,-0.08,1.3,1.67,-0.12,0.27,-1.03,1.64,2.44,-0.88,0.3,1.48,-0.96,-0.97,0.19,0.32,-0.56,-0.85,1.88,-0.52,3.46,-0.36,-1.17,-0.4,1.05,-0.63,-0.64,-0.96,0.52,1.45,1.94,-0.32,-0.27,-0.82,-0.87,-0.17,0.15,-0.0,0.5,-0.09,-0.73,-1.13,-0.74,0.38,4.3,-0.41,0.01,-0.91,0.2,1.12,0.99,-0.83,-0.91,0.52,0.01,-0.59,1.55,-0.96,-1.02,-0.93,-1.11,0.28,-0.89,-1.13,1.05,2.07,-1.06,1.34,1.03,-0.46,0.45,2.12,-0.45,1.54,1.92,0.07,-0.62,0.1,-0.98,-0.5,-0.3,-0.41,-1.05,-0.61,1.64,-0.67,1.29,-0.47,-1.21,-0.25,-0.74,0.2,1.8,0.02,-1.2,-0.85,-1.13,0.55,0.52,-0.95,-0.18,1.02,-0.87,-0.52,1.52,1.21,-0.85,-0.71,-0.63,-0.71,-0.28,-0.79,-0.6,0.06,2.03,2.05,-0.65,0.64,0.43,-1.06,-0.94,-0.48,-1.21,-0.21,-0.15,1.34,-0.7,0.37]},"T7":{"obs":3.644,"mean":3.252,"max":13.555,"z":0.23,"p":0.8936,"eti90":[1.961,6.631],"z_eti90":[-0.76,1.99],"z_max":6.06,"z_reps":[-0.61,-0.26,0.74,0.04,-0.76,-0.67,-0.29,-0.55,6.06,-0.52,-0.28,-0.62,2.7,0.06,-0.42,-0.56,2.98,-0.73,-0.76,-0.21,-0.25,-0.67,-0.73,-0.55,-0.21,1.13,-0.82,-0.76,0.51,1.6,-0.69,-0.18,-0.52,0.9,-0.73,2.97,-0.6,-0.18,-0.28,-0.31,-0.78,-0.07,-0.5,-0.09,-0.09,-0.84,-0.6,-0.36,-0.27,-0.8,-0.4,-0.2,-0.49,-0.81,-0.61,0.74,-0.49,0.24,0.06,0.01,-0.26,-0.4,-0.29,-0.48,-0.04,-0.62,0.12,-0.71,0.8,1.25,0.23,-0.17,-0.19,2.02,2.36,-0.28,-0.7,-0.65,-0.33,-0.56,-0.69,4.4,0.79,-0.35,-0.15,-0.79,-0.31,0.44,-0.55,-0.36,-0.64,0.15,0.95,1.47,0.19,0.56,-0.49,-0.15,-0.11,-0.72,0.2,0.69,0.28,-0.14,0.19,-0.2,-0.69,4.07,-0.29,0.43,-0.02,-0.34,-0.15,0.24,-0.2,-0.29,-0.2,-0.56,-0.36,0.79,-0.68,-0.74,-0.71,-0.52,-0.19,-0.26,-0.68,-0.74,0.06,-0.34,0.18,1.73,0.25,-0.72,0.04,-0.46,-0.76,-0.95,-0.56,-0.32,-0.69,-0.73,-0.65,-0.13,0.71,-0.54,1.88,-0.47,-0.37,-0.48,2.6,0.54,0.32,-0.64,0.02,1.79,-0.63,-0.43,2.19,-0.19,-0.52,-0.63,-0.43,-0.03,-0.59,-0.41,-0.91,1.91,-0.19,-0.26,-0.41,-0.39,-0.65,0.37,-0.55,-0.61,-0.66,1.54,-0.52,0.17,0.93,-0.46,0.58,-0.47,-0.24,-0.62,-0.43]},"T4":{"obs":0.022,"mean":0.038,"max":0.055,"z":-2.58,"p":1.0,"eti90":[0.028,0.049],"z_eti90":[-1.59,1.63],"z_max":2.57,"z_reps":[-0.08,-0.86,0.57,0.19,-3.17,-0.54,-0.4,0.9,2.38,0.12,-0.45,-0.1,-0.19,2.47,-0.65,0.06,-0.97,0.59,-0.66,1.24,-0.93,-0.62,-0.35,-1.26,1.58,0.96,-1.18,-1.45,-1.02,0.68,0.12,1.65,0.29,2.05,0.58,-0.24,1.15,-1.71,0.9,-2.24,-0.7,-0.35,1.06,-0.11,2.57,0.94,-2.37,-0.53,-0.3,-0.06,-0.21,-1.11,-0.38,-1.19,0.69,-0.56,0.65,1.35,-1.24,-0.57,-2.62,0.29,-0.25,-0.57,-0.13,0.46,1.26,-0.99,-0.96,1.94,0.01,-1.03,-1.2,0.12,0.29,-0.04,-0.01,1.55,-0.46,-0.65,1.05,1.98,0.59,-0.75,-0.93,0.99,0.03,1.09,-0.59,-0.54,-0.31,0.3,-0.37,1.0,0.05,0.43,-0.56,1.02,1.22,0.52,-0.0,-0.84,1.46,0.15,1.25,-0.59,-0.42,-0.9,-0.93,-0.13,-0.36,-0.92,0.29,-0.25,-0.02,0.94,1.13,0.16,-0.1,-0.22,0.44,0.59,-1.34,-0.67,0.6,-0.23,1.96,-1.08,1.4,1.11,0.75,-0.58,1.13,1.89,-0.01,-0.98,0.41,-1.62,-0.25,0.94,-0.96,-1.01,-0.06,-1.26,0.63,0.97,0.59,-0.59,-0.02,0.16,-0.42,-0.48,0.08,1.15,-0.18,-1.01,-0.19,0.4,0.95,-0.79,0.79,0.15,1.85,0.31,-0.96,0.07,-0.08,0.22,-1.65,-0.45,-2.05,0.65,-1.81,1.19,0.75,-2.03,-0.4,1.18,-1.52,0.21,1.13,0.09,-0.98,0.21,0.58,0.71,-0.45]}}},"F2":{"label":"+ Developer offsets (F2)","conv":"115/120 replicates converged","pFloor":0.0086,"note":"Removes lab-by-benchmark offsets (p = 0.80), raises ELPD +167.1 (SE 20.1), keeps frontier intact, yet curve shape & correlation remain rejected (0.0086).","checks":{"T2":{"obs":2.571,"z":20.67,"p":0.0086,"eti90":[1.091,1.305],"max":1.333,"mean":1.19,"z_eti90":[-1.48,1.72],"z_max":2.14,"z_reps":[-1.14,0.33,1.06,0.02,0.9,0.84,0.04,0.01,1.48,-1.31,-1.38,-0.65,-0.32,-0.73,-0.23,-0.14,1.37,0.08,-0.08,0.59,-0.3,-0.18,0.11,0.23,0.32,-0.17,-1.73,1.87,1.23,-0.31,1.19,1.73,-0.41,-1.09,-2.08,1.42,0.35,-0.3,0.69,0.91,0.94,-0.73,1.05,0.73,-0.7,0.87,-0.93,1.92,-1.19,-0.28,0.75,-1.2,-1.33,-0.0,1.74,-0.87,-0.42,-0.94,0.39,-0.89,-0.88,0.28,-0.22,1.43,1.66,0.11,0.67,0.7,-0.78,-0.72,-1.35,-0.03,-1.9,1.99,1.01,0.98,0.74,1.54,-1.33,-0.31,-1.16,1.0,-1.49,0.2,-0.9,-1.13,1.17,0.14,2.14,-0.07,0.86,-1.49,-0.01,-0.84,0.25,0.77,-1.59,0.27,-0.27,-0.02,-1.47,-0.36,-0.24,-0.43,0.17,0.27,-1.26,1.91,-0.47,-1.32,1.07,0.34,0.15,-1.45,-1.42]},"T1":{"obs":3.848,"z":9.53,"p":0.0086,"eti90":[1.525,2.165],"max":2.318,"mean":1.871,"z_eti90":[-1.67,1.42],"z_max":2.16,"z_reps":[0.94,-0.05,-3.28,-0.31,0.36,0.83,0.02,-0.46,0.92,-2.19,-0.72,-0.41,-0.25,-1.69,0.35,0.15,0.33,-1.02,-0.9,1.08,-0.48,-1.0,-0.06,2.16,-0.48,0.65,-0.51,-0.33,1.37,-1.18,0.2,-0.39,0.72,-0.8,-0.43,-1.05,0.05,0.85,-1.15,-0.23,0.04,0.76,1.33,-1.35,0.5,-0.04,-0.84,-1.53,-0.27,-1.01,-1.12,2.15,0.88,-0.2,-1.55,-0.17,1.21,1.1,-2.12,-0.03,0.34,0.29,0.03,0.63,-0.52,-1.04,0.87,0.7,0.13,0.04,-1.29,-0.44,0.18,0.77,0.87,0.86,1.17,0.01,0.75,0.33,1.29,-1.66,-0.18,1.8,0.21,-0.39,1.51,1.29,-0.36,1.65,-1.16,0.81,-1.17,0.58,0.25,1.33,-0.01,0.23,1.14,0.4,0.81,0.7,-0.1,-0.46,-1.47,0.5,0.46,-2.15,-0.09,0.14,0.19,2.07,-0.03,-2.23,0.06]},"T5":{"obs":1.837,"z":0.71,"p":0.8017,"eti90":[1.264,2.125],"max":2.519,"mean":1.646,"z_eti90":[-1.42,1.78],"z_max":3.25,"z_reps":[2.04,-0.79,0.97,1.72,-0.84,-0.52,1.66,-0.84,-0.27,-1.48,-0.37,-0.42,1.6,-1.09,0.45,-0.03,-0.93,-0.91,-1.6,-0.34,-0.8,0.4,0.16,-1.69,-1.13,1.36,0.69,-0.18,-1.65,0.25,0.49,-0.32,-0.03,-1.42,-0.45,-0.54,0.09,-1.12,-1.14,0.25,-0.26,1.87,1.39,-1.43,-0.79,-0.12,0.65,1.75,-0.54,-0.18,1.02,1.1,-0.1,0.01,-0.73,0.09,0.62,-0.77,0.59,-0.79,2.1,-1.16,0.67,0.98,-0.0,-0.39,0.2,0.5,-0.37,0.01,-0.32,0.09,-0.61,1.09,1.23,-0.87,0.14,-1.03,-0.39,-0.12,3.25,-0.77,0.08,0.39,0.15,-0.91,-0.98,-1.55,-0.48,0.58,0.01,0.14,-0.34,-1.24,1.74,0.35,-0.97,2.49,2.93,0.17,0.87,-0.68,-0.16,-0.53,-0.44,1.31,-0.58,-0.72,0.81,-0.6,0.26,0.46,0.55,-1.29,-0.69]},"T3":{"obs":0.151,"z":2.32,"p":0.0776,"eti90":[0.106,0.145],"max":0.157,"mean":0.125,"z_eti90":[-1.72,1.78],"z_max":2.85,"z_reps":[-0.4,0.47,-0.67,1.91,-1.44,-1.11,1.99,0.33,-0.07,1.41,0.56,-0.72,-0.62,1.57,0.48,-0.34,2.06,1.81,0.62,-2.3,1.29,-0.54,-0.89,-0.26,-0.41,1.07,-0.34,0.38,-0.57,0.89,-0.54,-0.93,0.88,-0.44,-0.08,-1.32,0.82,-1.87,0.25,0.03,-0.04,-1.29,0.65,1.72,0.58,-0.4,-0.85,-0.39,-0.42,1.27,0.33,-0.1,0.31,1.29,0.08,-0.1,1.46,0.94,-0.38,-0.87,-1.27,-1.72,0.17,-2.5,-0.46,1.83,0.7,-0.5,-1.81,-0.87,-0.25,-0.57,0.61,-0.32,1.05,0.49,0.01,-1.83,0.94,1.12,-1.13,0.73,2.85,-0.09,-1.23,0.19,0.68,-0.13,-1.83,-1.0,-0.03,1.04,-0.43,0.05,-0.74,-0.88,0.98,0.13,0.56,0.94,0.84,0.81,0.55,-1.11,0.24,-1.23,0.62,-0.88,0.38,-0.22,-0.24,-0.58,-0.01,-0.43,-1.0]},"T6":{"obs":17.155,"z":10.03,"p":0.0603,"eti90":[0.118,5.194],"max":7.493,"mean":1.783,"z_eti90":[-1.09,2.23],"z_max":3.73,"z_reps":[0.09,2.43,0.21,0.86,-1.02,3.17,0.67,-0.13,0.24,1.17,-1.04,-0.23,-0.1,-0.2,-1.14,-0.73,-0.27,-0.2,-0.9,-0.14,0.89,-0.71,-0.84,0.03,-1.15,-1.0,0.1,-0.97,-0.85,2.21,-1.11,-0.34,0.54,-0.42,0.38,-0.97,-0.05,0.08,-0.5,-0.02,-1.0,-1.04,-0.8,0.05,0.7,-0.29,-0.83,-0.58,-0.72,-0.44,-0.0,-0.44,1.35,1.04,-0.56,-0.64,0.73,0.29,0.2,1.0,-0.51,-0.72,1.02,-0.61,-0.64,-0.77,-0.73,-0.01,0.07,-0.47,-0.47,-0.23,-0.26,0.81,0.74,1.19,-0.65,-0.97,3.73,-1.03,-1.15,-0.32,3.17,-0.89,-1.13,-1.1,-0.0,-0.87,-0.97,0.94,-1.08,1.19,-0.24,0.02,-0.77,1.0,1.24,-0.96,-0.83,-0.31,0.28,1.61,1.05,0.22,0.83,-0.4,2.34,-0.84,0.86,-0.23,-0.03,0.27,-0.96,0.26,2.26]},"T7":{"obs":3.649,"z":0.23,"p":0.8793,"eti90":[1.761,5.924],"max":16.657,"mean":3.161,"z_eti90":[-0.65,1.29],"z_max":6.29,"z_reps":[-0.38,-0.43,-0.3,-0.64,0.04,-0.26,5.43,-0.3,-0.27,-0.72,0.36,1.25,-0.27,-0.78,-0.2,-0.41,-0.34,-0.63,-0.05,-0.47,-0.55,-0.32,1.97,-0.29,-0.32,-0.68,-0.04,-0.7,-0.39,-0.42,-0.48,-0.14,-0.51,-0.11,-0.18,-0.42,-0.62,-0.35,0.09,-0.48,-0.47,-0.59,-0.05,0.18,-0.59,-0.6,0.37,-0.1,1.0,-0.42,-0.62,1.38,-0.33,-0.31,-0.4,-0.46,-0.7,-0.44,0.0,0.46,-0.58,-0.02,-0.46,0.32,-0.49,0.19,-0.45,0.66,0.93,-0.25,-0.28,0.37,0.23,-0.28,-0.25,-0.46,-0.2,-0.17,-0.53,0.27,6.29,-0.41,-0.49,-0.65,0.45,0.5,-0.14,0.86,1.98,-0.61,-0.37,-0.32,1.15,0.08,0.15,0.82,-0.59,-0.61,3.08,-0.59,-0.66,0.01,-0.55,0.22,1.06,0.75,-0.37,-0.1,-0.51,-0.31,-0.28,-0.6,-0.08,-0.56,-0.15]},"T4":{"obs":0.025,"z":-1.89,"p":1.0,"eti90":[0.027,0.046],"max":0.054,"mean":0.037,"z_eti90":[-1.56,1.55],"z_max":2.85,"z_reps":[-0.75,1.24,0.45,-2.35,1.07,-1.12,-1.51,1.58,-1.21,0.93,-0.38,1.84,-0.08,0.12,-1.12,0.7,-1.13,-0.16,-0.67,0.58,-0.88,-0.27,1.1,-0.45,1.33,0.25,0.98,-0.25,-0.96,1.61,-0.51,-0.14,-1.73,0.24,-1.13,-1.06,0.74,-0.05,0.01,-0.28,-0.24,0.79,1.42,0.33,-0.58,-0.92,0.26,-1.15,-0.89,-0.75,1.31,0.33,0.1,-1.92,-0.49,1.32,0.25,-0.6,0.68,0.88,1.96,-0.31,1.73,2.85,-0.58,0.3,0.39,-0.81,-0.03,1.28,-0.55,0.75,-0.55,1.3,-1.15,-0.18,-0.95,0.28,0.41,0.55,0.89,1.28,-0.11,0.06,-1.41,0.4,0.08,0.27,-0.42,1.34,0.28,0.79,-0.41,-0.22,-0.43,-0.66,0.76,-2.52,-0.04,-0.79,-0.17,-0.75,0.34,-1.12,0.22,0.71,-0.96,-0.3,2.19,-0.61,-2.29,0.31,-1.85,0.91,0.85]}}},"G3":{"label":"+ Dev & family offsets (G3)","conv":"107/180 replicates converged (73 capped at 6h)","pFloor":0.0093,"note":"Adds family offsets; residual correlation remains rejected at floor (0.0093) and introduces a boundary pile-up signal (T6 obs 27.19, adj p = 0.046).","checks":{"T2":{"obs":2.524,"z":13.61,"p":0.0093,"eti90":[1.162,1.461],"max":1.554,"mean":1.306,"z_eti90":[-1.61,1.73],"z_max":2.77,"z_reps":[-0.8,-0.79,2.77,-0.48,0.1,-1.76,-2.18,1.13,0.48,-0.3,0.47,-0.59,0.76,0.63,-0.1,-0.95,-0.51,-0.6,0.58,0.77,0.23,-0.46,0.44,-1.53,-1.17,0.93,0.59,-0.16,0.45,1.43,-0.72,1.08,1.22,-2.38,-0.4,0.06,-0.05,1.4,0.29,-0.26,1.9,-1.17,-2.03,0.36,1.76,-0.78,-1.08,1.28,0.03,-0.44,-0.52,0.85,-0.88,1.66,0.15,0.29,-0.15,-0.4,-1.5,-1.56,-0.32,-1.26,0.81,-1.4,2.2,-1.07,0.46,0.02,-1.1,-0.17,-0.82,-0.12,0.46,-0.73,-0.12,0.38,2.47,-0.84,-0.91,0.38,-0.54,0.37,-0.21,2.06,-2.17,-0.09,0.04,1.25,0.23,0.73,0.21,-0.01,-0.24,0.39,0.84,0.82,0.75,-0.23,0.25,0.57,0.27,0.1,1.0,-0.36,-0.08,-1.63,-0.04]},"T1":{"obs":3.403,"z":8.06,"p":0.0185,"eti90":[1.396,2.046],"max":2.364,"mean":1.712,"z_eti90":[-1.5,1.59],"z_max":3.11,"z_reps":[0.01,0.83,-0.43,-1.25,-1.19,0.38,1.76,0.06,0.69,-1.32,-1.84,-0.99,0.94,0.95,0.88,1.07,-0.31,-1.41,-0.06,-1.17,0.56,-0.33,-0.89,-0.36,-0.84,-0.01,1.61,0.57,-0.04,-0.2,-1.0,1.92,-1.42,1.52,-0.92,-1.11,-0.82,-0.4,1.43,0.68,-0.61,-1.13,-0.03,0.51,-0.32,-0.64,1.06,0.08,-1.51,-0.8,0.55,-1.51,0.11,-1.51,0.78,0.84,-0.51,-0.51,0.27,0.86,-1.24,0.7,-0.29,0.22,0.29,-1.03,0.87,-0.36,-0.4,-0.04,0.07,0.6,0.5,-0.0,-0.02,0.86,1.75,0.8,-0.79,1.57,-0.82,0.47,1.23,0.14,0.33,-1.11,0.97,-1.27,0.37,-0.17,0.0,3.11,-0.36,0.07,-1.49,2.5,1.1,0.39,0.67,0.53,0.72,-0.09,-1.64,0.49,-2.66,0.27,-1.32]},"T5":{"obs":1.884,"z":0.67,"p":0.7593,"eti90":[1.229,2.342],"max":3.016,"mean":1.657,"z_eti90":[-1.26,2.02],"z_max":4.0,"z_reps":[-0.32,-0.35,-0.45,-0.2,0.45,-1.02,1.16,0.64,-1.08,-0.86,-0.74,-0.09,0.08,0.36,0.47,0.13,2.02,-0.27,0.27,0.63,-0.99,0.89,-0.5,-0.08,-1.28,-1.31,-0.64,-0.67,-0.44,0.96,-1.48,-0.89,-1.56,1.15,-0.25,-0.0,4.0,-0.41,2.69,0.54,-0.92,0.12,2.01,-0.02,0.02,-0.24,-0.25,0.28,-0.64,-1.21,0.63,-0.5,-0.6,-0.58,1.9,-1.22,0.17,0.54,-0.72,0.58,-0.57,-1.42,1.14,-0.52,-0.76,0.92,-0.68,0.63,0.49,0.33,-0.11,-0.07,-0.58,0.8,-0.52,0.31,-0.12,-0.78,-0.8,-0.12,-0.62,2.94,-0.2,-0.01,-1.19,-0.61,-0.79,0.3,0.21,-0.65,-0.66,-0.71,1.23,2.3,0.59,-0.04,-0.52,0.29,2.75,0.79,-0.88,0.34,-0.95,0.78,-0.86,-0.05,-1.3]},"T3":{"obs":0.23,"z":2.69,"p":0.0556,"eti90":[0.168,0.216],"max":0.225,"mean":0.19,"z_eti90":[-1.5,1.74],"z_max":2.38,"z_reps":[-0.16,-0.54,1.03,0.25,0.79,0.33,-0.37,-0.89,-0.17,-1.56,0.48,-0.68,0.97,2.15,2.38,0.21,-0.8,0.07,2.02,0.04,-0.03,1.25,-0.53,-0.98,0.84,-0.36,-1.55,-1.5,0.08,-1.41,-0.56,1.65,0.12,-0.81,-0.2,0.65,0.22,2.22,1.17,-1.54,0.98,1.12,-0.58,0.88,1.17,-0.54,-0.34,0.88,1.31,0.88,-0.98,0.42,0.24,0.88,0.34,0.05,-1.49,1.02,-0.1,0.15,0.53,0.99,-0.08,2.02,-1.03,-0.66,-0.16,-1.19,-0.38,-0.0,-0.76,-0.89,1.77,-0.48,1.46,-0.39,-0.14,-2.39,-0.76,0.88,-0.99,-1.07,-1.13,0.73,1.59,-0.35,0.27,0.07,-0.95,0.66,-0.98,-1.47,-1.9,0.06,-1.41,-0.29,0.57,0.81,-0.35,-1.15,-1.11,0.26,0.08,0.16,-1.36,1.1,-0.8]},"T6":{"obs":27.189,"z":15.06,"p":0.0463,"eti90":[0.079,4.199],"max":11.798,"mean":1.77,"z_eti90":[-1.0,1.44],"z_max":5.94,"z_reps":[0.35,-0.85,-0.84,0.98,-0.48,1.28,-0.92,1.08,-0.63,-0.48,-0.28,-0.17,0.0,-0.88,0.38,0.18,0.27,1.05,2.11,-0.71,-1.0,0.45,0.12,-0.94,-0.76,3.07,-0.44,0.61,2.17,-0.87,0.66,0.85,0.57,0.69,-1.04,0.03,-0.69,-0.18,-0.21,-0.1,0.38,-0.55,-0.47,-0.16,-0.61,-0.6,-0.37,0.41,0.35,-0.76,-0.45,-0.89,0.11,0.31,-0.42,0.3,-0.69,-0.42,0.08,-0.92,0.6,0.96,-0.49,-1.04,-0.85,-0.45,-0.13,-0.75,0.36,-0.67,-0.01,-0.22,-0.21,-0.95,0.03,0.86,-0.64,-0.55,-0.41,-0.28,0.3,1.51,-0.94,-0.74,-0.39,-1.01,0.34,-0.35,-1.02,0.98,-0.26,-0.79,-0.82,-0.16,-1.0,1.17,0.52,0.9,-0.2,0.77,-0.72,-1.01,0.34,0.58,5.94,-0.8,2.61]},"T7":{"obs":3.881,"z":0.83,"p":0.3796,"eti90":[1.693,4.116],"max":13.213,"mean":2.694,"z_eti90":[-0.7,0.99],"z_max":7.35,"z_reps":[-0.7,-0.07,-0.44,-0.61,-0.52,-0.05,-0.53,-0.65,-0.53,1.21,-0.45,-0.56,-0.25,-0.8,-0.78,-0.06,0.3,-0.72,-0.55,-0.13,0.04,0.01,-0.28,-0.7,-0.31,0.15,-0.11,-0.61,0.02,0.82,0.47,-0.5,-0.44,0.14,0.01,-0.44,7.35,-0.36,1.41,2.73,-0.29,-0.17,0.04,-0.21,-0.47,0.79,-0.09,0.21,0.08,-0.69,-0.45,-0.02,-0.42,-0.09,0.58,-0.71,1.02,0.04,0.01,-0.47,-0.31,-0.21,-0.15,-0.76,-0.13,0.88,-0.09,-0.16,0.07,-0.57,0.5,-0.34,-0.47,0.48,-0.59,-0.17,-0.39,0.24,-0.66,-0.0,-0.47,0.35,-0.42,-0.44,-0.36,-0.12,0.13,-0.0,0.2,0.13,-0.6,-0.3,-0.01,0.72,4.45,-0.48,-0.54,-0.62,-0.11,-0.04,0.94,-0.57,0.29,-0.49,0.93,-0.44,-0.46]},"T4":{"obs":0.022,"z":-2.03,"p":1.0,"eti90":[0.023,0.042],"max":0.047,"mean":0.033,"z_eti90":[-1.85,1.57],"z_max":2.4,"z_reps":[0.5,1.52,1.67,-0.87,-0.64,0.01,-0.6,-0.49,0.27,-2.18,-0.25,-0.12,-0.01,-0.5,0.13,0.71,-0.39,1.31,-0.79,0.28,-0.51,1.69,1.26,0.2,-0.6,0.52,1.38,-0.13,-0.2,1.12,-0.11,-0.03,-1.62,-0.02,0.61,-1.56,-1.83,-0.84,0.81,0.73,-0.68,-2.26,0.83,0.7,0.42,0.03,0.74,1.19,-0.38,0.6,-0.55,1.13,0.79,0.68,-1.61,-0.42,-0.75,1.44,0.38,-0.07,1.61,-0.01,-0.28,-0.05,-1.97,2.4,-1.04,-0.09,-1.23,-1.39,-0.61,-2.83,-1.54,0.63,-0.46,0.76,0.01,0.97,1.51,-2.09,-0.44,1.18,0.05,0.08,-0.17,-0.53,1.37,-0.98,0.24,-0.2,0.07,0.03,0.28,0.46,-1.52,-0.84,0.29,0.22,1.0,0.48,0.34,-0.87,0.57,-1.48,1.41,1.5,0.53]}}},"H1":{"label":"+ Boundary mass (H1)","conv":"105/200 replicates converged (95 capped at 6h)","pFloor":0.0094,"note":"Fixes the exact-0/1 boundary spike (T6 adj p = 0.085), yet curve shape and residual correlation still sit outside all 105 replicates (0.0094).","checks":{"T2":{"obs":2.535,"z":14.12,"p":0.0094,"eti90":[1.17,1.443],"max":1.568,"mean":1.32,"z_eti90":[-1.74,1.43],"z_max":2.89,"z_reps":[0.8,-0.7,1.88,-0.96,-1.46,-0.69,-0.03,2.89,1.55,1.45,1.19,0.21,0.16,-0.4,-0.38,-0.24,-0.41,-1.2,-0.25,-1.08,0.28,0.48,1.14,-0.77,-0.58,0.5,-0.5,0.8,0.68,0.17,0.6,0.35,0.19,0.36,1.15,-1.05,0.24,-0.3,0.29,-2.4,-0.14,0.79,1.14,1.13,-1.9,0.4,-1.77,0.57,-0.27,0.74,-0.09,0.54,1.65,-1.02,0.62,-0.06,1.22,0.22,-0.62,0.17,-0.31,-0.3,0.17,0.48,-1.23,-0.2,-0.43,0.09,0.89,-1.91,-0.68,0.83,-1.4,-1.09,0.27,-2.71,1.2,0.66,-0.34,0.07,-1.61,-1.62,-0.1,-1.96,0.89,0.11,1.35,2.14,-0.33,-1.61,-1.38,0.48,0.52,0.85,-0.14,-0.63,0.58,0.34,0.74,0.53,-0.44,0.06,-0.04,-1.3,1.24]},"T1":{"obs":3.167,"z":7.94,"p":0.0094,"eti90":[1.337,1.951],"max":2.232,"mean":1.616,"z_eti90":[-1.43,1.72],"z_max":3.15,"z_reps":[0.24,-0.05,0.47,-0.67,-1.06,-0.17,-0.1,0.25,0.94,0.5,-0.59,-0.04,-0.17,0.62,0.49,0.51,0.19,-0.33,-0.4,0.21,-0.05,0.55,-0.17,0.86,-0.97,0.06,0.29,-1.39,-0.93,-1.44,0.92,-0.47,-0.5,-0.05,-0.56,1.7,2.32,-0.7,-0.15,-0.83,-1.09,1.33,-0.89,2.03,-1.07,-0.85,0.66,0.52,-0.48,-1.13,0.47,-0.09,-0.59,-0.37,-0.04,-1.01,-0.38,0.17,0.25,1.12,0.39,0.29,-0.38,-0.63,-1.79,-0.92,-1.04,2.87,0.2,3.15,1.72,-0.21,-0.46,1.68,0.99,-1.37,-2.14,-0.27,1.19,0.94,-0.39,0.6,1.74,0.83,0.07,0.91,0.88,-0.84,-1.33,-1.64,-0.1,-2.14,0.37,-1.34,0.9,0.07,1.16,0.08,-1.7,-0.09,0.05,-0.19,-1.16,-0.24,1.42]},"T5":{"obs":1.784,"z":0.13,"p":0.9528,"eti90":[1.239,2.661],"max":3.166,"mean":1.728,"z_eti90":[-1.18,2.26],"z_max":3.48,"z_reps":[-0.4,-1.49,-0.9,0.31,-0.04,-0.45,-0.51,-0.29,0.04,-0.9,0.42,-0.81,-0.93,1.48,-0.75,-0.04,3.14,0.66,-0.39,-0.42,-0.06,-0.88,-0.67,-0.74,-0.57,-0.02,-0.54,0.04,-0.01,0.3,-0.69,-0.97,0.98,0.37,-0.77,0.4,-0.21,-0.31,-0.01,-0.58,-0.02,-0.57,0.48,-0.35,0.69,0.78,-0.1,0.88,-0.6,-1.23,-0.71,-0.8,-0.58,0.68,3.06,0.1,2.98,0.34,-0.72,0.14,-1.44,0.97,-0.32,-0.17,-0.7,-0.52,0.4,-0.44,-0.43,-0.0,0.39,-0.82,2.31,3.34,-0.08,-0.58,-0.02,0.2,-0.66,-0.45,0.54,0.06,1.19,0.73,3.48,-0.69,-0.61,-1.12,-1.2,-0.34,0.59,-0.03,-1.23,0.56,2.05,0.55,0.91,-0.35,-1.38,-1.07,0.65,-0.51,0.04,-0.3,-0.74]},"T3":{"obs":0.224,"z":0.77,"p":0.7358,"eti90":[0.181,0.239],"max":0.247,"mean":0.21,"z_eti90":[-1.68,1.63],"z_max":2.1,"z_reps":[0.16,0.7,-0.25,-0.28,0.65,-1.37,-0.19,0.49,0.03,1.17,0.09,-0.45,0.01,0.08,-0.04,0.26,-1.6,-1.62,-0.36,-1.13,1.8,0.73,1.48,0.35,0.35,-0.59,1.65,0.99,-1.21,1.14,-0.81,0.38,1.19,0.47,-0.57,0.74,-1.29,0.57,0.87,-0.03,-1.27,0.17,1.74,1.13,-2.42,-0.46,-0.89,-0.8,0.52,-0.91,-1.59,0.83,-0.94,-1.76,0.36,0.54,-1.32,-0.7,1.52,-2.26,0.6,-0.46,0.49,1.45,-0.04,1.75,-1.04,-0.91,-0.24,-1.71,-1.69,1.16,0.12,-1.45,0.53,0.36,-0.19,-0.99,0.26,0.74,-1.17,-0.66,-0.3,0.4,-0.42,0.41,0.99,1.11,0.24,-0.45,-0.44,0.51,1.35,1.29,-0.34,-1.88,0.13,-0.86,0.98,2.1,0.17,0.62,-0.02,-0.36,1.83]},"T6":{"obs":5.581,"z":3.28,"p":0.0849,"eti90":[0.962,4.15],"max":5.837,"mean":2.391,"z_eti90":[-1.47,1.81],"z_max":3.54,"z_reps":[-0.91,0.86,-0.65,0.44,-1.22,1.38,-0.64,1.08,-0.6,-0.54,0.4,-1.09,-0.21,-1.4,-0.18,-0.31,0.63,-1.14,-0.19,-0.05,-0.92,-1.09,-1.79,-0.36,0.75,0.15,1.1,-0.95,1.17,0.42,-1.59,0.0,0.06,0.59,0.71,-0.57,2.2,-1.63,-0.36,-0.48,1.42,0.37,-1.48,-0.65,2.45,1.43,0.59,-0.7,1.28,-0.61,0.47,0.18,0.41,1.19,-0.64,0.68,0.32,0.79,-1.42,-0.73,-1.6,-0.16,-1.73,-0.66,0.49,-1.02,-0.46,3.54,-0.79,0.33,0.63,0.26,-0.54,-0.5,-1.11,-0.28,0.13,0.21,1.58,-0.08,0.51,-0.41,0.12,0.13,0.11,-0.38,-1.32,-0.37,-0.71,1.87,0.62,-1.14,1.99,0.29,1.01,1.83,-0.96,-0.04,-0.32,1.74,0.37,-0.03,0.23,-0.72,-1.07]},"T7":{"obs":4.309,"z":1.02,"p":0.3585,"eti90":[1.605,5.039],"max":11.1,"mean":2.77,"z_eti90":[-0.78,1.51],"z_max":5.55,"z_reps":[-0.2,-0.8,0.35,-0.44,1.26,-0.6,-0.55,-0.6,-0.56,-0.85,-0.78,-0.33,-0.55,-0.71,0.14,1.13,1.14,1.76,-0.06,0.66,-0.49,-0.7,-0.27,-0.62,-0.8,-0.28,-0.51,-0.08,1.45,-0.49,1.92,-0.23,-0.61,-0.59,-0.38,-0.42,0.55,-0.67,-0.75,0.48,0.31,0.42,-0.83,-0.59,0.96,-0.61,-0.44,-0.66,-0.56,1.52,0.15,-0.43,-0.39,-0.68,0.93,-0.53,5.55,0.16,-0.07,-0.48,-0.56,0.46,-0.52,-0.53,-0.57,-0.6,0.8,0.05,-0.2,4.64,0.43,-0.58,0.39,1.93,1.01,-0.61,1.43,-0.32,0.64,-0.74,-0.24,-0.21,-0.54,-0.78,1.47,-0.12,-0.57,-0.65,-0.62,-0.57,-0.56,-0.13,-0.63,-0.41,-0.44,0.83,1.0,-0.67,-0.6,-0.57,0.12,-0.23,-0.39,-0.07,-0.61]},"T4":{"obs":0.009,"z":-0.76,"p":1.0,"eti90":[0.004,0.025],"max":0.033,"mean":0.014,"z_eti90":[-1.54,1.72],"z_max":3.0,"z_reps":[-0.66,-2.1,-1.39,1.61,1.33,0.55,-0.84,0.72,2.21,1.06,-0.57,-0.0,-1.2,0.99,-1.14,-1.66,-0.39,0.59,-0.03,-1.56,1.69,-0.02,0.29,-0.61,-0.18,0.56,0.12,-1.23,0.68,-1.21,0.15,1.04,-0.28,0.11,-0.65,-0.39,-0.17,2.29,-2.08,0.34,-1.35,0.94,1.55,-0.19,-0.3,-1.32,0.73,-0.82,0.9,-0.32,-0.32,1.66,-0.12,-1.26,0.62,-0.37,0.19,1.64,3.0,0.83,0.41,-0.39,-0.11,-0.78,-0.22,0.09,0.45,-0.64,0.02,0.23,-0.69,-0.26,-0.21,0.04,2.17,1.41,0.34,-0.23,-0.56,-0.94,0.31,1.38,0.79,-0.11,-0.53,-1.78,1.12,-0.5,0.33,-2.02,-0.22,-1.41,-0.62,0.39,-0.14,-1.07,0.14,-1.03,-0.51,1.45,-0.61,0.22,0.46,0.59,-0.38]}}}}},"fig3":{"nPairs":445,"shareGt384":26.1,"medQ":1.25,"topPairs":[{"a":"FrontierMath-Tiers-1-3-v2-Private","b":"FrontierMath-Tier-4-v2-Private","n":72,"r":0.793,"rNull":-0.105,"q":80.57,"cl":"Math & reasoning"},{"a":"OTIS Mock AIME 2024-2025","b":"LMCA","n":113,"r":-0.565,"rNull":-0.07,"q":45.12,"cl":"Math & reasoning"},{"a":"ARC-AGI-2","b":"ARC-AGI","n":87,"r":0.62,"rNull":-0.103,"q":44.18,"cl":"Abstract reasoning"},{"a":"HellaSwag","b":"TriviaQA","n":25,"r":0.857,"rNull":-0.013,"q":36.17,"cl":"Classic cluster"},{"a":"HellaSwag","b":"PIQA","n":31,"r":0.791,"rNull":-0.054,"q":32.28,"cl":"Classic cluster"},{"a":"MATH level 5","b":"OTIS Mock AIME 2024-2025","n":64,"r":0.608,"rNull":-0.135,"q":30.4,"cl":"Math & reasoning"},{"a":"GSM8K","b":"Winogrande","n":37,"r":-0.729,"rNull":-0.117,"q":29.17,"cl":"Classic cluster"},{"a":"DTBench","b":"LMCA","n":126,"r":0.425,"rNull":-0.055,"q":25.39,"cl":"Math & reasoning"},{"a":"HellaSwag","b":"Winogrande","n":45,"r":0.651,"rNull":-0.058,"q":25.32,"cl":"Classic cluster"},{"a":"GSM8K","b":"HellaSwag","n":33,"r":-0.716,"rNull":-0.112,"q":24.29,"cl":"Classic cluster"},{"a":"SimpleBench","b":"SimpleQA Verified","n":54,"r":0.57,"rNull":-0.023,"q":21.41,"cl":"Other"},{"a":"DTBench","b":"ProofBench","n":64,"r":-0.509,"rNull":-0.07,"q":19.26,"cl":"Other"},{"a":"OTIS Mock AIME 2024-2025","b":"Aider polyglot","n":36,"r":-0.603,"rNull":-0.129,"q":16.09,"cl":"Math & reasoning"},{"a":"LAMBADA","b":"PIQA","n":19,"r":0.756,"rNull":-0.058,"q":15.59,"cl":"Classic cluster"},{"a":"DTBench","b":"SimpleQA Verified","n":75,"r":0.433,"rNull":-0.023,"q":15.49,"cl":"Other"},{"a":"SimpleBench","b":"Furniture Assembly","n":27,"r":-0.659,"rNull":-0.01,"q":15.02,"cl":"Other"},{"a":"OTIS Mock AIME 2024-2025","b":"FrontierMath-Tiers-1-3-v2-Private","n":87,"r":0.383,"rNull":-0.069,"q":13.65,"cl":"Math & reasoning"},{"a":"SimpleBench","b":"FrontierMath-Tiers-1-3-v2-Private","n":55,"r":-0.459,"rNull":-0.054,"q":12.78,"cl":"Math & reasoning"},{"a":"Mystery Game Puzzles","b":"PostTrainBench","n":18,"r":-0.727,"rNull":-0.029,"q":12.78,"cl":"Other"},{"a":"ARC AI2","b":"OpenBookQA","n":31,"r":0.583,"rNull":-0.13,"q":12.47,"cl":"Other"}],"hist":{"edges":[-1.0,-0.95,-0.9,-0.85,-0.8,-0.75,-0.7,-0.65,-0.6,-0.55,-0.5,-0.45,-0.4,-0.35,-0.3,-0.25,-0.2,-0.15,-0.1,-0.05,0.0,0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.5,0.55,0.6,0.65,0.7,0.75,0.8,0.85,0.9,0.95,1.0],"obs":[0,0,0,0,0,3,6,5,6,8,11,18,15,23,31,18,30,30,31,28,32,25,15,19,14,17,20,8,4,5,3,9,4,3,0,3,0,1,0,0],"null":[0,0,1,0,10,24,66,148,313,532,941,1393,2149,3011,4242,5700,6904,7973,8300,8180,7421,6188,4983,3682,2606,1875,1327,830,539,334,232,98,56,30,10,2,0,0,0,0]},"tThresh":3.59,"cells":[{"org":"Anthropic","b":"GPQA diamond","n":25,"t":-4.46,"tn":0.79},{"org":"OpenAI","b":"FrontierMath-Tiers-1-3-v2-Private","n":30,"t":3.92,"tn":-0.66},{"org":"Alibaba","b":"OTIS Mock AIME 2024-2025","n":25,"t":3.79,"tn":-0.47},{"org":"OpenAI","b":"FrontierMath-Tier-4-v2-Private","n":22,"t":3.59,"tn":1.18},{"org":"OpenAI","b":"Chess Puzzles","n":29,"t":3.45,"tn":-0.14},{"org":"OpenAI","b":"MirrorCode","n":12,"t":-3.41,"tn":-0.2},{"org":"Google DeepMind","b":"SimpleBench","n":11,"t":3.28,"tn":0.75},{"org":"Microsoft","b":"HellaSwag","n":5,"t":-3.23,"tn":-0.31},{"org":"Google DeepMind","b":"SimpleQA Verified","n":9,"t":3.1,"tn":1.2},{"org":"OpenAI","b":"SimpleBench","n":27,"t":-3.09,"tn":-1.07},{"org":"Anthropic","b":"LMCA","n":20,"t":3.07,"tn":0.09},{"org":"Anthropic","b":"ProofBench","n":14,"t":2.78,"tn":1.59},{"org":"OpenAI","b":"APEX-Agents","n":11,"t":-2.77,"tn":-0.56},{"org":"Google DeepMind","b":"GeoBench","n":13,"t":2.76,"tn":0.66},{"org":"Anthropic","b":"Chess Puzzles","n":16,"t":-2.74,"tn":-1.43},{"org":"Anthropic","b":"VPCT","n":8,"t":-2.65,"tn":-0.65},{"org":"OpenAI","b":"Furniture Assembly","n":11,"t":2.6,"tn":2.0},{"org":"Anthropic","b":"WeirdML","n":20,"t":2.56,"tn":-1.54},{"org":"Anthropic","b":"MATH level 5","n":12,"t":-2.56,"tn":0.1},{"org":"xAI","b":"DTBench","n":7,"t":2.52,"tn":-0.84},{"org":"Anthropic","b":"OTIS Mock AIME 2024-2025","n":26,"t":-2.52,"tn":-0.09},{"org":"Anthropic","b":"MirrorCode","n":10,"t":2.45,"tn":-0.21},{"org":"Google DeepMind","b":"Chess Puzzles","n":9,"t":2.4,"tn":0.92},{"org":"Anthropic","b":"GSO-Bench","n":12,"t":2.37,"tn":0.21},{"org":"Google DeepMind","b":"FrontierMath-Tier-4-v2-Private","n":10,"t":-2.27,"tn":-0.85},{"org":"xAI","b":"FrontierMath-Tiers-1-3-v2-Private","n":5,"t":-2.26,"tn":-1.12},{"org":"xAI","b":"WeirdML","n":9,"t":-2.17,"tn":-1.51},{"org":"OpenAI","b":"GPQA diamond","n":41,"t":-2.12,"tn":-1.55},{"org":"Anthropic","b":"DeepResearch Bench","n":10,"t":2.07,"tn":-0.08},{"org":"Meta AI","b":"GSM8K","n":9,"t":-1.98,"tn":-0.19},{"org":"OpenAI","b":"DeepResearch Bench","n":7,"t":-1.96,"tn":0.06},{"org":"OpenAI","b":"WeirdML","n":33,"t":1.96,"tn":0.97},{"org":"xAI","b":"GPQA diamond","n":9,"t":1.91,"tn":0.39},{"org":"Microsoft","b":"ARC AI2","n":5,"t":1.91,"tn":-0.69},{"org":"DeepSeek","b":"Aider polyglot","n":6,"t":1.91,"tn":-0.53},{"org":"Anthropic","b":"Aider polyglot","n":5,"t":1.9,"tn":0.56},{"org":"Alibaba","b":"GSM8K","n":5,"t":1.88,"tn":0.09},{"org":"Alibaba","b":"DTBench","n":25,"t":-1.87,"tn":0.05},{"org":"Anthropic","b":"GeoBench","n":12,"t":-1.87,"tn":-1.11},{"org":"Meta AI","b":"TriviaQA","n":10,"t":1.81,"tn":0.73},{"org":"OpenAI","b":"ARC-AGI-2","n":31,"t":-1.76,"tn":0.91},{"org":"DeepSeek","b":"Mystery Game Puzzles","n":5,"t":1.7,"tn":-0.81},{"org":"xAI","b":"ProofBench","n":5,"t":-1.69,"tn":-0.44},{"org":"Meta AI","b":"HellaSwag","n":8,"t":1.67,"tn":-0.34},{"org":"Google DeepMind","b":"FrontierMath-Tiers-1-3-v2-Private","n":10,"t":-1.63,"tn":-0.57},{"org":"Google DeepMind","b":"MATH level 5","n":10,"t":1.63,"tn":0.38},{"org":"Google DeepMind","b":"MirrorCode","n":5,"t":-1.61,"tn":1.23},{"org":"Anthropic","b":"SimpleBench","n":19,"t":1.6,"tn":1.2},{"org":"OpenAI","b":"SpireClimb","n":5,"t":1.59,"tn":-0.46},{"org":"Meta AI","b":"WeirdML","n":6,"t":-1.51,"tn":0.36},{"org":"DeepSeek","b":"FrontierMath-Tier-4-v2-Private","n":5,"t":-1.51,"tn":0.22},{"org":"OpenAI","b":"PostTrainBench","n":5,"t":-1.49,"tn":1.08},{"org":"Moonshot","b":"SimpleBench","n":5,"t":-1.49,"tn":0.37},{"org":"DeepSeek","b":"LMCA","n":9,"t":-1.48,"tn":-0.64},{"org":"OpenAI","b":"MATH level 5","n":22,"t":1.47,"tn":-0.13},{"org":"Anthropic","b":"FrontierMath-2025-02-28-Private","n":8,"t":-1.46,"tn":0.53},{"org":"Meta AI","b":"LMCA","n":9,"t":1.45,"tn":1.3},{"org":"OpenAI","b":"GSO-Bench","n":11,"t":-1.45,"tn":0.01},{"org":"Meta AI","b":"Winogrande","n":11,"t":1.44,"tn":0.13},{"org":"Meta AI","b":"OTIS Mock AIME 2024-2025","n":14,"t":-1.44,"tn":-0.78},{"org":"Alibaba","b":"Chess Puzzles","n":7,"t":-1.43,"tn":-1.25},{"org":"Google DeepMind","b":"GPQA diamond","n":23,"t":1.42,"tn":0.62},{"org":"Google DeepMind","b":"Furniture Assembly","n":6,"t":-1.4,"tn":-0.6},{"org":"Anthropic","b":"FrontierMath-Tiers-1-3-v2-Private","n":14,"t":-1.39,"tn":1.34},{"org":"Anthropic","b":"DTBench","n":26,"t":1.39,"tn":0.23},{"org":"Meta AI","b":"DTBench","n":14,"t":1.38,"tn":-0.1},{"org":"Anthropic","b":"FrontierMath-Tier-4-v2-Private","n":14,"t":-1.37,"tn":-0.86},{"org":"OpenAI","b":"OTIS Mock AIME 2024-2025","n":38,"t":1.36,"tn":0.01},{"org":"Microsoft","b":"OpenBookQA","n":5,"t":1.33,"tn":0.21},{"org":"Google DeepMind","b":"Mystery Game Puzzles","n":9,"t":1.25,"tn":1.24},{"org":"Alibaba","b":"Fiction.LiveBench","n":10,"t":1.23,"tn":0.51},{"org":"Alibaba","b":"LMCA","n":25,"t":-1.21,"tn":-0.36},{"org":"Mistral AI","b":"MMLU","n":5,"t":-1.19,"tn":0.92},{"org":"Google DeepMind","b":"ProofBench","n":9,"t":-1.19,"tn":-0.54},{"org":"DeepSeek","b":"DTBench","n":9,"t":1.19,"tn":0.95},{"org":"Moonshot","b":"WeirdML","n":6,"t":-1.16,"tn":0.84},{"org":"Anthropic","b":"METR Time Horizons","n":10,"t":1.15,"tn":0.48},{"org":"Z.ai (Zhipu AI)","b":"GPQA diamond","n":6,"t":1.15,"tn":-0.39},{"org":"Z.ai (Zhipu AI)","b":"Chess Puzzles","n":5,"t":-1.14,"tn":-0.24},{"org":"Google DeepMind","b":"LMCA","n":15,"t":1.14,"tn":0.17},{"org":"Moonshot","b":"OTIS Mock AIME 2024-2025","n":6,"t":1.13,"tn":0.4},{"org":"xAI","b":"SimpleBench","n":5,"t":1.12,"tn":-0.69},{"org":"DeepSeek","b":"WeirdML","n":9,"t":-1.12,"tn":0.14},{"org":"Anthropic","b":"Cybench","n":9,"t":1.12,"tn":-0.63},{"org":"Anthropic","b":"SimpleQA Verified","n":16,"t":-1.12,"tn":0.12},{"org":"Anthropic","b":"Remote Labor Index","n":8,"t":1.1,"tn":0.59},{"org":"Alibaba","b":"FrontierMath-Tier-4-2025-07-01-Private","n":6,"t":-1.08,"tn":0.44},{"org":"Alibaba","b":"GPQA diamond","n":27,"t":1.06,"tn":1.84},{"org":"OpenAI","b":"EBR-bench","n":9,"t":1.06,"tn":-0.85},{"org":"xAI","b":"FrontierMath-Tier-4-v2-Private","n":5,"t":-1.04,"tn":-0.24},{"org":"Alibaba","b":"SimpleQA Verified","n":10,"t":1.02,"tn":-0.71},{"org":"Meta AI","b":"LAMBADA","n":7,"t":1.01,"tn":0.46},{"org":"Mistral AI","b":"DTBench","n":8,"t":1.01,"tn":0.19},{"org":"Google DeepMind","b":"ARC-AGI-2","n":13,"t":0.96,"tn":-0.33},{"org":"Anthropic","b":"FrontierSWE","n":7,"t":0.96,"tn":-0.43},{"org":"Meta AI","b":"OpenBookQA","n":9,"t":-0.94,"tn":-0.48},{"org":"Anthropic","b":"Terminal Bench","n":7,"t":0.94,"tn":0.1},{"org":"OpenAI","b":"ProofBench","n":15,"t":0.93,"tn":-0.1},{"org":"Alibaba","b":"WeirdML","n":7,"t":-0.92,"tn":-1.54},{"org":"xAI","b":"OTIS Mock AIME 2024-2025","n":9,"t":0.91,"tn":1.66},{"org":"Anthropic","b":"ARC-AGI-2","n":17,"t":-0.91,"tn":0.33},{"org":"OpenAI","b":"GeoBench","n":8,"t":0.91,"tn":1.49},{"org":"DeepSeek","b":"ProofBench","n":5,"t":0.91,"tn":-1.86},{"org":"Google DeepMind","b":"VPCT","n":7,"t":0.9,"tn":-0.83},{"org":"Google DeepMind","b":"ARC-AGI","n":14,"t":0.9,"tn":0.26},{"org":"Anthropic","b":"OSWorld","n":5,"t":0.9,"tn":-0.5},{"org":"OpenAI","b":"Cybench","n":5,"t":-0.9,"tn":0.44},{"org":"OpenAI","b":"VPCT","n":11,"t":0.89,"tn":1.46},{"org":"DeepSeek","b":"FrontierMath-Tiers-1-3-v2-Private","n":5,"t":-0.89,"tn":-0.24},{"org":"Google DeepMind","b":"Fiction.LiveBench","n":8,"t":-0.87,"tn":-0.76},{"org":"Google DeepMind","b":"Remote Labor Index","n":5,"t":-0.84,"tn":-0.53},{"org":"OpenAI","b":"Surface Evolver Bench","n":5,"t":0.81,"tn":-0.11},{"org":"OpenAI","b":"Mystery Game Puzzles","n":25,"t":0.81,"tn":-0.81},{"org":"xAI","b":"LMCA","n":5,"t":-0.8,"tn":1.22},{"org":"Microsoft","b":"Winogrande","n":5,"t":-0.79,"tn":0.12},{"org":"Z.ai (Zhipu AI)","b":"OTIS Mock AIME 2024-2025","n":6,"t":-0.79,"tn":-1.79},{"org":"OpenAI","b":"ARC-AGI","n":32,"t":-0.76,"tn":-0.41},{"org":"Alibaba","b":"Mystery Game Puzzles","n":13,"t":0.75,"tn":-0.57},{"org":"OpenAI","b":"Fiction.LiveBench","n":13,"t":-0.73,"tn":0.14},{"org":"Google DeepMind","b":"APEX-Agents","n":8,"t":0.72,"tn":0.89},{"org":"xAI","b":"Chess Puzzles","n":5,"t":-0.71,"tn":0.76},{"org":"Meta AI","b":"APEX-Agents","n":5,"t":-0.7,"tn":-0.06},{"org":"Moonshot","b":"GPQA diamond","n":6,"t":0.68,"tn":0.26},{"org":"Meta AI","b":"SimpleBench","n":5,"t":0.67,"tn":-0.65},{"org":"DeepSeek","b":"SimpleBench","n":8,"t":-0.64,"tn":0.53},{"org":"OpenAI","b":"Terminal Bench","n":9,"t":-0.62,"tn":0.56},{"org":"OpenAI","b":"CadEval","n":7,"t":-0.61,"tn":-1.0},{"org":"OpenAI","b":"DTBench","n":32,"t":-0.6,"tn":0.66},{"org":"OpenAI","b":"LMCA","n":32,"t":-0.59,"tn":-1.55},{"org":"DeepSeek","b":"SimpleQA Verified","n":5,"t":-0.56,"tn":-0.36},{"org":"OpenAI","b":"Balrog","n":7,"t":-0.55,"tn":0.59},{"org":"OpenAI","b":"WeirdML v3","n":8,"t":-0.55,"tn":0.07},{"org":"DeepSeek","b":"GPQA diamond","n":10,"t":0.54,"tn":0.04},{"org":"Alibaba","b":"FrontierMath-Tiers-1-3-v2-Private","n":11,"t":-0.53,"tn":0.74},{"org":"DeepSeek","b":"OTIS Mock AIME 2024-2025","n":10,"t":0.5,"tn":-0.18},{"org":"Anthropic","b":"MMLU","n":8,"t":-0.5,"tn":0.55},{"org":"Anthropic","b":"Furniture Assembly","n":11,"t":-0.48,"tn":-0.18},{"org":"Alibaba","b":"Aider polyglot","n":5,"t":-0.47,"tn":-0.81},{"org":"Microsoft","b":"MMLU","n":5,"t":0.45,"tn":0.47},{"org":"Alibaba","b":"MMLU","n":7,"t":0.45,"tn":0.3},{"org":"Meta AI","b":"PIQA","n":10,"t":0.42,"tn":0.15},{"org":"OpenAI","b":"MMLU","n":11,"t":0.41,"tn":0.14},{"org":"Z.ai (Zhipu AI)","b":"SimpleBench","n":5,"t":0.4,"tn":-0.33},{"org":"Anthropic","b":"ARC-AGI","n":17,"t":-0.37,"tn":0.53},{"org":"Anthropic","b":"APEX-Agents","n":12,"t":-0.37,"tn":0.59},{"org":"Alibaba","b":"MATH level 5","n":5,"t":-0.37,"tn":-0.24},{"org":"Meta AI","b":"BBH","n":9,"t":-0.35,"tn":0.9},{"org":"OpenAI","b":"Aider polyglot","n":15,"t":-0.34,"tn":-0.05},{"org":"Google DeepMind","b":"Balrog","n":7,"t":0.34,"tn":-0.31},{"org":"Mistral AI","b":"MATH level 5","n":6,"t":-0.3,"tn":0.64},{"org":"Google DeepMind","b":"Terminal Bench","n":6,"t":0.29,"tn":-0.42},{"org":"Meta AI","b":"ProofBench","n":5,"t":-0.29,"tn":-1.36},{"org":"Google DeepMind","b":"Aider polyglot","n":7,"t":-0.29,"tn":0.27},{"org":"xAI","b":"SimpleQA Verified","n":5,"t":-0.28,"tn":-0.15},{"org":"Mistral AI","b":"GPQA diamond","n":8,"t":-0.28,"tn":0.45},{"org":"xAI","b":"ARC-AGI","n":8,"t":-0.27,"tn":-1.09},{"org":"xAI","b":"ARC-AGI-2","n":8,"t":0.26,"tn":-1.59},{"org":"Moonshot","b":"SimpleQA Verified","n":5,"t":-0.26,"tn":0.47},{"org":"Alibaba","b":"SimpleBench","n":5,"t":0.26,"tn":0.62},{"org":"Google DeepMind","b":"DTBench","n":19,"t":0.26,"tn":-1.14},{"org":"Google DeepMind","b":"MMLU","n":8,"t":-0.26,"tn":0.32},{"org":"OpenAI","b":"SimpleQA Verified","n":27,"t":-0.25,"tn":0.03},{"org":"Anthropic","b":"FrontierCode","n":11,"t":-0.23,"tn":-0.23},{"org":"Mistral AI","b":"OTIS Mock AIME 2024-2025","n":5,"t":0.23,"tn":-0.4},{"org":"DeepSeek","b":"ARC-AGI","n":7,"t":0.22,"tn":1.4},{"org":"OpenAI","b":"GDPval","n":5,"t":-0.22,"tn":1.04},{"org":"DeepSeek","b":"Chess Puzzles","n":5,"t":0.22,"tn":-0.17},{"org":"Anthropic","b":"WeirdML v3","n":7,"t":0.22,"tn":0.71},{"org":"Anthropic","b":"PostTrainBench","n":6,"t":0.2,"tn":-1.62},{"org":"Meta AI","b":"ARC AI2","n":10,"t":0.19,"tn":0.23},{"org":"Meta AI","b":"MMLU","n":15,"t":-0.18,"tn":-1.13},{"org":"Meta AI","b":"MATH level 5","n":10,"t":-0.18,"tn":0.06},{"org":"DeepSeek","b":"Fiction.LiveBench","n":5,"t":-0.18,"tn":0.6},{"org":"Anthropic","b":"Balrog","n":5,"t":-0.16,"tn":-1.08},{"org":"DeepSeek","b":"ARC-AGI-2","n":7,"t":0.14,"tn":-0.07},{"org":"Z.ai (Zhipu AI)","b":"ProofBench","n":5,"t":0.13,"tn":0.97},{"org":"Anthropic","b":"Mystery Game Puzzles","n":15,"t":0.12,"tn":0.86},{"org":"Meta AI","b":"GPQA diamond","n":12,"t":-0.12,"tn":0.16},{"org":"Google DeepMind","b":"OTIS Mock AIME 2024-2025","n":22,"t":0.11,"tn":0.78},{"org":"OpenAI","b":"FrontierCode","n":9,"t":-0.07,"tn":0.15},{"org":"Google DeepMind","b":"WeirdML","n":16,"t":0.07,"tn":0.97},{"org":"Anthropic","b":"FrontierMath-Tier-4-2025-07-01-Private","n":6,"t":0.03,"tn":-0.45},{"org":"Anthropic","b":"EBR-bench","n":12,"t":-0.02,"tn":1.11},{"org":"Alibaba","b":"ARC AI2","n":6,"t":0.01,"tn":0.02},{"org":"OpenAI","b":"METR Time Horizons","n":12,"t":0.01,"tn":-0.61}],"curves":[{"b":"OTIS Mock AIME 2024-2025","Qb":26.3,"pts":[[-1.05,0.064,"Claude 3.5 Sonnet"],[-0.983,0.23,"Gemini 1.5 Pro (Sept 2024)"],[-0.644,0.31,"Gemini 2.0 Flash (Feb 2025)"],[-0.664,0.577,"Gemini 2.0 Flash Thinking (Jan 2025)"],[0.009,0.73,"Gemini 2.5 Flash (Apr 2025)"],[0.096,0.708,"Gemini 2.5 Flash (May 2025)"],[0.412,0.847,"Gemini 2.5 Pro (Jun 2025)"],[-0.705,0.084,"Claude 3.5 Sonnet (October 2024)"],[1.141,0.956,"Gemini 3 Flash"],[1.204,0.914,"Gemini 3 Pro"],[0.435,0.8,"Gemini 3.1 Flash-Lite"],[1.52,0.956,"Gemini 3.1 Pro"],[1.426,0.956,"Gemini 3.5 Flash"],[0.493,0.711,"Gemini 3.5 Flash-Lite"],[1.421,0.942,"Gemini 3.6 Flash"],[1.732,0.972,"Gemini 3.7 Flash"],[0.042,0.577,"Claude 3.7 Sonnet"],[1.777,0.989,"Gemini 3.8 Flash"],[2.52,0.999,"Gemini 4 Argon"],[2.839,0.999,"Gemini 4 Carbon"],[-2.14,0.013,"Gemma 2 27B"],[-2.716,0.005,"Gemma 2 9B"],[-1.275,0.224,"Gemma 3 27B"],[0.108,0.822,"Gemma 4 26B A4B"],[0.37,0.733,"Gemma 4 31B IT"],[2.293,0.999,"Claude Fable 5"],[-0.306,0.555,"Grok 3"],[0.62,0.84,"Grok 4"],[1.138,0.922,"Grok 4.20"],[0.914,0.933,"Grok 4.3 Beta"],[1.389,0.978,"Grok 4.5"],[1.675,0.992,"Grok 4.6"],[1.522,0.981,"Grok 4.7"],[-1.065,0.114,"Grok-2 (Dec 2024)"],[-0.072,0.778,"Grok-3 mini"],[2.566,0.999,"Claude Fable 5.1"],[0.761,0.889,"Inkling"],[0.99,0.9,"Inkling-Small"],[0.473,0.83,"Kimi K2 Thinking"],[0.801,0.922,"Kimi K2.5"],[1.071,0.961,"Kimi K2.6"],[1.033,0.956,"Kimi K2.7 Code"],[1.751,0.972,"Kimi K3"],[2.018,0.999,"Kimi K3.1 Pro"],[3.199,0.997,"Claude Fable 5.2"],[-3.384,0.001,"Llama 2-70B"],[-1.892,0.042,"Llama 3-70B"],[-3.02,0.018,"Llama 3-8B"],[0.219,0.666,"Claude Haiku 4.5"],[-1.253,0.096,"Llama 3.1-405B"],[-1.554,0.035,"Llama 3.1-70B"],[-2.877,0.016,"Llama 3.1-8B"],[-1.727,0.025,"Llama 3.2 90B"],[-1.412,0.05,"Llama 3.3 70B"],[-0.83,0.205,"Llama 4 Maverick"],[-1.251,0.077,"Llama 4 Scout"],[0.699,0.711,"MiniMax-M3"],[1.929,0.989,"Claude Haiku 5.5"],[-2.033,0.018,"Mistral Large"],[-1.399,0.084,"Mistral Large 2 (Jul 2024)"],[1.36,0.994,"Mistral Large 4"],[1.174,0.983,"Mistral Large 4 Preview"],[-0.762,0.322,"Mistral Medium 3"],[1.219,0.889,"Muse Spark"],[1.714,0.992,"Muse Spark 1.3"],[1.444,0.981,"Muse Spark Open"],[2.06,0.994,"Muse Wonder"],[0.61,0.867,"Nemotron 3 Ultra"],[0.228,0.644,"Claude Opus 4"],[-1.113,0.137,"Phi-4"],[-0.395,0.591,"QwQ-32B"],[0.313,0.844,"Qwen 3.5 Flash (hosted 35B-A3B)"],[0.657,0.867,"Qwen 3.5 Plus (hosted 397B-A17B)"],[0.326,0.867,"Qwen 3.6 35B-A3B"],[0.296,0.844,"Qwen 3.6 Flash"],[0.905,0.911,"Qwen 3.6 Max (Preview)"],[0.423,0.689,"Claude Opus 4.1"],[0.814,0.933,"Qwen 3.6 Plus"],[1.654,0.994,"Qwen 3.8 Max"],[-1.299,0.08,"Qwen2.5-72B"],[1.108,0.861,"Claude Opus 4.5"],[-0.929,0.16,"Qwen2.5-Max"],[-0.452,0.664,"Qwen3-14B"],[0.257,0.867,"Qwen3-235B-A22B-Thinking (Jul 2025)"],[-0.622,0.627,"Qwen3-30B-A3B"],[1.532,0.944,"Claude Opus 4.6"],[-0.536,0.622,"Qwen3-30B-A3B-Instruct (Jul 2025)"],[-0.207,0.703,"Qwen3-30B-A3B-Thinking (Jul 2025)"],[-0.368,0.669,"Qwen3-32B"],[-0.834,0.561,"Qwen3-8B"],[0.189,0.733,"Qwen3-Max"],[0.724,0.889,"Qwen3.5 397B-A17B"],[0.33,0.7,"Qwen3.5-35B-A3B"],[-0.121,0.616,"Qwen3.5-9B"],[0.6,0.911,"Qwen3.6 27B"],[1.364,0.956,"Qwen3.7-Max"],[1.637,0.978,"Claude Opus 4.7"],[0.711,0.933,"Qwen3.7-Plus"],[1.499,0.999,"Qwen3.8 Max (0902)"],[1.884,0.983,"Claude Opus 4.8"],[-0.038,0.889,"gpt-oss-120b"],[-0.536,0.652,"gpt-oss-20b"],[0.048,0.733,"o1"],[-0.515,0.469,"o1-mini"],[-0.652,0.31,"o1-preview"],[0.63,0.844,"o3"],[-0.003,0.769,"o3-mini"],[2.349,0.989,"Claude Opus 5"],[0.452,0.817,"o4-mini"],[2.714,0.999,"Claude Opus 5.5"],[0.126,0.711,"Claude Sonnet 4"],[0.686,0.778,"Claude Sonnet 4.5"],[1.198,0.858,"Claude Sonnet 4.6"],[1.59,0.947,"Claude Sonnet 5"],[2.529,0.999,"Claude Sonnet 5.5"],[1.35,0.944,"DeepSeek V4 Flash 0731"],[1.499,0.986,"DeepSeek V4 Pro 0813"],[1.569,0.983,"DeepSeek V4.1 Flash"],[1.839,0.994,"DeepSeek V4.1 Flash 1017"],[-0.202,0.533,"DeepSeek-R1"],[0.004,0.664,"DeepSeek-R1 (May 2025)"],[-0.875,0.158,"DeepSeek-V3"],[-0.53,0.377,"DeepSeek-V3 (Mar 2025)"],[0.551,0.878,"DeepSeek-V3.2"],[0.93,0.967,"DeepSeek-V4-Pro"],[-2.293,0.024,"Claude 2"],[0.277,0.833,"GLM-4.7"],[0.574,0.8,"GLM-5"],[0.98,0.933,"GLM-5.1"],[1.213,0.864,"GLM-5.2"],[1.607,0.911,"GLM-5.3"],[-2.241,0.017,"Claude 3 Haiku"],[1.292,0.939,"GLM-5.3-Flash"],[-2.667,0.021,"GPT-3.5 Turbo (Jan 2024)"],[-1.995,0.01,"GPT-4 (Jun 2023)"],[-1.841,0.005,"GPT-4 (Mar 2023)"],[-1.435,0.066,"GPT-4 Turbo (Apr 2024)"],[-0.436,0.383,"GPT-4.1"],[-0.626,0.447,"GPT-4.1 mini"],[-1.466,0.046,"Claude 3 Opus"],[-1.336,0.288,"GPT-4.1 nano"],[-0.403,0.377,"GPT-4.5"],[-1.321,0.063,"GPT-4o (Aug 2024)"],[-1.219,0.062,"GPT-4o (May 2024)"],[-1.146,0.062,"GPT-4o (Nov 2024)"],[-1.628,0.069,"GPT-4o mini"],[0.916,0.914,"GPT-5"],[0.526,0.867,"GPT-5 mini"],[-0.141,0.811,"GPT-5 nano"],[-2.059,0.024,"Claude 3 Sonnet"],[1.004,0.886,"GPT-5.1"],[1.353,0.961,"GPT-5.2"],[1.679,0.978,"GPT-5.4"],[0.85,0.889,"GPT-5.4 Mini"],[0.563,0.878,"GPT-5.4 Nano"],[1.896,0.999,"GPT-5.5"],[2.153,0.999,"GPT-5.5 Pro"],[1.567,0.983,"GPT-5.6 Luna"],[-1.527,0.042,"Claude 3.5 Haiku"],[2.177,0.999,"GPT-5.6 Sol"],[1.964,0.997,"GPT-5.6 Terra"],[2.764,0.999,"GPT-6 Astra"],[1.537,0.989,"GPT-6 Luna"],[2.254,0.999,"GPT-6 Sol"],[2.714,0.999,"GPT-6.1 Sol"],[2.645,0.999,"GPT-6.1 Terra"],[-1.955,0.038,"Gemini 1.5 Flash (May 2024)"],[-1.322,0.162,"Gemini 1.5 Flash (Sep 2024)"],[-1.489,0.067,"Gemini 1.5 Pro (May 2024)"]],"grid":[-3.639,-3.529,-3.42,-3.31,-3.201,-3.091,-2.982,-2.872,-2.763,-2.653,-2.544,-2.434,-2.325,-2.215,-2.106,-1.996,-1.887,-1.777,-1.667,-1.558,-1.448,-1.339,-1.229,-1.12,-1.01,-0.901,-0.791,-0.682,-0.572,-0.463,-0.353,-0.244,-0.134,-0.025,0.085,0.194,0.304,0.414,0.523,0.633,0.742,0.852,0.961,1.071,1.18,1.29,1.399,1.509,1.618,1.728,1.837,1.947,2.056,2.166,2.275,2.385,2.495,2.604,2.714,2.823,2.933,3.042,3.152,3.261,3.371,3.48],"q05":[0.002,0.002,0.003,0.003,0.004,0.004,0.005,0.007,0.008,0.01,0.012,0.015,0.018,0.022,0.027,0.033,0.04,0.048,0.059,0.071,0.086,0.103,0.123,0.147,0.175,0.207,0.243,0.282,0.324,0.37,0.417,0.467,0.516,0.566,0.614,0.66,0.702,0.738,0.774,0.807,0.835,0.859,0.88,0.899,0.914,0.928,0.939,0.95,0.958,0.964,0.97,0.975,0.979,0.983,0.986,0.988,0.99,0.992,0.993,0.994,0.995,0.996,0.997,0.997,0.998,0.998],"q50":[0.003,0.004,0.005,0.005,0.007,0.008,0.01,0.012,0.014,0.017,0.021,0.025,0.03,0.036,0.043,0.052,0.062,0.074,0.088,0.105,0.124,0.147,0.173,0.202,0.235,0.271,0.311,0.353,0.398,0.444,0.492,0.54,0.586,0.632,0.676,0.716,0.754,0.789,0.819,0.845,0.869,0.889,0.907,0.921,0.934,0.945,0.954,0.962,0.968,0.974,0.978,0.982,0.985,0.988,0.99,0.992,0.993,0.994,0.995,0.996,0.997,0.997,0.998,0.998,0.999,0.999],"q95":[0.005,0.007,0.008,0.009,0.011,0.013,0.016,0.019,0.023,0.027,0.032,0.039,0.046,0.055,0.065,0.076,0.09,0.105,0.123,0.144,0.168,0.194,0.223,0.257,0.293,0.332,0.374,0.419,0.464,0.51,0.556,0.603,0.647,0.691,0.731,0.768,0.799,0.828,0.853,0.876,0.895,0.912,0.927,0.939,0.949,0.958,0.965,0.971,0.976,0.98,0.984,0.987,0.989,0.991,0.993,0.994,0.995,0.996,0.997,0.997,0.998,0.998,0.999,0.999,0.999,0.999]},{"b":"ARC-AGI-2","Qb":13.64,"pts":[[-0.983,0.008,"Gemini 1.5 Pro (Sept 2024)"],[-0.644,0.013,"Gemini 2.0 Flash (Feb 2025)"],[0.096,0.025,"Gemini 2.5 Flash (May 2025)"],[0.412,0.049,"Gemini 2.5 Pro (Jun 2025)"],[1.141,0.336,"Gemini 3 Flash"],[1.204,0.311,"Gemini 3 Pro"],[1.52,0.771,"Gemini 3.1 Pro"],[1.426,0.721,"Gemini 3.5 Flash"],[0.493,0.103,"Gemini 3.5 Flash-Lite"],[1.421,0.604,"Gemini 3.6 Flash"],[1.732,0.846,"Gemini 3.7 Flash"],[0.042,0.009,"Claude 3.7 Sonnet"],[1.777,0.892,"Gemini 3.8 Flash"],[2.52,0.912,"Gemini 4 Argon"],[2.839,0.942,"Gemini 4 Carbon"],[2.293,0.892,"Claude Fable 5"],[-0.306,0.001,"Grok 3"],[0.62,0.16,"Grok 4"],[0.358,0.053,"Grok 4 Fast"],[1.138,0.651,"Grok 4.20"],[1.389,0.526,"Grok 4.5"],[1.675,0.671,"Grok 4.6"],[1.522,0.614,"Grok 4.7"],[-0.072,0.004,"Grok-3 mini"],[2.566,0.9,"Claude Fable 5.1"],[0.761,0.365,"Inkling"],[0.99,0.401,"Inkling-Small"],[0.801,0.118,"Kimi K2.5"],[1.751,0.604,"Kimi K3"],[3.199,0.938,"Claude Fable 5.2"],[0.219,0.04,"Claude Haiku 4.5"],[-0.83,0.001,"Llama 4 Maverick"],[-1.251,0.001,"Llama 4 Scout"],[1.929,0.613,"Claude Haiku 5.5"],[1.444,0.575,"Muse Spark Open"],[0.228,0.086,"Claude Opus 4"],[1.17,0.424,"Qwen 3.8 27B"],[1.108,0.376,"Claude Opus 4.5"],[-0.24,0.013,"Qwen3-235B-A22B-Instruct (Jul 2025)"],[1.532,0.692,"Claude Opus 4.6"],[1.637,0.758,"Claude Opus 4.7"],[1.884,0.721,"Claude Opus 4.8"],[-0.515,0.008,"o1-mini"],[0.63,0.065,"o3"],[-0.003,0.03,"o3-mini"],[2.349,0.904,"Claude Opus 5"],[0.674,0.049,"o3-pro"],[0.452,0.061,"o4-mini"],[2.714,0.933,"Claude Opus 5.5"],[0.126,0.059,"Claude Sonnet 4"],[0.686,0.136,"Claude Sonnet 4.5"],[1.198,0.604,"Claude Sonnet 4.6"],[1.004,0.235,"Beam 1.0"],[2.529,0.839,"Claude Sonnet 5.5"],[1.35,0.614,"DeepSeek V4 Flash 0731"],[1.499,0.613,"DeepSeek V4 Pro 0813"],[1.569,0.729,"DeepSeek V4.1 Flash"],[1.839,0.781,"DeepSeek V4.1 Flash 1017"],[-0.202,0.013,"DeepSeek-R1"],[0.004,0.011,"DeepSeek-R1 (May 2025)"],[0.551,0.04,"DeepSeek-V3.2"],[0.574,0.049,"GLM-5"],[1.213,0.228,"GLM-5.2"],[1.292,0.658,"GLM-5.3-Flash"],[-0.436,0.004,"GPT-4.1"],[-0.626,0.001,"GPT-4.1 mini"],[-1.336,0.001,"GPT-4.1 nano"],[-0.403,0.008,"GPT-4.5"],[-1.146,0.001,"GPT-4o (Nov 2024)"],[-1.628,0.001,"GPT-4o mini"],[0.916,0.099,"GPT-5"],[1.036,0.183,"GPT-5 Pro"],[0.526,0.044,"GPT-5 mini"],[-0.141,0.026,"GPT-5 nano"],[1.004,0.176,"GPT-5.1"],[1.353,0.529,"GPT-5.2"],[1.627,0.542,"GPT-5.2 Pro"],[1.679,0.74,"GPT-5.4"],[0.85,0.189,"GPT-5.4 Mini"],[0.563,0.057,"GPT-5.4 Nano"],[1.907,0.833,"GPT-5.4 Pro"],[1.896,0.85,"GPT-5.5"],[2.153,0.846,"GPT-5.5 Pro"],[1.567,0.595,"GPT-5.6 Luna"],[2.177,0.925,"GPT-5.6 Sol"],[1.964,0.839,"GPT-5.6 Terra"],[2.764,0.95,"GPT-6 Astra"],[1.537,0.593,"GPT-6 Luna"],[2.254,0.896,"GPT-6 Sol"],[2.714,0.942,"GPT-6.1 Sol"]],"grid":[-1.887,-1.777,-1.667,-1.558,-1.448,-1.339,-1.229,-1.12,-1.01,-0.901,-0.791,-0.682,-0.572,-0.463,-0.353,-0.244,-0.134,-0.025,0.085,0.194,0.304,0.414,0.523,0.633,0.742,0.852,0.961,1.071,1.18,1.29,1.399,1.509,1.618,1.728,1.837,1.947,2.056,2.166,2.275,2.385,2.495,2.604,2.714,2.823,2.933,3.042,3.152,3.261,3.371,3.48],"q05":[0.0,0.0,0.001,0.001,0.001,0.001,0.002,0.002,0.003,0.003,0.004,0.006,0.007,0.01,0.012,0.016,0.021,0.027,0.035,0.045,0.058,0.074,0.094,0.118,0.148,0.184,0.226,0.274,0.328,0.385,0.444,0.504,0.566,0.621,0.674,0.725,0.771,0.809,0.842,0.871,0.895,0.914,0.931,0.944,0.955,0.964,0.971,0.976,0.981,0.985],"q50":[0.001,0.001,0.001,0.002,0.002,0.003,0.003,0.004,0.005,0.006,0.008,0.01,0.013,0.017,0.021,0.027,0.034,0.043,0.055,0.069,0.086,0.108,0.134,0.165,0.201,0.244,0.292,0.344,0.401,0.46,0.52,0.58,0.639,0.692,0.741,0.784,0.822,0.855,0.883,0.905,0.924,0.939,0.952,0.962,0.97,0.976,0.981,0.985,0.988,0.991],"q95":[0.002,0.002,0.003,0.003,0.004,0.005,0.006,0.007,0.009,0.012,0.014,0.018,0.022,0.028,0.034,0.042,0.052,0.064,0.079,0.097,0.12,0.146,0.177,0.213,0.256,0.301,0.35,0.403,0.461,0.52,0.579,0.638,0.695,0.745,0.792,0.832,0.865,0.891,0.914,0.932,0.947,0.959,0.968,0.975,0.981,0.985,0.988,0.991,0.993,0.995]},{"b":"DTBench","Qb":11.78,"pts":[[-1.05,0.463,"Claude 3.5 Sonnet"],[-0.983,0.316,"Gemini 1.5 Pro (Sept 2024)"],[-0.644,0.387,"Gemini 2.0 Flash (Feb 2025)"],[0.027,0.609,"Gemini 2.5 Flash (Jun 2025)"],[-0.722,0.381,"Gemini 2.5 Flash-Lite (Jun 2025)"],[0.412,0.707,"Gemini 2.5 Pro (Jun 2025)"],[-0.705,0.464,"Claude 3.5 Sonnet (October 2024)"],[1.141,0.818,"Gemini 3 Flash"],[0.435,0.613,"Gemini 3.1 Flash-Lite"],[1.52,0.951,"Gemini 3.1 Pro"],[1.426,0.911,"Gemini 3.5 Flash"],[0.493,0.725,"Gemini 3.5 Flash-Lite"],[1.421,0.924,"Gemini 3.6 Flash"],[1.732,0.947,"Gemini 3.7 Flash"],[1.777,0.929,"Gemini 3.8 Flash"],[2.52,0.96,"Gemini 4 Argon"],[-2.14,0.133,"Gemma 2 27B"],[-1.275,0.209,"Gemma 3 27B"],[0.108,0.582,"Gemma 4 26B A4B"],[0.37,0.711,"Gemma 4 31B IT"],[2.293,0.973,"Claude Fable 5"],[0.358,0.711,"Grok 4 Fast"],[1.138,0.836,"Grok 4.20"],[0.914,0.845,"Grok 4.3 Beta"],[1.389,0.942,"Grok 4.5"],[1.675,0.956,"Grok 4.6"],[1.522,0.933,"Grok 4.7"],[-1.065,0.42,"Grok-2 (Dec 2024)"],[2.566,0.96,"Claude Fable 5.1"],[0.761,0.791,"Inkling"],[1.071,0.849,"Kimi K2.6"],[1.751,0.853,"Kimi K3"],[2.018,0.889,"Kimi K3.1 Pro"],[3.199,0.987,"Claude Fable 5.2"],[-4.256,0.037,"Llama 2-13B"],[-3.384,0.028,"Llama 2-70B"],[-1.892,0.236,"Llama 3-70B"],[-3.02,0.066,"Llama 3-8B"],[0.219,0.56,"Claude Haiku 4.5"],[-1.253,0.356,"Llama 3.1-405B"],[-1.554,0.333,"Llama 3.1-70B"],[-2.877,0.182,"Llama 3.1-8B"],[-1.412,0.325,"Llama 3.3 70B"],[-0.83,0.364,"Llama 4 Maverick"],[-1.251,0.298,"Llama 4 Scout"],[0.699,0.649,"MiniMax-M3"],[1.929,0.916,"Claude Haiku 5.5"],[-2.033,0.265,"Mistral Large"],[-1.399,0.353,"Mistral Large 2 (Jul 2024)"],[1.174,0.804,"Mistral Large 4 Preview"],[-0.762,0.371,"Mistral Medium 3"],[0.109,0.591,"Mistral Medium 3.5"],[-2.585,0.143,"Mistral NeMo"],[-2.142,0.252,"Mixtral 8x22B"],[-2.657,0.16,"Mixtral 8x7B"],[-2.56,0.096,"Claude Instant"],[1.377,0.907,"Muse Spark 1.1"],[1.414,0.911,"Muse Spark 1.2"],[1.714,0.942,"Muse Spark 1.3"],[2.06,0.92,"Muse Wonder"],[0.61,0.836,"Nemotron 3 Ultra"],[0.228,0.693,"Claude Opus 4"],[0.313,0.716,"Qwen 3.5 Flash (hosted 35B-A3B)"],[0.657,0.675,"Qwen 3.5 Plus (hosted 397B-A17B)"],[0.326,0.565,"Qwen 3.6 35B-A3B"],[0.296,0.618,"Qwen 3.6 Flash"],[0.905,0.787,"Qwen 3.6 Max (Preview)"],[0.423,0.667,"Claude Opus 4.1"],[0.814,0.698,"Qwen 3.6 Plus"],[1.17,0.8,"Qwen 3.8 27B"],[1.654,0.867,"Qwen 3.8 Max"],[-1.299,0.382,"Qwen2.5-72B"],[1.108,0.831,"Claude Opus 4.5"],[-0.452,0.4,"Qwen3-14B"],[-0.217,0.596,"Qwen3-235B-A22B"],[-0.24,0.64,"Qwen3-235B-A22B-Instruct (Jul 2025)"],[0.257,0.671,"Qwen3-235B-A22B-Thinking (Jul 2025)"],[-0.622,0.338,"Qwen3-30B-A3B"],[1.532,0.853,"Claude Opus 4.6"],[-0.536,0.453,"Qwen3-30B-A3B-Instruct (Jul 2025)"],[-0.207,0.489,"Qwen3-30B-A3B-Thinking (Jul 2025)"],[-0.368,0.458,"Qwen3-32B"],[-0.834,0.329,"Qwen3-8B"],[0.189,0.702,"Qwen3-Max"],[0.724,0.791,"Qwen3.5 397B-A17B"],[0.33,0.667,"Qwen3.5-35B-A3B"],[-0.121,0.52,"Qwen3.5-9B"],[0.6,0.635,"Qwen3.6 27B"],[1.364,0.871,"Qwen3.7-Max"],[1.637,0.911,"Claude Opus 4.7"],[0.711,0.733,"Qwen3.7-Plus"],[1.884,0.915,"Claude Opus 4.8"],[-0.038,0.605,"gpt-oss-120b"],[-0.536,0.467,"gpt-oss-20b"],[0.048,0.578,"o1"],[0.63,0.747,"o3"],[-0.003,0.48,"o3-mini"],[2.349,0.965,"Claude Opus 5"],[0.674,0.782,"o3-pro"],[0.452,0.627,"o4-mini"],[2.714,0.982,"Claude Opus 5.5"],[0.126,0.618,"Claude Sonnet 4"],[0.686,0.72,"Claude Sonnet 4.5"],[1.198,0.831,"Claude Sonnet 4.6"],[1.59,0.875,"Claude Sonnet 5"],[2.529,0.956,"Claude Sonnet 5.5"],[1.35,0.849,"DeepSeek V4 Flash 0731"],[1.499,0.898,"DeepSeek V4 Pro 0813"],[1.569,0.831,"DeepSeek V4.1 Flash"],[-0.53,0.413,"DeepSeek-V3 (Mar 2025)"],[0.014,0.711,"DeepSeek-V3.1"],[0.551,0.76,"DeepSeek-V3.2"],[0.367,0.795,"DeepSeek-V3.2-Exp"],[0.585,0.773,"DeepSeek-V4-Flash"],[0.93,0.845,"DeepSeek-V4-Pro"],[-2.293,0.198,"Claude 2"],[1.213,0.893,"GLM-5.2"],[1.607,0.794,"GLM-5.3"],[-2.241,0.169,"Claude 3 Haiku"],[-2.667,0.142,"GPT-3.5 Turbo (Jan 2024)"],[-1.995,0.378,"GPT-4 (Jun 2023)"],[-1.536,0.36,"GPT-4 Turbo (Nov 2023)"],[-0.436,0.471,"GPT-4.1"],[-0.626,0.48,"GPT-4.1 mini"],[-1.466,0.36,"Claude 3 Opus"],[-1.336,0.209,"GPT-4.1 nano"],[-1.219,0.409,"GPT-4o (May 2024)"],[-1.628,0.24,"GPT-4o mini"],[0.916,0.845,"GPT-5"],[0.526,0.675,"GPT-5 mini"],[-0.141,0.378,"GPT-5 nano"],[-2.059,0.227,"Claude 3 Sonnet"],[1.004,0.836,"GPT-5.1"],[1.353,0.849,"GPT-5.2"],[1.679,0.907,"GPT-5.4"],[0.85,0.667,"GPT-5.4 Mini"],[0.563,0.671,"GPT-5.4 Nano"],[1.896,0.933,"GPT-5.5"],[2.153,0.933,"GPT-5.5 Pro"],[1.567,0.818,"GPT-5.6 Luna"],[-1.527,0.278,"Claude 3.5 Haiku"],[2.177,0.933,"GPT-5.6 Sol"],[1.964,0.889,"GPT-5.6 Terra"],[2.764,0.956,"GPT-6 Astra"],[1.537,0.836,"GPT-6 Luna"],[2.254,0.956,"GPT-6 Sol"],[2.714,0.942,"GPT-6.1 Sol"],[-1.955,0.19,"Gemini 1.5 Flash (May 2024)"],[-1.322,0.23,"Gemini 1.5 Flash (Sep 2024)"],[-1.489,0.275,"Gemini 1.5 Pro (May 2024)"]],"grid":[-4.515,-4.406,-4.296,-4.187,-4.077,-3.968,-3.858,-3.749,-3.639,-3.529,-3.42,-3.31,-3.201,-3.091,-2.982,-2.872,-2.763,-2.653,-2.544,-2.434,-2.325,-2.215,-2.106,-1.996,-1.887,-1.777,-1.667,-1.558,-1.448,-1.339,-1.229,-1.12,-1.01,-0.901,-0.791,-0.682,-0.572,-0.463,-0.353,-0.244,-0.134,-0.025,0.085,0.194,0.304,0.414,0.523,0.633,0.742,0.852,0.961,1.071,1.18,1.29,1.399,1.509,1.618,1.728,1.837,1.947,2.056,2.166,2.275,2.385,2.495,2.604,2.714,2.823,2.933,3.042,3.152,3.261,3.371,3.48],"q05":[0.015,0.017,0.018,0.02,0.023,0.025,0.028,0.031,0.035,0.038,0.043,0.047,0.052,0.058,0.064,0.071,0.079,0.087,0.096,0.106,0.117,0.129,0.142,0.155,0.17,0.186,0.203,0.221,0.24,0.261,0.282,0.305,0.328,0.353,0.38,0.407,0.433,0.46,0.486,0.512,0.539,0.565,0.591,0.616,0.64,0.664,0.688,0.71,0.731,0.75,0.77,0.788,0.804,0.819,0.834,0.848,0.86,0.872,0.883,0.893,0.902,0.911,0.919,0.926,0.933,0.939,0.944,0.949,0.954,0.958,0.962,0.965,0.968,0.971],"q50":[0.022,0.025,0.027,0.03,0.033,0.037,0.04,0.045,0.049,0.054,0.06,0.066,0.073,0.08,0.088,0.096,0.105,0.116,0.126,0.138,0.15,0.164,0.178,0.194,0.21,0.228,0.247,0.267,0.288,0.309,0.332,0.354,0.378,0.403,0.428,0.454,0.479,0.505,0.53,0.556,0.581,0.606,0.63,0.654,0.677,0.699,0.72,0.74,0.759,0.777,0.795,0.811,0.826,0.841,0.854,0.867,0.878,0.888,0.898,0.907,0.916,0.923,0.93,0.936,0.942,0.948,0.952,0.957,0.961,0.965,0.968,0.971,0.974,0.976],"q95":[0.031,0.034,0.037,0.041,0.045,0.049,0.054,0.059,0.065,0.071,0.077,0.084,0.092,0.101,0.109,0.119,0.13,0.141,0.153,0.167,0.181,0.196,0.212,0.228,0.246,0.265,0.284,0.304,0.325,0.347,0.371,0.393,0.416,0.441,0.466,0.491,0.515,0.539,0.564,0.588,0.613,0.636,0.658,0.681,0.704,0.725,0.744,0.763,0.782,0.798,0.815,0.829,0.844,0.857,0.87,0.881,0.891,0.901,0.91,0.918,0.926,0.933,0.94,0.945,0.951,0.956,0.96,0.964,0.968,0.971,0.974,0.976,0.979,0.981]},{"b":"ARC AI2","Qb":3.36,"pts":[[-5.505,0.1,"Baichuan 2-7B"],[-6.249,0.228,"Gemma 2B"],[-3.631,0.711,"Gemma 7B"],[-5.497,0.394,"INTELLECT-1"],[-5.336,0.369,"LLaMA-13B"],[-4.269,0.567,"LLaMA-33B"],[-3.772,0.593,"LLaMA-65B"],[-6.13,0.301,"LLaMA-7B"],[-4.256,0.471,"Llama 2-13B"],[-4.5,0.393,"Llama 2-34B"],[-3.384,0.711,"Llama 2-70B"],[-5.524,0.279,"Llama 2-7B"],[-3.02,0.771,"Llama 3-8B"],[-1.253,0.937,"Llama 3.1-405B"],[-5.34,0.341,"MPT-30B"],[-6.477,0.235,"MPT-7B"],[-3.645,0.715,"Mistral 7B v0.1"],[-2.657,0.831,"Mixtral 8x7B"],[-2.56,0.817,"Claude Instant"],[-3.996,0.407,"Nemotron-4 15B"],[-2.55,0.589,"PaLM 2-L"],[-4.117,0.532,"PaLM 2-M"],[-4.507,0.461,"PaLM 2-S"],[-6.922,0.259,"Phi-1.5"],[-4.304,0.679,"Phi-2"],[-4.727,0.173,"Baichuan2-13B"],[-3.712,0.792,"Qwen-14B"],[-7.846,0.376,"Qwen-1_8B"],[-4.989,0.671,"Qwen-7B"],[-1.299,0.927,"Qwen2.5-72B"],[-4.945,0.269,"Qwen2.5-Coder (1.5B)"],[-3.164,0.479,"Qwen2.5-Coder (7B)"],[-6.978,0.125,"Qwen2.5-Coder-0.5B"],[-2.573,0.547,"Qwen2.5-Coder-14B"],[-2.122,0.607,"Qwen2.5-Coder-32B"],[-4.217,0.372,"Qwen2.5-Coder-3B"],[-7.972,0.188,"RedPajama-INCITE-7B-Base"],[-2.966,0.815,"Stable Beluga 2"],[-4.31,0.296,"StarCoder 2 15B"],[-7.146,0.123,"StarCoder 2 3B"],[-6.618,0.183,"StarCoder 2 7B"],[-6.786,0.216,"XGen-7B"],[-4.455,0.337,"Yi 6B"],[-3.696,0.408,"Yi-9B"],[-6.441,0.48,"chatglm2-6b"],[-4.027,0.756,"internlm-20b"],[-5.401,0.593,"internlm-7b"],[-7.366,0.183,"open_llama_7b"],[-2.545,0.888,"phi-3-medium 14B"],[-2.914,0.799,"phi-3-mini 3.8B"],[-2.345,0.876,"phi-3-small 7.4B"],[-6.229,0.243,"vicuna-13b-v1.1"],[-6.375,0.143,"CodeQwen1.5-7B"],[-6.21,0.229,"DeepSeek Coder 33B"],[-7.079,0.152,"DeepSeek Coder 6.7B"],[-3.959,0.431,"DeepSeek-Coder-V2-Lite-Base"],[-8.834,0.099,"Cerebras-GPT-13B"],[-1.935,0.896,"DeepSeek-V2 (MoE-236B, May 2024)"],[-0.875,0.937,"DeepSeek-V3"],[-8.265,0.195,"Dolly 2.0-12b"],[-3.264,0.571,"Falcon-180B"],[-4.843,0.491,"Falcon-40B"],[-6.536,0.305,"Falcon-7B"],[-2.691,0.832,"GPT-3.5 Turbo (Nov 2023)"]],"grid":[-9.115,-9.006,-8.896,-8.787,-8.677,-8.568,-8.458,-8.349,-8.239,-8.13,-8.02,-7.911,-7.801,-7.691,-7.582,-7.472,-7.363,-7.253,-7.144,-7.034,-6.925,-6.815,-6.706,-6.596,-6.487,-6.377,-6.268,-6.158,-6.049,-5.939,-5.83,-5.72,-5.61,-5.501,-5.391,-5.282,-5.172,-5.063,-4.953,-4.844,-4.734,-4.625,-4.515,-4.406,-4.296,-4.187,-4.077,-3.968,-3.858,-3.749,-3.639,-3.529,-3.42,-3.31,-3.201,-3.091,-2.982,-2.872,-2.763,-2.653,-2.544,-2.434,-2.325,-2.215,-2.106,-1.996,-1.887,-1.777,-1.667,-1.558,-1.448,-1.339,-1.229,-1.12,-1.01,-0.901,-0.791,-0.682],"q05":[0.039,0.042,0.044,0.048,0.051,0.054,0.058,0.062,0.067,0.071,0.076,0.082,0.087,0.093,0.1,0.106,0.113,0.121,0.129,0.138,0.147,0.156,0.166,0.177,0.187,0.198,0.209,0.222,0.233,0.246,0.259,0.274,0.287,0.302,0.316,0.331,0.347,0.362,0.378,0.394,0.409,0.425,0.441,0.457,0.472,0.488,0.504,0.52,0.534,0.549,0.563,0.578,0.591,0.604,0.616,0.628,0.641,0.653,0.664,0.676,0.688,0.7,0.711,0.722,0.733,0.741,0.751,0.76,0.768,0.777,0.785,0.792,0.8,0.807,0.815,0.822,0.828,0.835],"q50":[0.075,0.079,0.084,0.088,0.093,0.098,0.103,0.108,0.115,0.121,0.127,0.134,0.141,0.148,0.156,0.164,0.172,0.18,0.189,0.198,0.208,0.217,0.228,0.238,0.249,0.26,0.272,0.285,0.297,0.309,0.322,0.335,0.348,0.362,0.376,0.39,0.403,0.417,0.432,0.446,0.461,0.476,0.491,0.506,0.52,0.535,0.55,0.565,0.579,0.594,0.609,0.623,0.637,0.65,0.663,0.676,0.689,0.701,0.713,0.725,0.737,0.748,0.759,0.77,0.78,0.79,0.8,0.809,0.818,0.827,0.835,0.844,0.852,0.859,0.866,0.873,0.879,0.885],"q95":[0.128,0.134,0.14,0.145,0.152,0.158,0.165,0.171,0.178,0.186,0.193,0.201,0.209,0.217,0.227,0.234,0.243,0.251,0.259,0.268,0.278,0.288,0.299,0.309,0.319,0.33,0.343,0.354,0.366,0.378,0.389,0.4,0.412,0.423,0.436,0.45,0.461,0.474,0.487,0.5,0.513,0.528,0.541,0.554,0.567,0.582,0.596,0.61,0.625,0.639,0.652,0.667,0.68,0.694,0.707,0.72,0.733,0.746,0.758,0.771,0.782,0.793,0.804,0.815,0.825,0.834,0.844,0.853,0.862,0.87,0.877,0.885,0.892,0.898,0.905,0.911,0.916,0.922]}]},"fig4":{"models":[{"m":"Baichuan 2-7B","e":83.8,"w":24.1,"n":6,"f":0},{"m":"Gemini 1.5 Pro (Sept 2024)","e":130.37,"w":5.26,"n":11,"f":0},{"m":"Gemini 2.0 Flash (Feb 2025)","e":133.96,"w":4.52,"n":11,"f":0},{"m":"Gemini 2.0 Flash Thinking (Jan 2025)","e":133.76,"w":5.9,"n":6,"f":0},{"m":"Gemini 2.0 Pro","e":135.37,"w":5.47,"n":5,"f":0},{"m":"Gemini 2.5 Flash (Apr 2025)","e":140.72,"w":4.68,"n":7,"f":0},{"m":"Gemini 2.5 Flash (Jun 2025)","e":140.81,"w":4.68,"n":7,"f":0},{"m":"Gemini 2.5 Flash (May 2025)","e":141.58,"w":4.24,"n":7,"f":0},{"m":"Gemini 2.5 Flash (Sep 2025)","e":141.92,"w":5.36,"n":4,"f":0},{"m":"Gemini 2.5 Flash-Lite (Jun 2025)","e":133.06,"w":7.46,"n":4,"f":0},{"m":"Gemini 2.5 Pro (Jun 2025)","e":144.86,"w":2.86,"n":20,"f":0},{"m":"Claude 3.5 Sonnet (October 2024)","e":133.46,"w":4.52,"n":17,"f":0},{"m":"Gemini 2.5 Pro (Mar 2025)","e":143.96,"w":3.97,"n":10,"f":0},{"m":"Gemini 2.5 Pro (May 2025)","e":140.85,"w":4.83,"n":7,"f":0},{"m":"Gemini 3 Flash","e":152.32,"w":3.2,"n":20,"f":0},{"m":"Gemini 3 Pro","e":152.98,"w":3.29,"n":19,"f":0},{"m":"Gemini 3.1 Flash-Lite","e":145.01,"w":4.34,"n":8,"f":0},{"m":"Gemini 3.1 Pro","e":156.18,"w":3.6,"n":28,"f":0},{"m":"Gemini 3.5 Flash","e":155.29,"w":3.77,"n":18,"f":0},{"m":"Gemini 3.5 Flash-Lite","e":145.63,"w":3.33,"n":13,"f":0},{"m":"Gemini 3.6 Flash","e":155.21,"w":3.81,"n":17,"f":0},{"m":"Gemini 3.7 Flash","e":158.37,"w":4.13,"n":18,"f":0},{"m":"Claude 3.7 Sonnet","e":141.02,"w":3.19,"n":18,"f":0},{"m":"Gemini 3.8 Flash","e":158.79,"w":4.15,"n":23,"f":0},{"m":"Gemini 4 Argon","e":166.48,"w":5.59,"n":22,"f":1},{"m":"Gemini 4 Carbon","e":169.77,"w":6.9,"n":14,"f":1},{"m":"Gemma 2 27B","e":118.59,"w":8.19,"n":6,"f":0},{"m":"Gemma 2 9B","e":112.72,"w":10.74,"n":6,"f":0},{"m":"Gemma 2B","e":76.01,"w":26.99,"n":8,"f":0},{"m":"Gemma 3 27B","e":127.56,"w":6.06,"n":8,"f":0},{"m":"Gemma 4 26B A4B","e":141.68,"w":4.98,"n":5,"f":0},{"m":"Gemma 4 31B IT","e":144.3,"w":4.96,"n":7,"f":0},{"m":"Gemma 7B","e":103.29,"w":14.4,"n":10,"f":0},{"m":"Claude Fable 5","e":164.14,"w":5.1,"n":26,"f":1},{"m":"Grok 3","e":137.48,"w":3.81,"n":12,"f":0},{"m":"Grok 4","e":146.91,"w":2.98,"n":17,"f":0},{"m":"Grok 4 Fast","e":144.33,"w":4.09,"n":6,"f":0},{"m":"Grok 4.20","e":152.28,"w":3.48,"n":15,"f":0},{"m":"Grok 4.3 Beta","e":149.9,"w":3.99,"n":11,"f":0},{"m":"Grok 4.5","e":154.98,"w":3.68,"n":19,"f":0},{"m":"Grok 4.6","e":157.81,"w":4.13,"n":20,"f":0},{"m":"Grok 4.7","e":156.18,"w":3.97,"n":19,"f":0},{"m":"Grok-2 (Dec 2024)","e":129.72,"w":5.48,"n":7,"f":0},{"m":"Grok-3 mini","e":139.87,"w":3.67,"n":9,"f":0},{"m":"Claude Fable 5.1","e":167.01,"w":5.62,"n":25,"f":1},{"m":"INTELLECT-1","e":83.54,"w":24.05,"n":6,"f":0},{"m":"Inkling","e":148.37,"w":3.21,"n":17,"f":0},{"m":"Inkling-Small","e":150.76,"w":3.66,"n":9,"f":0},{"m":"Kimi K2 (Jul 2025)","e":141.21,"w":5.73,"n":6,"f":0},{"m":"Kimi K2 Thinking","e":145.44,"w":3.71,"n":9,"f":0},{"m":"Kimi K2.5","e":148.77,"w":3.17,"n":14,"f":0},{"m":"Kimi K2.6","e":151.56,"w":3.64,"n":15,"f":0},{"m":"Kimi K2.7 Code","e":151.16,"w":4.08,"n":11,"f":0},{"m":"Kimi K3","e":158.58,"w":4.19,"n":22,"f":0},{"m":"Kimi K3.1 Pro","e":161.37,"w":4.96,"n":13,"f":1},{"m":"Claude Fable 5.2","e":173.43,"w":7.4,"n":19,"f":1},{"m":"LLaMA-13B","e":85.52,"w":22.03,"n":10,"f":0},{"m":"LLaMA-33B","e":96.72,"w":17.72,"n":10,"f":0},{"m":"LLaMA-65B","e":101.66,"w":15.96,"n":10,"f":0},{"m":"LLaMA-7B","e":77.54,"w":25.88,"n":10,"f":0},{"m":"Llama 2-13B","e":96.67,"w":17.03,"n":11,"f":0},{"m":"Llama 2-34B","e":94.14,"w":19.16,"n":8,"f":0},{"m":"Llama 2-70B","e":105.88,"w":11.73,"n":14,"f":0},{"m":"Llama 2-7B","e":83.43,"w":22.8,"n":10,"f":0},{"m":"Llama 3-70B","e":121.26,"w":7.43,"n":7,"f":0},{"m":"Llama 3-8B","e":109.39,"w":10.71,"n":10,"f":0},{"m":"Claude Haiku 4.5","e":142.83,"w":3.42,"n":16,"f":0},{"m":"Llama 3.1-405B","e":127.83,"w":5.68,"n":15,"f":0},{"m":"Llama 3.1-70B","e":124.69,"w":6.21,"n":9,"f":0},{"m":"Llama 3.1-8B","e":111.18,"w":10.79,"n":10,"f":0},{"m":"Llama 3.2 90B","e":122.9,"w":7.27,"n":6,"f":0},{"m":"Llama 3.3 70B","e":126.15,"w":5.91,"n":10,"f":0},{"m":"Llama 4 Maverick","e":132.07,"w":4.61,"n":13,"f":0},{"m":"Llama 4 Scout","e":127.67,"w":5.57,"n":9,"f":0},{"m":"MPT-30B","e":85.5,"w":22.27,"n":8,"f":0},{"m":"MPT-7B","e":73.73,"w":27.87,"n":10,"f":0},{"m":"MiniMax-M3","e":147.75,"w":4.38,"n":12,"f":0},{"m":"Claude Haiku 5.5","e":160.44,"w":4.57,"n":19,"f":1},{"m":"Mistral 7B v0.1","e":102.92,"w":14.49,"n":10,"f":0},{"m":"Mistral Large","e":119.85,"w":7.99,"n":5,"f":0},{"m":"Mistral Large 2 (Jul 2024)","e":126.32,"w":6.27,"n":6,"f":0},{"m":"Mistral Large 4","e":154.6,"w":5.64,"n":7,"f":0},{"m":"Mistral Large 4 Preview","e":152.69,"w":3.84,"n":16,"f":0},{"m":"Mistral Medium 3","e":132.79,"w":5.17,"n":5,"f":0},{"m":"Mistral Medium 3.5","e":141.6,"w":6.31,"n":6,"f":0},{"m":"Mistral NeMo","e":113.91,"w":9.88,"n":6,"f":0},{"m":"Mixtral 8x22B","e":118.72,"w":8.42,"n":6,"f":0},{"m":"Mixtral 8x7B","e":113.24,"w":9.41,"n":12,"f":0},{"m":"Claude Instant","e":114.09,"w":12.9,"n":5,"f":0},{"m":"Muse Spark","e":153.14,"w":4.38,"n":5,"f":0},{"m":"Muse Spark 1.1","e":154.83,"w":5.24,"n":7,"f":0},{"m":"Muse Spark 1.2","e":155.03,"w":4.82,"n":9,"f":0},{"m":"Muse Spark 1.3","e":158.25,"w":4.34,"n":14,"f":0},{"m":"Muse Spark Open","e":155.43,"w":4.32,"n":8,"f":0},{"m":"Muse Wonder","e":161.7,"w":4.84,"n":13,"f":1},{"m":"Nemotron 3 Ultra","e":146.96,"w":4.2,"n":10,"f":0},{"m":"Nemotron-4 15B","e":99.36,"w":17.08,"n":7,"f":0},{"m":"PaLM 2-L","e":114.07,"w":30.96,"n":4,"f":0},{"m":"PaLM 2-M","e":98.22,"w":25.04,"n":5,"f":0},{"m":"Claude Opus 4","e":142.89,"w":3.14,"n":19,"f":0},{"m":"PaLM 2-S","e":94.12,"w":25.39,"n":5,"f":0},{"m":"Phi-1.5","e":68.75,"w":33.15,"n":5,"f":0},{"m":"Phi-2","e":96.4,"w":18.12,"n":8,"f":0},{"m":"Phi-4","e":129.08,"w":6.15,"n":5,"f":0},{"m":"QwQ-32B","e":136.48,"w":5.56,"n":4,"f":0},{"m":"Qwen 3.5 Flash (hosted 35B-A3B)","e":143.81,"w":3.94,"n":9,"f":0},{"m":"Qwen 3.5 Plus (hosted 397B-A17B)","e":147.29,"w":3.81,"n":11,"f":0},{"m":"Qwen 3.6 35B-A3B","e":144.02,"w":3.81,"n":9,"f":0},{"m":"Qwen 3.6 Flash","e":143.68,"w":3.92,"n":10,"f":0},{"m":"Qwen 3.6 Max (Preview)","e":149.85,"w":4.13,"n":9,"f":0},{"m":"Baichuan2-13B","e":92.03,"w":20.0,"n":7,"f":0},{"m":"Claude Opus 4.1","e":144.85,"w":3.57,"n":16,"f":0},{"m":"Qwen 3.6 Plus","e":148.87,"w":4.12,"n":10,"f":0},{"m":"Qwen 3.8 27B","e":152.63,"w":4.07,"n":9,"f":0},{"m":"Qwen 3.8 Max","e":157.58,"w":4.39,"n":13,"f":0},{"m":"Qwen-14B","e":101.92,"w":16.64,"n":6,"f":0},{"m":"Qwen-1_8B","e":60.05,"w":35.19,"n":6,"f":0},{"m":"Qwen-7B","e":89.37,"w":21.07,"n":6,"f":0},{"m":"Qwen2-72B","e":122.3,"w":7.11,"n":6,"f":0},{"m":"Qwen2.5-72B","e":127.2,"w":5.56,"n":18,"f":0},{"m":"Qwen2.5-Coder (1.5B)","e":89.44,"w":24.27,"n":5,"f":0},{"m":"Qwen2.5-Coder (7B)","e":107.68,"w":17.97,"n":5,"f":0},{"m":"Claude Opus 4.5","e":151.91,"w":3.18,"n":29,"f":0},{"m":"Qwen2.5-Coder-0.5B","e":68.51,"w":35.24,"n":5,"f":0},{"m":"Qwen2.5-Coder-14B","e":113.96,"w":17.33,"n":5,"f":0},{"m":"Qwen2.5-Coder-32B","e":118.86,"w":17.78,"n":5,"f":0},{"m":"Qwen2.5-Coder-3B","e":97.11,"w":26.0,"n":4,"f":0},{"m":"Qwen2.5-Max","e":131.15,"w":5.39,"n":6,"f":0},{"m":"Qwen3-14B","e":136.13,"w":5.4,"n":5,"f":0},{"m":"Qwen3-235B-A22B","e":138.43,"w":4.69,"n":8,"f":0},{"m":"Qwen3-235B-A22B-Instruct (Jul 2025)","e":138.04,"w":4.47,"n":7,"f":0},{"m":"Qwen3-235B-A22B-Thinking (Jul 2025)","e":143.24,"w":3.75,"n":10,"f":0},{"m":"Qwen3-30B-A3B","e":134.17,"w":5.51,"n":6,"f":0},{"m":"Claude Opus 4.6","e":156.34,"w":3.66,"n":27,"f":0},{"m":"Qwen3-30B-A3B-Instruct (Jul 2025)","e":135.14,"w":5.73,"n":4,"f":0},{"m":"Qwen3-30B-A3B-Thinking (Jul 2025)","e":138.35,"w":5.22,"n":4,"f":0},{"m":"Qwen3-32B","e":136.88,"w":4.89,"n":6,"f":0},{"m":"Qwen3-8B","e":132.09,"w":6.05,"n":5,"f":0},{"m":"Qwen3-Max","e":142.54,"w":4.17,"n":10,"f":0},{"m":"Qwen3.5 397B-A17B","e":147.92,"w":4.43,"n":7,"f":0},{"m":"Qwen3.5-35B-A3B","e":143.97,"w":5.33,"n":4,"f":0},{"m":"Qwen3.5-9B","e":139.33,"w":4.55,"n":5,"f":0},{"m":"Qwen3.6 27B","e":146.71,"w":4.38,"n":6,"f":0},{"m":"Qwen3.7-Max","e":154.53,"w":4.07,"n":12,"f":0},{"m":"Claude Opus 4.7","e":157.42,"w":3.92,"n":24,"f":0},{"m":"Qwen3.7-Plus","e":147.87,"w":4.15,"n":8,"f":0},{"m":"Qwen3.8 Max (0902)","e":155.98,"w":4.38,"n":9,"f":0},{"m":"RedPajama-INCITE-7B-Base","e":57.99,"w":37.45,"n":6,"f":0},{"m":"Stable Beluga 2","e":109.57,"w":14.15,"n":7,"f":0},{"m":"StarCoder 2 15B","e":96.35,"w":21.3,"n":4,"f":0},{"m":"StarCoder 2 3B","e":66.98,"w":34.69,"n":4,"f":0},{"m":"StarCoder 2 7B","e":72.77,"w":31.87,"n":4,"f":0},{"m":"XGen-7B","e":70.61,"w":31.0,"n":6,"f":0},{"m":"Yi 6B","e":94.52,"w":19.53,"n":6,"f":0},{"m":"Yi-9B","e":102.34,"w":21.35,"n":4,"f":0},{"m":"Claude Opus 4.8","e":159.94,"w":4.3,"n":26,"f":0},{"m":"chatglm2-6b","e":74.06,"w":29.21,"n":7,"f":0},{"m":"gpt-oss-120b","e":140.16,"w":3.79,"n":13,"f":0},{"m":"gpt-oss-20b","e":134.95,"w":5.11,"n":6,"f":0},{"m":"internlm-20b","e":99.14,"w":18.36,"n":6,"f":0},{"m":"internlm-7b","e":84.89,"w":23.4,"n":7,"f":0},{"m":"o1","e":141.16,"w":3.34,"n":17,"f":0},{"m":"o1-mini","e":135.31,"w":4.37,"n":10,"f":0},{"m":"o1-preview","e":133.84,"w":4.87,"n":8,"f":0},{"m":"o3","e":147.06,"w":2.93,"n":25,"f":0},{"m":"o3-mini","e":140.6,"w":3.32,"n":19,"f":0},{"m":"Claude Opus 5","e":164.69,"w":5.2,"n":24,"f":1},{"m":"o3-pro","e":147.46,"w":3.75,"n":7,"f":0},{"m":"o4-mini","e":145.24,"w":3.02,"n":22,"f":0},{"m":"open_llama_7b","e":64.58,"w":34.16,"n":6,"f":0},{"m":"phi-3-medium 14B","e":114.39,"w":9.3,"n":10,"f":0},{"m":"phi-3-mini 3.8B","e":110.64,"w":12.16,"n":8,"f":0},{"m":"phi-3-small 7.4B","e":116.43,"w":11.59,"n":8,"f":0},{"m":"vicuna-13b-v1.1","e":76.4,"w":28.3,"n":7,"f":0},{"m":"Claude Opus 5.5","e":168.54,"w":5.99,"n":23,"f":1},{"m":"Claude Sonnet 4","e":141.86,"w":3.06,"n":21,"f":0},{"m":"Claude Sonnet 4.5","e":147.63,"w":2.94,"n":26,"f":0},{"m":"Claude Sonnet 4.6","e":152.86,"w":3.43,"n":21,"f":0},{"m":"Beam 1.0","e":150.88,"w":4.5,"n":4,"f":0},{"m":"Claude Sonnet 5","e":156.94,"w":4.21,"n":18,"f":0},{"m":"Claude Sonnet 5.5","e":166.56,"w":5.73,"n":20,"f":1},{"m":"CodeQwen1.5-7B","e":75.32,"w":30.46,"n":4,"f":0},{"m":"DeepSeek Coder 33B","e":76.65,"w":28.84,"n":4,"f":0},{"m":"DeepSeek Coder 6.7B","e":67.85,"w":33.73,"n":4,"f":0},{"m":"DeepSeek V4 Flash 0731","e":154.39,"w":3.77,"n":15,"f":0},{"m":"DeepSeek V4 Pro 0813","e":155.94,"w":3.93,"n":16,"f":0},{"m":"DeepSeek V4.1 Flash","e":156.69,"w":3.93,"n":19,"f":0},{"m":"DeepSeek V4.1 Flash 1017","e":159.41,"w":4.76,"n":11,"f":0},{"m":"DeepSeek-Coder-V2-Lite-Base","e":99.64,"w":19.88,"n":4,"f":0},{"m":"Cerebras-GPT-13B","e":49.36,"w":42.07,"n":6,"f":0},{"m":"DeepSeek-R1","e":138.6,"w":3.77,"n":11,"f":0},{"m":"DeepSeek-R1 (May 2025)","e":140.72,"w":3.61,"n":11,"f":0},{"m":"DeepSeek-V2 (MoE-236B, May 2024)","e":120.88,"w":13.75,"n":7,"f":0},{"m":"DeepSeek-V3","e":131.7,"w":5.08,"n":14,"f":0},{"m":"DeepSeek-V3 (Mar 2025)","e":135.22,"w":4.35,"n":10,"f":0},{"m":"DeepSeek-V3.1","e":140.84,"w":6.44,"n":5,"f":0},{"m":"DeepSeek-V3.2","e":146.24,"w":2.99,"n":14,"f":0},{"m":"DeepSeek-V3.2-Exp","e":144.42,"w":4.59,"n":8,"f":0},{"m":"DeepSeek-V4-Flash","e":146.88,"w":6.74,"n":4,"f":0},{"m":"DeepSeek-V4-Pro","e":150.16,"w":3.6,"n":14,"f":0},{"m":"Claude 2","e":117.12,"w":8.67,"n":6,"f":0},{"m":"Dolly 2.0-12b","e":55.98,"w":38.77,"n":6,"f":0},{"m":"Falcon 2 11B","e":99.37,"w":20.86,"n":4,"f":0},{"m":"Falcon-180B","e":107.13,"w":16.69,"n":8,"f":0},{"m":"Falcon-40B","e":90.9,"w":20.1,"n":10,"f":0},{"m":"Falcon-7B","e":73.4,"w":28.01,"n":10,"f":0},{"m":"GLM-4.7","e":143.32,"w":3.93,"n":11,"f":0},{"m":"GLM-5","e":146.47,"w":3.22,"n":10,"f":0},{"m":"GLM-5.1","e":150.73,"w":4.1,"n":11,"f":0},{"m":"GLM-5.2","e":153.04,"w":3.54,"n":20,"f":0},{"m":"GLM-5.3","e":157.11,"w":4.38,"n":16,"f":0},{"m":"Claude 3 Haiku","e":117.71,"w":8.21,"n":9,"f":0},{"m":"GLM-5.3-Flash","e":153.81,"w":3.74,"n":14,"f":0},{"m":"GPT-3.5 Turbo (Jan 2024)","e":113.12,"w":9.57,"n":9,"f":0},{"m":"GPT-3.5 Turbo (Jun 2023)","e":106.05,"w":16.17,"n":4,"f":0},{"m":"GPT-3.5 Turbo (Nov 2023)","e":112.87,"w":10.15,"n":8,"f":0},{"m":"GPT-4 (Jun 2023)","e":120.13,"w":7.27,"n":11,"f":0},{"m":"GPT-4 (Mar 2023)","e":121.77,"w":7.36,"n":7,"f":0},{"m":"GPT-4 Turbo (Apr 2024)","e":125.82,"w":6.01,"n":8,"f":0},{"m":"GPT-4 Turbo (Nov 2023)","e":124.77,"w":6.36,"n":6,"f":0},{"m":"GPT-4.1","e":136.15,"w":3.88,"n":17,"f":0},{"m":"GPT-4.1 mini","e":134.21,"w":4.26,"n":15,"f":0},{"m":"Claude 3 Opus","e":125.53,"w":5.97,"n":13,"f":0},{"m":"GPT-4.1 nano","e":126.78,"w":5.86,"n":13,"f":0},{"m":"GPT-4.5","e":136.44,"w":4.14,"n":11,"f":0},{"m":"GPT-4o (Aug 2024)","e":127.09,"w":5.81,"n":10,"f":0},{"m":"GPT-4o (May 2024)","e":128.16,"w":5.42,"n":8,"f":0},{"m":"GPT-4o (Nov 2024)","e":128.83,"w":5.24,"n":15,"f":0},{"m":"GPT-4o mini","e":123.88,"w":6.32,"n":19,"f":0},{"m":"GPT-5 Pro","e":151.23,"w":3.97,"n":7,"f":0},{"m":"GPT-5 mini","e":146.08,"w":3.1,"n":17,"f":0},{"m":"GPT-5 nano","e":139.09,"w":3.84,"n":17,"f":0},{"m":"Claude 3 Sonnet","e":119.46,"w":7.98,"n":7,"f":0},{"m":"GPT-5.1","e":150.94,"w":3.14,"n":19,"f":0},{"m":"GPT-5.2","e":154.48,"w":3.32,"n":26,"f":0},{"m":"GPT-5.2 Pro","e":157.28,"w":4.86,"n":6,"f":0},{"m":"GPT-5.4","e":157.83,"w":3.88,"n":24,"f":0},{"m":"GPT-5.4 Mini","e":149.34,"w":3.42,"n":15,"f":0},{"m":"GPT-5.4 Nano","e":146.39,"w":3.38,"n":13,"f":0},{"m":"GPT-5.4 Pro","e":160.24,"w":5.25,"n":9,"f":1},{"m":"GPT-5.5","e":160.11,"w":4.24,"n":28,"f":1},{"m":"GPT-5.5 Pro","e":162.71,"w":5.65,"n":10,"f":1},{"m":"GPT-5.6 Luna","e":156.67,"w":3.91,"n":21,"f":0},{"m":"Claude 3.5 Haiku","e":124.94,"w":6.31,"n":11,"f":0},{"m":"GPT-5.6 Sol","e":162.99,"w":4.86,"n":27,"f":1},{"m":"GPT-5.6 Terra","e":160.74,"w":4.67,"n":20,"f":1},{"m":"GPT-6 Astra","e":169.02,"w":6.13,"n":26,"f":1},{"m":"GPT-6 Luna","e":156.41,"w":3.91,"n":18,"f":0},{"m":"GPT-6 Sol","e":163.76,"w":5.07,"n":20,"f":1},{"m":"GPT-6.1 Sol","e":168.51,"w":6.22,"n":21,"f":1},{"m":"GPT-6.1 Terra","e":167.7,"w":6.27,"n":13,"f":1},{"m":"Gemini 1.5 Flash (May 2024)","e":120.44,"w":7.62,"n":6,"f":0},{"m":"Gemini 1.5 Flash (Sep 2024)","e":126.99,"w":6.12,"n":10,"f":0},{"m":"Gemini 1.5 Pro (May 2024)","e":125.36,"w":6.44,"n":6,"f":0}],"arms":{"P8":{"shift":[13.67,0.11,0.06,0.22,0.1,0.02,-0.09,-0.02,-0.1,0.12,-0.09,-0.21,-0.01,0.13,0.03,0.0,-0.01,0.12,0.06,-0.11,-0.0,0.13,-0.08,0.16,0.56,0.73,0.83,2.5,15.66,0.35,0.16,0.07,6.69,0.51,-0.07,0.02,-0.0,-0.04,-0.04,-0.03,0.05,-0.0,0.26,0.0,0.64,13.61,-0.17,-0.06,-0.05,-0.02,0.01,-0.16,-0.08,0.11,0.21,1.13,12.51,9.35,7.91,14.58,8.55,10.33,4.49,13.08,0.65,2.9,-0.13,0.17,0.3,1.56,0.53,0.31,0.0,0.19,12.66,15.55,-0.4,0.13,6.83,0.44,0.24,-0.09,-0.13,0.22,-0.26,1.57,1.04,2.65,3.14,0.07,0.14,0.03,0.13,0.1,0.27,-0.05,8.38,6.18,9.93,0.01,10.92,18.43,8.51,0.15,0.21,-0.0,-0.04,-0.15,-0.03,0.13,11.1,-0.08,-0.17,0.0,0.06,7.85,20.13,11.24,0.52,0.08,12.26,6.35,0.04,19.46,4.43,2.86,10.39,0.12,0.17,0.01,0.06,0.03,0.17,0.11,0.4,0.11,0.14,0.13,0.03,-0.03,-0.02,-0.04,-0.07,0.01,0.14,-0.12,-0.0,20.36,5.37,10.17,19.32,17.33,17.26,10.34,8.49,0.23,16.74,-0.0,0.14,8.7,12.98,-0.05,0.08,0.19,0.05,-0.07,0.48,0.09,-0.07,18.72,3.17,4.88,3.7,15.69,0.75,-0.04,-0.09,0.09,-0.03,0.05,0.56,16.55,15.87,18.98,0.02,0.06,0.04,0.12,8.7,23.42,0.0,-0.01,2.12,-0.08,0.0,0.19,-0.07,0.12,0.09,-0.07,1.24,20.91,8.44,6.53,11.21,15.89,-0.05,-0.05,-0.26,-0.03,0.02,0.65,-0.07,1.27,6.52,2.8,1.19,1.1,0.22,0.37,-0.05,0.05,0.29,0.15,-0.06,0.08,0.26,-0.06,0.41,0.05,0.01,-0.09,0.63,0.04,0.03,0.13,0.17,-0.05,-0.01,0.15,0.33,0.22,0.08,0.24,0.43,0.21,0.69,0.01,0.38,0.65,0.59,0.71,0.11,0.65],"sw":[0.568,0.02,0.013,0.037,0.018,0.004,-0.019,-0.004,-0.019,0.016,-0.03,-0.045,-0.004,0.027,0.009,0.001,-0.003,0.034,0.017,-0.032,-0.001,0.031,-0.025,0.038,0.101,0.106,0.101,0.233,0.58,0.057,0.031,0.015,0.465,0.101,-0.019,0.008,-0.0,-0.012,-0.01,-0.008,0.012,-0.001,0.048,0.001,0.114,0.566,-0.054,-0.016,-0.009,-0.005,0.004,-0.045,-0.02,0.027,0.043,0.153,0.568,0.528,0.496,0.563,0.502,0.539,0.383,0.574,0.087,0.271,-0.039,0.03,0.049,0.144,0.073,0.052,0.001,0.034,0.569,0.558,-0.092,0.029,0.472,0.055,0.038,-0.015,-0.033,0.042,-0.041,0.159,0.124,0.281,0.244,0.016,0.026,0.007,0.03,0.024,0.055,-0.011,0.491,0.2,0.397,0.004,0.43,0.556,0.47,0.025,0.039,-0.001,-0.01,-0.04,-0.008,0.031,0.555,-0.022,-0.041,0.0,0.015,0.472,0.572,0.534,0.073,0.014,0.505,0.354,0.013,0.552,0.256,0.161,0.4,0.022,0.031,0.001,0.012,0.007,0.03,0.031,0.07,0.021,0.028,0.022,0.006,-0.008,-0.004,-0.008,-0.016,0.003,0.036,-0.03,-0.001,0.544,0.38,0.477,0.557,0.544,0.557,0.529,0.398,0.054,0.573,-0.0,0.026,0.474,0.555,-0.014,0.017,0.04,0.016,-0.021,0.092,0.025,-0.024,0.548,0.341,0.402,0.319,0.554,0.126,-0.013,-0.031,0.027,-0.007,0.012,0.098,0.544,0.55,0.563,0.004,0.014,0.009,0.026,0.438,0.557,0.001,-0.004,0.154,-0.016,0.0,0.03,-0.024,0.026,0.014,-0.02,0.143,0.539,0.405,0.391,0.558,0.567,-0.012,-0.016,-0.063,-0.008,0.004,0.079,-0.019,0.132,0.403,0.276,0.163,0.15,0.036,0.059,-0.014,0.011,0.049,0.026,-0.015,0.014,0.047,-0.011,0.064,0.011,0.002,-0.024,0.08,0.012,0.01,0.027,0.043,-0.014,-0.003,0.029,0.077,0.038,0.021,0.038,0.089,0.045,0.113,0.003,0.075,0.105,0.094,0.093,0.018,0.101],"s2_all":59,"s2_front":0,"front_max":1.13,"max_abs":23.42,"argmax":"Cerebras-GPT-13B"},"P9":{"shift":[16.75,0.13,0.06,0.26,0.06,-0.03,-0.18,-0.07,-0.2,0.12,-0.14,-0.27,-0.08,0.15,0.04,0.05,-0.06,0.27,0.1,-0.18,0.0,0.21,-0.12,0.23,0.85,1.04,1.08,3.28,19.27,0.42,0.13,0.07,8.38,0.76,-0.15,0.02,-0.03,-0.04,-0.09,-0.04,0.09,-0.01,0.33,-0.05,0.98,16.71,-0.23,-0.1,-0.18,-0.05,-0.03,-0.22,-0.14,0.16,0.3,1.68,15.3,11.47,9.76,17.78,10.58,12.67,5.74,16.0,0.88,3.72,-0.24,0.25,0.38,2.19,0.73,0.41,-0.04,0.22,15.58,18.98,-0.6,0.2,8.57,0.63,0.3,-0.18,-0.2,0.24,-0.42,2.17,1.4,3.47,4.03,0.06,0.16,0.03,0.18,0.13,0.43,-0.09,10.4,7.4,12.15,-0.03,13.53,22.73,10.77,0.16,0.22,-0.04,-0.14,-0.25,-0.08,0.17,13.72,-0.12,-0.3,-0.01,0.09,9.75,24.68,13.95,0.71,0.14,15.09,7.85,0.07,23.93,5.48,3.54,12.81,0.13,0.15,-0.01,0.01,0.02,0.15,0.24,0.48,0.09,0.14,0.11,-0.07,-0.08,-0.1,-0.1,-0.14,0.0,0.23,-0.21,-0.02,25.07,6.77,12.43,23.82,21.39,21.2,12.72,10.33,0.35,20.7,-0.05,0.12,10.87,15.99,-0.1,0.03,0.25,0.05,-0.14,0.75,0.08,-0.12,23.05,4.17,6.33,4.92,19.41,1.14,-0.06,-0.13,0.15,-0.12,0.07,0.84,20.38,19.53,23.27,0.01,0.06,0.05,0.17,10.7,28.86,-0.02,-0.06,2.73,-0.1,-0.02,0.18,-0.12,0.09,0.02,-0.15,1.72,25.87,10.45,8.06,13.66,19.32,-0.17,-0.11,-0.4,-0.06,0.0,0.91,-0.11,1.8,8.05,3.58,1.61,1.45,0.26,0.49,-0.11,0.04,0.37,0.17,-0.12,0.08,0.3,-0.1,0.52,0.02,-0.03,-0.19,0.92,0.02,0.08,0.16,0.3,-0.1,-0.05,0.19,0.55,0.27,0.11,0.31,0.67,0.32,1.04,-0.01,0.54,0.96,0.84,0.99,0.12,0.86],"sw":[0.695,0.024,0.013,0.043,0.011,-0.007,-0.039,-0.017,-0.038,0.017,-0.051,-0.059,-0.019,0.03,0.013,0.016,-0.014,0.075,0.027,-0.055,0.001,0.05,-0.037,0.056,0.153,0.15,0.132,0.306,0.714,0.069,0.026,0.014,0.582,0.149,-0.041,0.008,-0.008,-0.01,-0.022,-0.011,0.022,-0.003,0.061,-0.014,0.175,0.695,-0.072,-0.026,-0.032,-0.013,-0.01,-0.061,-0.036,0.039,0.062,0.227,0.695,0.647,0.612,0.687,0.621,0.661,0.489,0.702,0.118,0.347,-0.07,0.043,0.061,0.203,0.1,0.069,-0.008,0.039,0.699,0.681,-0.138,0.043,0.591,0.079,0.048,-0.033,-0.053,0.046,-0.066,0.22,0.167,0.369,0.312,0.014,0.031,0.005,0.042,0.029,0.089,-0.021,0.609,0.239,0.485,-0.01,0.533,0.686,0.594,0.026,0.039,-0.011,-0.038,-0.067,-0.019,0.041,0.686,-0.035,-0.072,-0.003,0.021,0.586,0.701,0.662,0.099,0.025,0.622,0.437,0.023,0.679,0.316,0.199,0.493,0.025,0.027,-0.003,0.002,0.004,0.026,0.065,0.084,0.018,0.028,0.018,-0.016,-0.017,-0.019,-0.022,-0.031,0.001,0.059,-0.051,-0.005,0.67,0.479,0.584,0.687,0.671,0.684,0.652,0.484,0.081,0.709,-0.012,0.023,0.592,0.683,-0.03,0.007,0.052,0.018,-0.041,0.144,0.022,-0.04,0.675,0.448,0.521,0.425,0.686,0.191,-0.021,-0.044,0.044,-0.028,0.017,0.147,0.669,0.677,0.69,0.003,0.016,0.012,0.035,0.538,0.686,-0.005,-0.016,0.199,-0.02,-0.006,0.028,-0.04,0.019,0.003,-0.041,0.199,0.667,0.501,0.483,0.68,0.69,-0.043,-0.035,-0.097,-0.018,0.001,0.11,-0.029,0.188,0.498,0.352,0.221,0.197,0.044,0.077,-0.029,0.009,0.062,0.028,-0.03,0.013,0.056,-0.019,0.083,0.005,-0.011,-0.05,0.115,0.008,0.025,0.033,0.076,-0.028,-0.016,0.036,0.128,0.048,0.028,0.05,0.137,0.069,0.17,-0.002,0.106,0.155,0.134,0.13,0.019,0.133],"s2_all":61,"s2_front":0,"front_max":1.68,"max_abs":28.86,"argmax":"Cerebras-GPT-13B"},"P7":{"shift":[-0.01,0.02,0.0,-0.01,-0.01,-0.0,-0.0,-0.01,-0.0,0.01,0.0,-0.02,-0.0,0.02,-0.01,-0.0,0.01,-0.02,-0.02,0.0,-0.02,-0.03,-0.0,-0.02,-0.03,-0.04,0.01,-0.01,-0.1,0.01,-0.01,-0.02,-0.05,-0.02,-0.01,-0.0,0.0,-0.02,0.0,-0.02,-0.01,-0.02,0.01,0.0,-0.03,-0.04,-0.01,-0.02,0.01,-0.02,-0.0,-0.02,-0.01,-0.01,-0.01,-0.02,-0.12,-0.08,-0.02,-0.11,-0.06,-0.1,-0.01,-0.09,0.0,0.0,-0.01,0.01,0.01,-0.01,-0.01,-0.01,-0.0,-0.0,-0.14,-0.12,0.0,-0.02,-0.06,-0.02,-0.0,-0.01,-0.02,-0.01,-0.02,0.01,0.02,-0.01,0.05,-0.0,-0.02,-0.0,-0.02,-0.0,-0.02,-0.0,-0.04,-0.04,-0.01,0.0,-0.11,-0.15,-0.08,0.02,0.0,-0.01,-0.03,-0.02,-0.01,-0.02,-0.05,-0.02,-0.02,0.01,-0.01,-0.03,-0.16,-0.14,-0.01,0.03,-0.1,-0.01,-0.0,-0.19,-0.05,-0.04,-0.04,-0.01,-0.0,-0.01,0.02,-0.01,0.01,-0.02,0.0,0.0,0.01,-0.03,-0.0,0.01,-0.0,-0.0,0.01,-0.01,-0.02,-0.0,-0.02,-0.25,-0.05,-0.05,-0.13,-0.12,-0.15,-0.08,-0.0,-0.02,-0.14,-0.01,0.01,-0.05,-0.1,0.0,0.0,-0.01,-0.01,0.0,-0.03,0.0,-0.01,-0.09,0.0,-0.02,0.0,-0.16,-0.02,0.0,-0.01,-0.0,-0.01,-0.02,-0.02,-0.18,-0.06,-0.13,0.0,-0.01,-0.02,-0.03,-0.07,-0.19,-0.01,-0.0,0.06,-0.0,-0.01,-0.01,-0.01,-0.02,-0.03,-0.02,0.01,-0.23,-0.03,-0.03,-0.09,-0.14,-0.01,-0.01,-0.02,-0.01,-0.04,0.03,-0.02,-0.01,-0.04,0.01,0.0,-0.03,-0.0,0.02,0.0,0.01,0.01,0.01,0.0,0.0,-0.0,0.01,-0.0,-0.01,-0.0,0.02,0.01,-0.01,-0.01,-0.04,-0.01,-0.01,-0.01,-0.01,-0.01,-0.01,-0.01,0.02,-0.01,-0.03,-0.03,-0.01,-0.02,-0.03,-0.01,0.01,-0.0,0.01],"sw":[-0.0,0.003,0.0,-0.002,-0.002,-0.001,-0.001,-0.003,-0.001,0.002,0.001,-0.005,-0.001,0.004,-0.002,-0.001,0.002,-0.005,-0.006,0.001,-0.005,-0.007,-0.001,-0.005,-0.005,-0.005,0.001,-0.001,-0.004,0.001,-0.001,-0.004,-0.003,-0.004,-0.003,-0.0,0.001,-0.005,0.001,-0.005,-0.002,-0.006,0.001,0.0,-0.005,-0.002,-0.002,-0.005,0.001,-0.005,-0.0,-0.004,-0.002,-0.003,-0.001,-0.003,-0.006,-0.005,-0.001,-0.004,-0.003,-0.005,-0.001,-0.004,0.001,0.0,-0.002,0.002,0.002,-0.001,-0.001,-0.001,-0.0,-0.0,-0.006,-0.004,0.0,-0.004,-0.004,-0.003,-0.0,-0.001,-0.006,-0.001,-0.004,0.001,0.002,-0.001,0.004,-0.0,-0.004,-0.001,-0.004,-0.0,-0.005,-0.0,-0.003,-0.001,-0.001,0.002,-0.004,-0.004,-0.004,0.002,0.0,-0.003,-0.007,-0.004,-0.003,-0.004,-0.002,-0.006,-0.004,0.001,-0.002,-0.002,-0.005,-0.007,-0.001,0.005,-0.004,-0.001,-0.001,-0.005,-0.003,-0.002,-0.001,-0.001,-0.001,-0.002,0.004,-0.002,0.002,-0.004,0.0,0.0,0.003,-0.004,-0.001,0.002,-0.001,-0.0,0.001,-0.002,-0.006,-0.0,-0.004,-0.007,-0.003,-0.002,-0.004,-0.004,-0.005,-0.004,-0.0,-0.004,-0.005,-0.002,0.002,-0.003,-0.004,0.001,0.0,-0.002,-0.004,0.001,-0.005,0.001,-0.003,-0.003,0.0,-0.002,0.0,-0.006,-0.004,0.001,-0.004,-0.001,-0.002,-0.004,-0.003,-0.006,-0.002,-0.004,0.0,-0.003,-0.004,-0.006,-0.003,-0.005,-0.003,-0.001,0.004,-0.0,-0.002,-0.002,-0.002,-0.004,-0.005,-0.005,0.001,-0.006,-0.001,-0.002,-0.004,-0.005,-0.004,-0.002,-0.004,-0.003,-0.008,0.003,-0.005,-0.001,-0.003,0.001,0.001,-0.004,-0.0,0.003,0.0,0.001,0.002,0.002,0.001,0.0,-0.0,0.002,-0.0,-0.002,-0.0,0.005,0.001,-0.004,-0.003,-0.007,-0.002,-0.003,-0.002,-0.002,-0.003,-0.002,-0.002,0.003,-0.003,-0.006,-0.006,-0.004,-0.004,-0.004,-0.002,0.001,-0.0,0.001],"s2_all":0,"s2_front":0,"front_max":0.04,"max_abs":0.25,"argmax":"RedPajama-INCITE-7B-Base"},"PR":{"shift":[18.24,0.17,0.11,0.35,0.14,0.02,-0.19,-0.05,-0.21,0.16,-0.14,-0.3,-0.06,0.24,0.04,0.02,-0.04,0.24,0.1,-0.18,-0.01,0.2,-0.1,0.24,0.91,1.15,1.27,3.63,20.95,0.5,0.16,0.07,9.27,0.82,-0.15,0.05,0.01,-0.06,-0.11,-0.07,0.08,-0.03,0.39,-0.03,1.03,18.16,-0.26,-0.1,-0.18,-0.01,-0.0,-0.25,-0.15,0.15,0.33,1.79,17.01,12.72,10.78,19.95,11.72,13.94,6.4,17.79,1.05,4.04,-0.25,0.28,0.48,2.56,0.86,0.47,-0.0,0.25,17.13,21.35,-0.66,0.18,9.52,0.8,0.38,-0.21,-0.23,0.3,-0.44,2.4,1.58,3.92,4.4,0.09,0.21,0.03,0.19,0.15,0.43,-0.11,11.43,7.71,13.45,-0.0,14.85,24.48,11.48,0.2,0.29,-0.01,-0.09,-0.26,-0.06,0.22,14.77,-0.12,-0.3,-0.02,0.08,10.53,27.25,15.13,0.81,0.15,15.96,8.31,0.07,25.19,5.81,3.73,13.32,0.18,0.19,0.03,0.03,0.05,0.18,0.21,0.55,0.15,0.16,0.18,-0.02,-0.08,-0.05,-0.07,-0.14,0.0,0.23,-0.21,-0.04,27.77,7.31,13.27,25.43,22.79,23.2,13.82,11.02,0.37,21.96,-0.02,0.2,11.68,17.4,-0.07,0.09,0.32,0.1,-0.14,0.78,0.11,-0.1,25.38,4.62,6.97,5.5,20.96,1.21,-0.03,-0.15,0.18,-0.11,0.07,0.88,21.8,20.96,24.94,0.0,0.06,0.04,0.16,11.54,31.75,-0.0,-0.04,3.01,-0.14,0.01,0.23,-0.13,0.2,0.05,-0.16,1.95,28.62,11.47,8.92,15.21,21.73,-0.09,-0.09,-0.46,-0.06,-0.0,1.1,-0.12,2.07,8.9,3.96,1.83,1.65,0.35,0.59,-0.1,0.08,0.46,0.23,-0.1,0.11,0.37,-0.09,0.64,0.03,-0.0,-0.19,1.08,0.04,0.07,0.18,0.29,-0.1,-0.04,0.2,0.56,0.29,0.12,0.36,0.71,0.34,1.12,-0.01,0.58,1.04,0.96,1.17,0.23,0.98],"sw":[0.757,0.032,0.024,0.059,0.025,0.004,-0.04,-0.012,-0.039,0.022,-0.049,-0.067,-0.015,0.05,0.012,0.007,-0.01,0.067,0.027,-0.053,-0.002,0.049,-0.031,0.057,0.163,0.167,0.155,0.338,0.776,0.083,0.032,0.013,0.644,0.161,-0.039,0.017,0.002,-0.017,-0.027,-0.018,0.019,-0.008,0.072,-0.007,0.184,0.755,-0.082,-0.028,-0.032,-0.002,-0.001,-0.068,-0.037,0.035,0.066,0.242,0.772,0.718,0.676,0.771,0.688,0.728,0.546,0.78,0.141,0.378,-0.073,0.05,0.078,0.237,0.119,0.08,-0.0,0.046,0.769,0.766,-0.151,0.038,0.657,0.1,0.061,-0.037,-0.061,0.057,-0.069,0.243,0.188,0.417,0.341,0.02,0.04,0.006,0.043,0.034,0.09,-0.026,0.669,0.249,0.537,-0.0,0.585,0.739,0.634,0.032,0.052,-0.001,-0.024,-0.068,-0.015,0.053,0.738,-0.032,-0.074,-0.005,0.018,0.633,0.774,0.718,0.114,0.027,0.657,0.462,0.023,0.715,0.335,0.21,0.512,0.033,0.035,0.005,0.006,0.013,0.033,0.057,0.095,0.028,0.034,0.03,-0.004,-0.018,-0.01,-0.016,-0.031,0.001,0.059,-0.049,-0.008,0.742,0.517,0.623,0.733,0.715,0.748,0.707,0.516,0.086,0.752,-0.004,0.039,0.636,0.744,-0.02,0.02,0.065,0.034,-0.041,0.15,0.031,-0.033,0.743,0.497,0.573,0.474,0.741,0.202,-0.011,-0.051,0.051,-0.025,0.017,0.154,0.716,0.727,0.739,0.001,0.016,0.011,0.034,0.581,0.755,-0.001,-0.011,0.219,-0.027,0.003,0.036,-0.044,0.045,0.008,-0.046,0.225,0.738,0.55,0.534,0.757,0.776,-0.024,-0.028,-0.113,-0.017,-0.0,0.134,-0.031,0.216,0.551,0.39,0.252,0.224,0.058,0.093,-0.025,0.018,0.077,0.039,-0.025,0.018,0.069,-0.017,0.1,0.007,-0.0,-0.05,0.135,0.014,0.021,0.038,0.075,-0.028,-0.012,0.038,0.131,0.052,0.032,0.057,0.146,0.072,0.183,-0.002,0.114,0.167,0.153,0.154,0.038,0.152],"s2_all":62,"s2_front":0,"front_max":1.79,"max_abs":31.75,"argmax":"Cerebras-GPT-13B"}},"peakPsens":0.018},"fig5":{"top12":[{"rank":1,"m":"Claude Fable 5.2","eci":173.33,"r90":[1,1],"pNext":99.8,"gap":3.64,"pTop10":100.0,"lo":169.86,"hi":177.36},{"rank":2,"m":"Gemini 4 Carbon","eci":169.7,"r90":[2,5],"pNext":73.0,"gap":0.76,"pTop10":100.0,"lo":166.42,"hi":173.4},{"rank":3,"m":"GPT-6 Astra","eci":168.93,"r90":[2,5],"pNext":71.3,"gap":0.47,"pTop10":100.0,"lo":166.01,"hi":172.19},{"rank":4,"m":"Claude Opus 5.5","eci":168.46,"r90":[2,6],"pNext":51.2,"gap":0.04,"pTop10":100.0,"lo":165.57,"hi":171.6},{"rank":5,"m":"GPT-6.1 Sol","eci":168.43,"r90":[2,7],"pNext":76.5,"gap":0.82,"pTop10":100.0,"lo":165.47,"hi":171.67},{"rank":6,"m":"GPT-6.1 Terra","eci":167.61,"r90":[3,9],"pNext":74.0,"gap":0.68,"pTop10":100.0,"lo":164.72,"hi":170.87},{"rank":7,"m":"Claude Fable 5.1","eci":166.93,"r90":[6,9],"pNext":68.2,"gap":0.44,"pTop10":100.0,"lo":164.17,"hi":169.91},{"rank":8,"m":"Claude Sonnet 5.5","eci":166.49,"r90":[6,9],"pNext":53.2,"gap":0.09,"pTop10":99.8,"lo":163.8,"hi":169.57},{"rank":9,"m":"Gemini 4 Argon","eci":166.41,"r90":[6,9],"pNext":97.6,"gap":1.78,"pTop10":99.9,"lo":163.69,"hi":169.4},{"rank":10,"m":"Claude Opus 5","eci":164.63,"r90":[10,12],"pNext":75.9,"gap":0.56,"pTop10":65.0,"lo":162.12,"hi":167.34},{"rank":11,"m":"Claude Fable 5","eci":164.07,"r90":[10,13],"pNext":66.5,"gap":0.37,"pTop10":19.7,"lo":161.65,"hi":166.8},{"rank":12,"m":"GPT-6 Sol","eci":163.69,"r90":[10,14],"pNext":80.8,"gap":0.78,"pTop10":9.8,"lo":161.29,"hi":166.34}],"spread2to9":3.29,"pExactOrder":0.75,"pSameSet":64.7,"top10Names":["Claude Fable 5.2","Gemini 4 Carbon","GPT-6 Astra","Claude Opus 5.5","GPT-6.1 Sol","GPT-6.1 Terra","Claude Fable 5.1","Claude Sonnet 5.5","Gemini 4 Argon","Claude Opus 5"],"p0Mat":[[50.0,99.8,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0],[0.2,50.0,73.0,85.4,83.7,94.1,99.4,99.6,99.8,100.0],[0.0,27.1,50.0,71.3,69.2,89.5,99.3,99.5,99.9,100.0],[0.0,14.6,28.7,50.0,51.2,79.1,97.3,98.1,99.2,100.0],[0.0,16.3,30.9,48.8,50.0,76.5,94.6,96.5,98.2,100.0],[0.0,5.9,10.5,20.9,23.5,50.0,74.0,84.5,86.7,99.8],[0.0,0.6,0.7,2.7,5.4,26.0,50.0,68.2,74.8,99.8],[0.0,0.4,0.5,1.9,3.5,15.6,31.8,50.0,53.2,97.8],[0.0,0.2,0.1,0.8,1.8,13.3,25.2,46.8,50.0,97.6],[0.0,0.0,0.0,0.0,0.0,0.2,0.2,2.2,2.4,50.0]],"f2Mat":[[50.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0],[0.1,50.0,57.0,89.2,82.4,96.1,99.8,99.8,99.8,100.0],[0.0,43.0,50.0,89.3,84.2,97.2,99.9,100.0,100.0,100.0],[0.0,10.8,10.7,50.0,39.8,77.0,98.9,99.2,98.5,100.0],[0.0,17.6,15.8,60.2,50.0,84.7,97.8,98.6,98.7,100.0],[0.0,3.9,2.8,23.0,15.3,50.0,79.8,87.2,86.8,99.8],[0.0,0.2,0.1,1.1,2.2,20.2,50.0,67.9,62.2,99.8],[0.0,0.2,0.0,0.9,1.4,12.8,32.1,50.0,44.8,99.1],[0.0,0.2,0.0,1.6,1.3,13.2,37.9,55.2,50.0,98.8],[0.0,0.0,0.0,0.0,0.0,0.2,0.2,0.9,1.2,50.0]]},"fig6":{"single":[{"b":"OTIS Mock AIME 2024-2025","a4":true,"ndrop":6,"fMax":4.08,"stretch":2.51,"allMax":18.36,"t10Set":true,"t10Ord":true},{"b":"GPQA diamond","a4":true,"ndrop":12,"fMax":1.93,"stretch":1.23,"allMax":6.17,"t10Set":true,"t10Ord":true},{"b":"MATH level 5","a4":true,"ndrop":7,"fMax":1.66,"stretch":0.96,"allMax":13.91,"t10Set":true,"t10Ord":true},{"b":"DTBench","a4":true,"ndrop":15,"fMax":1.61,"stretch":-0.95,"allMax":4.62,"t10Set":true,"t10Ord":false},{"b":"LMCA","a4":false,"ndrop":9,"fMax":1.32,"stretch":-0.86,"allMax":2.55,"t10Set":true,"t10Ord":false},{"b":"ARC-AGI-2","a4":false,"ndrop":1,"fMax":1.14,"stretch":0.15,"allMax":2.99,"t10Set":true,"t10Ord":true},{"b":"GSO-Bench","a4":false,"ndrop":0,"fMax":0.98,"stretch":-0.6,"allMax":2.3,"t10Set":true,"t10Ord":true},{"b":"WeirdML","a4":true,"ndrop":5,"fMax":0.88,"stretch":-0.46,"allMax":2.06,"t10Set":true,"t10Ord":true},{"b":"FrontierMath-Tiers-1-3-v2-Private","a4":false,"ndrop":1,"fMax":0.86,"stretch":0.12,"allMax":2.04,"t10Set":true,"t10Ord":true},{"b":"Remote Labor Index","a4":false,"ndrop":0,"fMax":0.81,"stretch":-0.93,"allMax":1.08,"t10Set":true,"t10Ord":true},{"b":"FrontierMath-Tier-4-v2-Private","a4":false,"ndrop":0,"fMax":0.79,"stretch":0.02,"allMax":1.08,"t10Set":true,"t10Ord":false},{"b":"EBR-bench","a4":false,"ndrop":1,"fMax":0.73,"stretch":-0.01,"allMax":0.73,"t10Set":true,"t10Ord":false},{"b":"Cybench","a4":false,"ndrop":1,"fMax":0.66,"stretch":-0.35,"allMax":2.67,"t10Set":true,"t10Ord":true},{"b":"WeirdML v3","a4":false,"ndrop":0,"fMax":0.61,"stretch":-0.04,"allMax":0.91,"t10Set":true,"t10Ord":false},{"b":"Furniture Assembly","a4":false,"ndrop":0,"fMax":0.56,"stretch":0.42,"allMax":1.1,"t10Set":true,"t10Ord":false},{"b":"FrontierSWE","a4":false,"ndrop":0,"fMax":0.52,"stretch":0.62,"allMax":0.92,"t10Set":true,"t10Ord":false},{"b":"Chess Puzzles","a4":false,"ndrop":1,"fMax":0.51,"stretch":0.43,"allMax":0.58,"t10Set":true,"t10Ord":true},{"b":"Mystery Game Puzzles","a4":false,"ndrop":1,"fMax":0.47,"stretch":-0.3,"allMax":0.87,"t10Set":true,"t10Ord":true},{"b":"MirrorCode","a4":false,"ndrop":0,"fMax":0.44,"stretch":-0.1,"allMax":1.42,"t10Set":true,"t10Ord":false},{"b":"ProofBench","a4":false,"ndrop":1,"fMax":0.44,"stretch":-0.15,"allMax":0.96,"t10Set":true,"t10Ord":false},{"b":"Aider polyglot","a4":false,"ndrop":1,"fMax":0.42,"stretch":-0.24,"allMax":3.59,"t10Set":true,"t10Ord":true},{"b":"FrontierMath-Tier-4-2025-07-01-Private","a4":false,"ndrop":0,"fMax":0.41,"stretch":-0.21,"allMax":3.04,"t10Set":true,"t10Ord":true},{"b":"FrontierCode","a4":false,"ndrop":0,"fMax":0.41,"stretch":0.26,"allMax":1.07,"t10Set":true,"t10Ord":false},{"b":"SpireClimb","a4":false,"ndrop":0,"fMax":0.38,"stretch":0.39,"allMax":0.95,"t10Set":true,"t10Ord":true},{"b":"Balrog","a4":false,"ndrop":0,"fMax":0.37,"stretch":-0.13,"allMax":1.82,"t10Set":true,"t10Ord":true},{"b":"FrontierMath-2025-02-28-Private","a4":false,"ndrop":0,"fMax":0.36,"stretch":-0.17,"allMax":2.48,"t10Set":true,"t10Ord":true},{"b":"ARC-AGI","a4":false,"ndrop":2,"fMax":0.33,"stretch":0.55,"allMax":1.68,"t10Set":true,"t10Ord":true},{"b":"SimpleQA Verified","a4":false,"ndrop":1,"fMax":0.31,"stretch":-0.29,"allMax":0.66,"t10Set":true,"t10Ord":true},{"b":"APEX-Agents","a4":false,"ndrop":1,"fMax":0.27,"stretch":0.08,"allMax":1.18,"t10Set":true,"t10Ord":false},{"b":"OSWorld 2.0","a4":false,"ndrop":0,"fMax":0.26,"stretch":-0.15,"allMax":1.15,"t10Set":true,"t10Ord":true},{"b":"Terminal Bench","a4":false,"ndrop":1,"fMax":0.25,"stretch":-0.11,"allMax":1.69,"t10Set":true,"t10Ord":true},{"b":"SimpleBench","a4":true,"ndrop":1,"fMax":0.25,"stretch":-0.17,"allMax":1.61,"t10Set":true,"t10Ord":false},{"b":"GDPval","a4":false,"ndrop":0,"fMax":0.23,"stretch":-0.1,"allMax":1.46,"t10Set":true,"t10Ord":true},{"b":"CadEval","a4":false,"ndrop":0,"fMax":0.18,"stretch":-0.1,"allMax":1.42,"t10Set":true,"t10Ord":true},{"b":"Surface Evolver Bench","a4":false,"ndrop":1,"fMax":0.18,"stretch":-0.06,"allMax":0.55,"t10Set":true,"t10Ord":true},{"b":"PostTrainBench","a4":false,"ndrop":0,"fMax":0.16,"stretch":-0.06,"allMax":1.34,"t10Set":true,"t10Ord":false},{"b":"MMLU","a4":false,"ndrop":20,"fMax":0.14,"stretch":0.08,"allMax":21.52,"t10Set":true,"t10Ord":true},{"b":"ExploitBench","a4":false,"ndrop":0,"fMax":0.14,"stretch":0.11,"allMax":0.94,"t10Set":true,"t10Ord":true},{"b":"VPCT","a4":true,"ndrop":1,"fMax":0.13,"stretch":0.05,"allMax":0.46,"t10Set":true,"t10Ord":true},{"b":"The Agent Company","a4":false,"ndrop":1,"fMax":0.13,"stretch":-0.07,"allMax":1.12,"t10Set":true,"t10Ord":true},{"b":"Fiction.LiveBench","a4":false,"ndrop":2,"fMax":0.12,"stretch":0.03,"allMax":1.0,"t10Set":true,"t10Ord":true},{"b":"Winogrande","a4":false,"ndrop":15,"fMax":0.12,"stretch":0.09,"allMax":10.64,"t10Set":true,"t10Ord":true},{"b":"CL-bench","a4":false,"ndrop":0,"fMax":0.09,"stretch":-0.07,"allMax":2.09,"t10Set":true,"t10Ord":true},{"b":"OSWorld","a4":false,"ndrop":0,"fMax":0.08,"stretch":-0.03,"allMax":1.14,"t10Set":true,"t10Ord":true},{"b":"METR Time Horizons","a4":true,"ndrop":1,"fMax":0.06,"stretch":-0.01,"allMax":0.74,"t10Set":true,"t10Ord":true},{"b":"CL-bench Life","a4":false,"ndrop":0,"fMax":0.05,"stretch":-0.09,"allMax":1.35,"t10Set":true,"t10Ord":true},{"b":"ANLI","a4":false,"ndrop":0,"fMax":0.04,"stretch":-0.04,"allMax":2.22,"t10Set":true,"t10Ord":true},{"b":"TriviaQA","a4":false,"ndrop":2,"fMax":0.04,"stretch":-0.01,"allMax":2.59,"t10Set":true,"t10Ord":true},{"b":"ARC AI2","a4":false,"ndrop":14,"fMax":0.03,"stretch":0.04,"allMax":9.6,"t10Set":true,"t10Ord":true},{"b":"GSM8K","a4":false,"ndrop":14,"fMax":0.03,"stretch":0.04,"allMax":10.47,"t10Set":true,"t10Ord":true},{"b":"GeoBench","a4":false,"ndrop":0,"fMax":0.03,"stretch":0.01,"allMax":2.33,"t10Set":true,"t10Ord":true},{"b":"HellaSwag","a4":false,"ndrop":7,"fMax":0.03,"stretch":0.04,"allMax":4.31,"t10Set":true,"t10Ord":true},{"b":"BBH","a4":false,"ndrop":1,"fMax":0.03,"stretch":0.02,"allMax":6.01,"t10Set":true,"t10Ord":true},{"b":"LAMBADA","a4":false,"ndrop":1,"fMax":0.02,"stretch":0.0,"allMax":5.28,"t10Set":true,"t10Ord":true},{"b":"DeepResearch Bench","a4":false,"ndrop":0,"fMax":0.02,"stretch":-0.02,"allMax":2.7,"t10Set":true,"t10Ord":true},{"b":"OpenBookQA","a4":false,"ndrop":1,"fMax":0.02,"stretch":0.0,"allMax":8.18,"t10Set":true,"t10Ord":true},{"b":"PIQA","a4":false,"ndrop":3,"fMax":0.02,"stretch":-0.0,"allMax":6.13,"t10Set":true,"t10Ord":true}],"random":[{"id":"R01","fMax":3.88,"stretch":2.1,"lowMean":-9.07,"allMax":19.37,"t10Set":true,"nDropBench":11,"nDropMod":20},{"id":"R02","fMax":1.5,"stretch":-0.25,"lowMean":8.61,"allMax":17.03,"t10Set":true,"nDropBench":11,"nDropMod":33},{"id":"R03","fMax":2.17,"stretch":-1.3,"lowMean":10.61,"allMax":19.35,"t10Set":true,"nDropBench":11,"nDropMod":23},{"id":"R04","fMax":4.35,"stretch":2.32,"lowMean":-14.81,"allMax":24.38,"t10Set":true,"nDropBench":11,"nDropMod":33},{"id":"R05","fMax":2.16,"stretch":-0.3,"lowMean":0.58,"allMax":15.28,"t10Set":true,"nDropBench":11,"nDropMod":57},{"id":"R06","fMax":1.94,"stretch":-0.44,"lowMean":3.85,"allMax":11.88,"t10Set":false,"nDropBench":11,"nDropMod":36},{"id":"R07","fMax":0.32,"stretch":0.26,"lowMean":14.46,"allMax":19.82,"t10Set":true,"nDropBench":11,"nDropMod":52},{"id":"R08","fMax":2.0,"stretch":0.56,"lowMean":-10.15,"allMax":18.81,"t10Set":true,"nDropBench":11,"nDropMod":45},{"id":"R09","fMax":4.29,"stretch":2.77,"lowMean":-9.0,"allMax":17.63,"t10Set":false,"nDropBench":11,"nDropMod":30},{"id":"R10","fMax":1.61,"stretch":2.38,"lowMean":-5.04,"allMax":10.14,"t10Set":true,"nDropBench":11,"nDropMod":18},{"id":"R11","fMax":1.4,"stretch":-0.31,"lowMean":2.55,"allMax":9.28,"t10Set":true,"nDropBench":11,"nDropMod":8},{"id":"R12","fMax":2.6,"stretch":1.83,"lowMean":-0.81,"allMax":15.57,"t10Set":false,"nDropBench":11,"nDropMod":44},{"id":"R13","fMax":2.14,"stretch":-1.05,"lowMean":12.28,"allMax":18.06,"t10Set":true,"nDropBench":11,"nDropMod":26},{"id":"R14","fMax":1.72,"stretch":-0.14,"lowMean":2.65,"allMax":8.59,"t10Set":true,"nDropBench":11,"nDropMod":25},{"id":"R15","fMax":1.32,"stretch":-1.34,"lowMean":4.83,"allMax":9.04,"t10Set":true,"nDropBench":11,"nDropMod":6},{"id":"R16","fMax":6.75,"stretch":4.24,"lowMean":-2.43,"allMax":19.66,"t10Set":true,"nDropBench":11,"nDropMod":44},{"id":"R17","fMax":1.91,"stretch":-0.5,"lowMean":15.44,"allMax":33.3,"t10Set":true,"nDropBench":11,"nDropMod":76},{"id":"R18","fMax":4.03,"stretch":-1.74,"lowMean":11.8,"allMax":23.32,"t10Set":true,"nDropBench":11,"nDropMod":37},{"id":"R19","fMax":1.39,"stretch":-0.59,"lowMean":5.36,"allMax":22.8,"t10Set":false,"nDropBench":11,"nDropMod":25},{"id":"R20","fMax":1.17,"stretch":0.55,"lowMean":4.91,"allMax":28.25,"t10Set":true,"nDropBench":11,"nDropMod":21}],"compare":[{"k":"Capability prior (P9 vs flat)","front":1.68,"low":28.86,"note":"Top 10 unchanged; Cerebras-GPT-13B +28.9"},{"k":"Drop 1 benchmark (worst of 57)","front":4.08,"low":21.52,"note":"OTIS +4.08 frontier / +18.36 low; MMLU +21.52 low"},{"k":"Drop 20% random (20 runs)","front":6.75,"low":15.44,"note":"Low-end mean shift -14.8 to +15.4; 4/20 flip #10"},{"k":"EEE source resample (all / indep)","front":0.38,"low":4.27,"note":"Frontier SD <= 0.38 (0.13 indep; max 6.7% width); low <= 4.27"}]},"fig7":{"overall":{"n":520,"cov":87.5,"ci":[84.3,90.5]},"noGpqa":{"n":138,"k":106,"cov":76.8},"agree":{"pairs":418,"gpqaPairs":411,"rate":96.4},"benches":[{"b":"GPQA diamond","n":382,"cov":91.4,"diff":1.6,"lo":2.4,"hi":6.3},{"b":"Terminal Bench","n":25,"cov":64.0,"diff":-5.7,"lo":28.0,"hi":8.0},{"b":"BBH","n":22,"cov":72.7,"diff":-10.3,"lo":27.3,"hi":0.0},{"b":"SimpleQA Verified","n":18,"cov":77.8,"diff":-1.8,"lo":11.1,"hi":11.1},{"b":"MATH level 5","n":15,"cov":100.0,"diff":-0.3,"lo":0.0,"hi":0.0},{"b":"MMLU","n":11,"cov":90.9,"diff":-6.6,"lo":9.1,"hi":0.0},{"b":"OpenBookQA","n":11,"cov":81.8,"diff":4.8,"lo":9.1,"hi":9.1},{"b":"FrontierMath-Tier-4-v2-Private","n":8,"cov":75.0,"diff":13.2,"lo":0.0,"hi":25.0},{"b":"GSM8K","n":5,"cov":100.0,"diff":0.7,"lo":0.0,"hi":0.0},{"b":"PIQA","n":5,"cov":40.0,"diff":7.2,"lo":0.0,"hi":60.0},{"b":"Winogrande","n":5,"cov":40.0,"diff":-14.1,"lo":60.0,"hi":0.0},{"b":"FrontierMath-Tiers-1-3-v2-Private","n":4,"cov":75.0,"diff":8.2,"lo":0.0,"hi":25.0},{"b":"ARC AI2","n":3,"cov":100.0,"diff":9.8,"lo":0.0,"hi":0.0},{"b":"HellaSwag","n":3,"cov":66.7,"diff":-11.1,"lo":33.3,"hi":0.0},{"b":"Cybench","n":1,"cov":100.0,"diff":-12.1,"lo":0.0,"hi":0.0},{"b":"FrontierMath-2025-02-28-Private","n":1,"cov":100.0,"diff":4.8,"lo":0.0,"hi":0.0},{"b":"FrontierMath-Tier-4-2025-07-01-Private","n":1,"cov":100.0,"diff":8.0,"lo":0.0,"hi":0.0}]}}</script>
<script>
(function () {
  var boot = function () {
    var dataEl = document.getElementById('eci-data');
    if (!dataEl) return;
    var D;
    try {
      D = JSON.parse(dataEl.textContent);
    } catch (e) {
      return;
    }
    var tip = document.getElementById('eci-tip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'eci-tip';
      tip.className = 'eci-tip';
      tip.setAttribute('role', 'status');
      tip.setAttribute('aria-live', 'polite');
      document.body.appendChild(tip);
    }
    function esc(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function sgn(v, nd) {
      var n = Number(v);
      return (n >= 0 ? '+' : '-') + Math.abs(n).toFixed(nd == null ? 1 : nd);
    }
    function showTip(ev, title, body) {
      tip.innerHTML = '<strong>' + esc(title) + '</strong><div class="eci-tip-sub">' + body + '</div>';
      tip.classList.add('show');
      var pad = 12;
      var x = (ev.clientX || (ev.target && ev.target.getBoundingClientRect().left) || 100) + 14;
      var y = (ev.clientY || (ev.target && ev.target.getBoundingClientRect().top) || 100) - 10;
      var w = tip.offsetWidth || 240;
      var h = tip.offsetHeight || 70;
      if (x + w > window.innerWidth - pad) x = Math.max(pad, x - w - 26);
      if (y + h > window.innerHeight - pad) y = Math.max(pad, window.innerHeight - h - pad);
      if (y < pad) y = pad;
      tip.style.left = x + 'px';
      tip.style.top = y + 'px';
    }
    function hideTip() {
      tip.classList.remove('show');
    }
    function wireTips(root) {
      root.querySelectorAll('[data-tip-title]').forEach(function (el) {
        el.addEventListener('mouseenter', function (e) {
          showTip(e, el.getAttribute('data-tip-title'), el.getAttribute('data-tip-body') || '');
        });
        el.addEventListener('mousemove', function (e) {
          showTip(e, el.getAttribute('data-tip-title'), el.getAttribute('data-tip-body') || '');
        });
        el.addEventListener('mouseleave', hideTip);
        el.addEventListener('focus', function (e) {
          showTip(e, el.getAttribute('data-tip-title'), el.getAttribute('data-tip-body') || '');
        });
        el.addEventListener('blur', hideTip);
      });
    }
    function wireTableFilter(barId, bodyId, attr) {
      var bar = document.getElementById(barId);
      var body = document.getElementById(bodyId);
      if (!bar || !body) return;
      bar.querySelectorAll('button[data-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-filter');
          bar.querySelectorAll('button').forEach(function (b) {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          body.querySelectorAll('tr').forEach(function (tr) {
            if (v === 'all') {
              tr.hidden = false;
            } else {
              var tags = (tr.getAttribute(attr) || '').split(/\s+/);
              tr.hidden = tags.indexOf(v) === -1;
            }
          });
        });
      });
    }
    wireTableFilter('tbl1-filter', 'tbl1-body', 'data-status');
    wireTableFilter('tbl4-filter', 'tbl4-body', 'data-verdict');
    /* ===== FIG 1: Perplexity Projection & Headroom Explorer ===== */
    (function () {
      var root = document.getElementById('fig1-root');
      if (!root) return;
      var d = D.fig1;
      var mode = 'both';
      var lppl = 0.732;
      root.innerHTML =
        '<div class="eci-toolbar">' +
          '<div class="eci-pill-group"><span class="eci-tlabel">Series</span>' +
            [['both', 'Flagships + lowest/base'], ['flag', 'Flagships (7)'], ['min', 'Lowest/base (12)'], ['max', 'Highest/base (12)'], ['all', 'Compare all']].map(function (it) {
              return '<button type="button" class="eci-pill' + (mode === it[0] ? ' active' : '') + '" data-mode="' + it[0] + '">' + it[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="eci-slider-wrap"><span class="eci-tlabel">Log-perplexity</span>' +
            '<input type="range" class="eci-slider" id="fig1-lppl" min="0.700" max="0.820" step="0.002" value="0.732">' +
            '<span class="eci-mono" id="fig1-lppl-val" style="font-size:12px;font-weight:600">0.732</span>' +
            '<button type="button" class="eci-pill" id="fig1-reset">Reset 0.732</button>' +
          '</div>' +
        '</div>' +
        '<div id="fig1-readout" class="eci-readout"></div>' +
        '<div id="fig1-headroom" class="eci-headroom"></div>' +
        '<div id="fig1-chart" class="chart-scroll"></div>';
      function headroomAt(eci) {
        var c = Math.max(160, Math.min(210, Math.round(eci)));
        return d.headroom[String(c)] || d.headroom['210'];
      }
      function render() {
        root.querySelectorAll('button[data-mode]').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-mode') === mode);
        });
        var valEl = document.getElementById('fig1-lppl-val');
        if (valEl) valEl.textContent = lppl.toFixed(3);
        var W = 720, H = 395, ml = 54, mr = 142, mt = 18, mb = 50;
        var X = function (v) { return ml + (v - 1.00) / (0.695 - 1.00) * (W - ml - mr); };
        var Y = function (v) { return H - mb - (v - 100) / (215 - 100) * (H - mt - mb); };
        var fitF = d.fits.flagships;
        var fitMin = d.fits.all_min;
        var fitMax = d.fits.all_max;
        var pF = fitF.a + fitF.b * lppl;
        var pMin = fitMin.a + fitMin.b * lppl;
        var pMax = fitMax.a + fitMax.b * lppl;
        var activeEci = mode === 'min' ? pMin : (mode === 'max' ? pMax : pF);
        var hr = headroomAt(activeEci);
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Log-perplexity against ECI">'];
        [100, 120, 140, 160, 180, 200].forEach(function (t) {
          svg.push('<line class="grid" x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/>');
          svg.push('<text class="tick" x="' + (ml - 8) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + t + '</text>');
        });
        [1.00, 0.95, 0.90, 0.85, 0.80, 0.75, 0.70].forEach(function (t) {
          svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - mb) + '"/>');
          svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle">' + t.toFixed(2) + '</text>');
        });
        svg.push('<rect class="shade" x="' + ml + '" y="' + mt + '" width="' + (W - ml - mr) + '" height="' + (Y(180) - mt).toFixed(1) + '" opacity="0.55"/>');
        svg.push('<text class="lab2" x="' + (ml + 6) + '" y="' + (mt + 13) + '">ECI above 180: CL-bench midpoint (180.3)</text>');
        svg.push('<line class="axis" x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '"/>');
        svg.push('<text class="axt" x="' + ((ml + W - mr) / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle">Base-model log-perplexity (lower is further right)</text>');
        svg.push('<text class="axt" transform="translate(15 ' + ((mt + H - mb) / 2).toFixed(1) + ') rotate(-90)" text-anchor="middle">ECI, our refit</text>');
        var xl = X(lppl);
        svg.push('<line class="ref" x1="' + xl.toFixed(1) + '" x2="' + xl.toFixed(1) + '" y1="' + mt + '" y2="' + (H - mb) + '"/>');
        svg.push('<text class="lab2" x="' + (xl - 6).toFixed(1) + '" y="' + (H - mb - 6) + '" text-anchor="end">slider: ' + lppl.toFixed(3) + '</text>');
        function drawFit(cls, fit) {
          svg.push('<line class="' + cls + '" x1="' + X(fit.xmax).toFixed(1) + '" x2="' + X(fit.xmin).toFixed(1) + '" y1="' + Y(fit.a + fit.b * fit.xmax).toFixed(1) + '" y2="' + Y(fit.a + fit.b * fit.xmin).toFixed(1) + '"/>');
          if (lppl < fit.xmin) {
            svg.push('<line class="' + cls + ' proj" x1="' + X(fit.xmin).toFixed(1) + '" x2="' + xl.toFixed(1) + '" y1="' + Y(fit.a + fit.b * fit.xmin).toFixed(1) + '" y2="' + Y(fit.a + fit.b * lppl).toFixed(1) + '"/>');
          }
        }
        if (mode === 'min' || mode === 'both' || mode === 'all') drawFit('ln2', fitMin);
        if (mode === 'max' || mode === 'all') drawFit('ln3', fitMax);
        if (mode === 'flag' || mode === 'both' || mode === 'all') {
          drawFit('ln1', fitF);
          if (Math.abs(lppl - 0.732) < 0.002) {
            var x0732 = X(0.732);
            svg.push('<line class="band1" x1="' + (x0732 - 7).toFixed(1) + '" x2="' + (x0732 - 7).toFixed(1) + '" y1="' + Y(d.band_post[0]).toFixed(1) + '" y2="' + Y(d.band_post[1]).toFixed(1) + '" data-tip-title="Posterior draws (5–95%)" data-tip-body="' + d.band_post[0].toFixed(1) + ' to ' + d.band_post[1].toFixed(1) + ' ECI across sampler draws."/>');
            svg.push('<line class="band0" x1="' + (x0732 + 7).toFixed(1) + '" x2="' + (x0732 + 7).toFixed(1) + '" y1="' + Y(d.band_bsel[0]).toFixed(1) + '" y2="' + Y(d.band_bsel[1]).toFixed(1) + '" data-tip-title="82 benchmark subsets (5–95%)" data-tip-body="' + d.band_bsel[0].toFixed(1) + ' to ' + d.band_bsel[1].toFixed(1) + ' ECI across leave-out/random subsets."/>');
          }
        }
        if (mode === 'min' || mode === 'both' || mode === 'all') {
          d.min_pts.forEach(function (p) {
            if (p.inFlag && (mode === 'both' || mode === 'all')) return;
            var cx = X(p.l), cy = Y(p.e);
            svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(p.m) + '" data-tip-body="Base: ' + esc(p.b) + ' · Log-perp ' + p.l.toFixed(3) + ' · ECI ' + p.e.toFixed(2) + '"><rect class="m2" x="' + (cx - 4.2).toFixed(1) + '" y="' + (cy - 4.2).toFixed(1) + '" width="8.4" height="8.4" rx="1.5"/><circle class="hit" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="11"/></g>');
          });
          svg.push('<g class="pt" tabindex="0" data-tip-title="Lowest/base projection" data-tip-body="At ' + lppl.toFixed(3) + ': ECI ' + pMin.toFixed(1) + ' (resid SD ' + fitMin.sd.toFixed(2) + ')"><rect class="m2 open" x="' + (xl - 5).toFixed(1) + '" y="' + (Y(pMin) - 5).toFixed(1) + '" width="10" height="10" rx="1.5"/><circle class="hit" cx="' + xl.toFixed(1) + '" cy="' + Y(pMin).toFixed(1) + '" r="11"/></g>');
          svg.push('<text class="lab" x="' + (xl + 12).toFixed(1) + '" y="' + (Y(pMin) + 4).toFixed(1) + '">' + pMin.toFixed(1) + ' (lowest/base)</text>');
        }
        if (mode === 'max' || mode === 'all') {
          d.max_pts.forEach(function (p) {
            var cx = X(p.l), cy = Y(p.e);
            svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(p.m) + '" data-tip-body="Base: ' + esc(p.b) + ' · Log-perp ' + p.l.toFixed(3) + ' · ECI ' + p.e.toFixed(2) + '"><path class="m3" d="M' + cx.toFixed(1) + ',' + (cy - 5).toFixed(1) + 'l5,9h-10z"/><circle class="hit" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="11"/></g>');
          });
          svg.push('<g class="pt" tabindex="0" data-tip-title="Highest/base projection" data-tip-body="At ' + lppl.toFixed(3) + ': ECI ' + pMax.toFixed(1) + ' (resid SD ' + fitMax.sd.toFixed(2) + ')"><circle class="m3 open" cx="' + xl.toFixed(1) + '" cy="' + Y(pMax).toFixed(1) + '" r="5"/><circle class="hit" cx="' + xl.toFixed(1) + '" cy="' + Y(pMax).toFixed(1) + '" r="11"/></g>');
          svg.push('<text class="lab" x="' + (xl + 12).toFixed(1) + '" y="' + (Y(pMax) - (mode === 'all' ? 10 : 0)).toFixed(1) + '">' + pMax.toFixed(1) + ' (highest/base)</text>');
        }
        if (mode === 'flag' || mode === 'both' || mode === 'all') {
          d.flagships.forEach(function (p) {
            var cx = X(p.l), cy = Y(p.e);
            svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(p.m) + '" data-tip-body="Base: ' + esc(p.b) + ' · Log-perp ' + p.l.toFixed(3) + ' · ECI ' + p.e.toFixed(2) + '"><circle class="m1" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.8"/><circle class="hit" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="11"/></g>');
          });
          svg.push('<g class="pt" tabindex="0" data-tip-title="Flagship projection" data-tip-body="At ' + lppl.toFixed(3) + ': ECI ' + pF.toFixed(1) + ' (resid SD ' + fitF.sd.toFixed(2) + ')"><circle class="m1 open" cx="' + xl.toFixed(1) + '" cy="' + Y(pF).toFixed(1) + '" r="5.5"/><circle class="hit" cx="' + xl.toFixed(1) + '" cy="' + Y(pF).toFixed(1) + '" r="11"/></g>');
          svg.push('<text class="lab" x="' + (xl + 12).toFixed(1) + '" y="' + (Y(pF) + 4).toFixed(1) + '">' + pF.toFixed(1) + ' (flagships)</text>');
        }
        var g45 = d.min_pts.filter(function (p) { return p.m === 'GPT-4.5'; })[0];
        if (g45 && (mode === 'min' || mode === 'both' || mode === 'all')) {
          svg.push('<text class="lab2" x="' + (X(g45.l) + 8).toFixed(1) + '" y="' + (Y(g45.e) + 14).toFixed(1) + '">GPT-4.5 (~' + d.gpt45_gap.toFixed(0) + ' below line)</text>');
        }
        svg.push('</svg>');
        var activeSd = mode === 'min' ? fitMin.sd : (mode === 'max' ? fitMax.sd : fitF.sd);
        var pct90 = (hr[0] / 57 * 100).toFixed(0);
        var pct80 = (hr[1] / 57 * 100).toFixed(0);
        var roEl = document.getElementById('fig1-readout');
        var hrEl = document.getElementById('fig1-headroom');
        var chEl = document.getElementById('fig1-chart');
        if (roEl) {
          roEl.innerHTML =
            '<div class="eci-stat"><span class="eci-stat-l">Projected ECI</span><span class="eci-stat-v">' + activeEci.toFixed(1) + '</span><span class="eci-stat-s">Resid SD ' + activeSd.toFixed(2) + ' pts</span></div>' +
            '<div class="eci-stat"><span class="eci-stat-l">Benchmarks &lt; 90%</span><span class="eci-stat-v">' + hr[0] + ' / 57</span><span class="eci-stat-s">' + (57 - hr[0]) + ' above 90% ceiling</span></div>' +
            '<div class="eci-stat"><span class="eci-stat-l">Benchmarks &lt; 80%</span><span class="eci-stat-v">' + hr[1] + ' / 57</span><span class="eci-stat-s">' + hr[2] + ' remain below 50%</span></div>';
        }
        if (hrEl) {
          hrEl.innerHTML =
            '<div class="eci-hr-top"><span><strong>Benchmark headroom at ECI ' + activeEci.toFixed(0) + '</strong></span><span class="eci-mono">' + hr[0] + ' below 90% · ' + hr[1] + ' below 80%</span></div>' +
            '<div class="eci-hr-track"><div class="eci-hr-lt90" style="width:' + pct90 + '%"></div><div class="eci-hr-lt80" style="width:' + pct80 + '%"></div></div>';
        }
        if (chEl) chEl.innerHTML = svg.join('');
        wireTips(root);
      }
      root.querySelectorAll('button[data-mode]').forEach(function (b) {
        b.addEventListener('click', function () { mode = b.getAttribute('data-mode'); render(); });
      });
      var sl = document.getElementById('fig1-lppl');
      if (sl) sl.addEventListener('input', function () { lppl = parseFloat(sl.value); render(); });
      var rs = document.getElementById('fig1-reset');
      if (rs) rs.addEventListener('click', function () { lppl = 0.732; if (sl) sl.value = '0.732'; render(); });
      render();
    })();
    /* ===== FIG 2: Multi-Model Residual Checks (F0, F2, G3, H1) ===== */
    (function () {
      var root = document.getElementById('fig2-root');
      if (!root) return;
      var d = D.fig2;
      var curModel = 'F0';
      var showAll7 = false;
      function jitter(i) { return (((i * 0.6180339887) % 1.0) * 2 - 1); }
      function render() {
        var mod = d.models[curModel];
        var keys = showAll7 ? d.order : ['T2', 'T1', 'T5', 'T3'];
        var W = 720, ml = 174, mr = 176, mt = 14, rh = 56, H = mt + rh * keys.length + 46;
        var allZ = [];
        keys.forEach(function (k) {
          allZ.push(mod.checks[k].z);
          allZ.push(mod.checks[k].z_max);
        });
        var xMax = Math.max(18, Math.ceil(Math.max.apply(null, allZ) / 5) * 5 + 2);
        var xMin = -4;
        var X = function (v) { return ml + (v - xMin) / (xMax - xMin) * (W - ml - mr); };
        var yb = mt + rh * keys.length;
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Residual checks against model-true replicates">'];
        var step = xMax > 25 ? 10 : 5;
        for (var t = 0; t <= xMax; t += step) {
          svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + yb + '"/>');
          svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (yb + 16) + '" text-anchor="middle">' + t + '</text>');
        }
        svg.push('<line class="axis" x1="' + ml + '" x2="' + (W - mr) + '" y1="' + yb + '" y2="' + yb + '"/>');
        svg.push('<text class="axt" x="' + ((ml + W - mr) / 2).toFixed(1) + '" y="' + (yb + 36) + '" text-anchor="middle">Standard deviations from the mean of that model\'s converged replicates</text>');
        keys.forEach(function (k, idx) {
          var c = mod.checks[k];
          var yc = mt + rh * idx + rh / 2;
          if (idx) svg.push('<line class="rowrule" x1="8" x2="' + (W - 8) + '" y1="' + (mt + rh * idx) + '" y2="' + (mt + rh * idx) + '"/>');
          svg.push('<text class="lab" x="8" y="' + (yc + 4).toFixed(1) + '">' + esc(d.names[k]) + '</text>');
          c.z_reps.forEach(function (zv, j) {
            svg.push('<circle class="rep" cx="' + X(zv).toFixed(1) + '" cy="' + (yc + jitter(j) * 11).toFixed(1) + '" r="2.3"/>');
          });
          var zo = c.z;
          var fail = c.p < 0.01;
          var col = fail ? 'var(--bad)' : (c.p < 0.05 ? 'var(--warn)' : 'var(--ok)');
          var tipBody = 'Observed: ' + c.obs.toFixed(3) + ' (' + sgn(zo, 1) + ' SD) · Replicate 90%: ' + c.eti90[0].toFixed(3) + '–' + c.eti90[1].toFixed(3) + ' · Adjusted p: ' + c.p.toFixed(4) + ' · ' + esc(d.power[k]);
          svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(d.names[k]) + ' (' + curModel + ')" data-tip-body="' + tipBody + '">');
          svg.push('<circle cx="' + X(zo).toFixed(1) + '" cy="' + yc.toFixed(1) + '" r="6.2" style="fill:' + col + ';stroke:var(--bg);stroke-width:1.8"/>');
          svg.push('<circle class="hit" cx="' + X(zo).toFixed(1) + '" cy="' + yc.toFixed(1) + '" r="13"/></g>');
          var pStr = c.p.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
          var pillTxt = (fail ? 'FAIL ' : (c.p < 0.05 ? 'EDGE ' : 'PASS ')) + sgn(zo, 1) + ' SD · p=' + pStr;
          svg.push('<text class="lab" x="' + (W - mr + 10) + '" y="' + (yc + 4).toFixed(1) + '" style="fill:' + col + '">' + pillTxt + '</text>');
        });
        svg.push('</svg>');
        root.innerHTML =
          '<div class="eci-toolbar">' +
            '<div class="eci-pill-group"><span class="eci-tlabel">Model</span>' +
              ['F0', 'F2', 'G3', 'H1'].map(function (m) {
                return '<button type="button" class="eci-pill' + (curModel === m ? ' active' : '') + '" data-m="' + m + '">' + d.models[m].label + '</button>';
              }).join('') +
            '</div>' +
            '<div class="eci-pill-group"><span class="eci-tlabel">Checks</span>' +
              '<button type="button" class="eci-pill' + (!showAll7 ? ' active' : '') + '" data-all="0">Key 4</button>' +
              '<button type="button" class="eci-pill' + (showAll7 ? ' active' : '') + '" data-all="1">All 7</button>' +
            '</div>' +
          '</div>' +
          '<div class="eci-duel-bar"><strong>' + esc(mod.conv) + '.</strong> ' + esc(mod.note) + '</div>' +
          '<div class="chart-scroll">' + svg.join('') + '</div>';
        root.querySelectorAll('button[data-m]').forEach(function (b) {
          b.addEventListener('click', function () { curModel = b.getAttribute('data-m'); render(); });
        });
        root.querySelectorAll('button[data-all]').forEach(function (b) {
          b.addEventListener('click', function () { showAll7 = b.getAttribute('data-all') === '1'; render(); });
        });
        wireTips(root);
      }
      render();
    })();
    /* ===== FIG 3: Misfit Workbench (Clusters / Lab offsets / S-curves) ===== */
    (function () {
      var root = document.getElementById('fig3-root');
      if (!root) return;
      var d = D.fig3;
      var tab = 'clusters';
      var clFilter = 'All';
      var labFilter = 'All';
      var curveIdx = 0;
      function renderClusters() {
        var list = d.topPairs.filter(function (p) { return clFilter === 'All' || p.cl === clFilter; }).slice(0, 12);
        var W = 720, ml = 264, mr = 100, mt = 14, rh = 27, H = mt + rh * list.length + 38;
        var maxQ = Math.max(30, d.topPairs[0].q);
        var X = function (q) { return ml + Math.min(q, maxQ) / maxQ * (W - ml - mr); };
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Top correlated benchmark pairs">'];
        [0, 20, 40, 60, 80].forEach(function (t) {
          if (t <= maxQ + 5) {
            svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 34) + '"/>');
            svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - 18) + '" text-anchor="middle">' + t + '</text>');
          }
        });
        svg.push('<line class="refd" x1="' + X(25.06).toFixed(1) + '" x2="' + X(25.06).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 34) + '"/>');
        svg.push('<text class="lab2" x="' + (X(25.06) + 4).toFixed(1) + '" y="' + (mt + 10) + '">99th rep max (25.1)</text>');
        list.forEach(function (p, i) {
          var y = mt + i * rh;
          var label = (p.a.replace(/-v2-Private|2024-2025/g, '').trim() + ' x ' + p.b.replace(/-v2-Private|2024-2025/g, '').trim());
          if (label.length > 38) label = label.slice(0, 36) + '...';
          var col = p.q > 25.06 ? 'var(--bad)' : 'var(--c1)';
          var bw = Math.max(3, X(p.q) - ml);
          svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(p.a + ' x ' + p.b) + '" data-tip-body="Cluster: ' + esc(p.cl) + ' · n=' + p.n + ' shared models · r=' + sgn(p.r, 3) + ' (rep mean ' + sgn(p.rNull, 3) + ') · q=' + p.q.toFixed(1) + '">');
          svg.push('<text class="lab" x="' + (ml - 8) + '" y="' + (y + 16) + '" text-anchor="end">' + esc(label) + '</text>');
          svg.push('<rect x="' + ml + '" y="' + (y + 5) + '" width="' + bw.toFixed(1) + '" height="14" rx="2" style="fill:' + col + '"/>');
          svg.push('<text class="tick" x="' + (ml + bw + 6).toFixed(1) + '" y="' + (y + 16) + '">' + p.q.toFixed(1) + ' (r=' + sgn(p.r, 2) + ')</text>');
          svg.push('<rect class="hit" x="0" y="' + y + '" width="' + W + '" height="' + rh + '"/></g>');
        });
        svg.push('<text class="axt" x="' + ((ml + W - mr) / 2).toFixed(1) + '" y="' + (H - 3) + '" text-anchor="middle">Pair statistic q (5% independence threshold = 3.84)</text>');
        svg.push('</svg>');
        var hst = d.hist;
        var hW = 720, hH = 122, hml = 54, hmr = 24, hmt = 20, hmb = 30;
        var hMax = Math.max(Math.max.apply(null, hst.obs), Math.max.apply(null, hst.null));
        var hX = function (v) { return hml + (v + 1) / 2 * (hW - hml - hmr); };
        var hY = function (v) { return hH - hmb - (v / hMax) * (hH - hmt - hmb); };
        var hSvg = ['<svg class="eci-svg" viewBox="0 0 ' + hW + ' ' + hH + '" role="img" aria-label="Distribution of pairwise residual correlations">'];
        hSvg.push('<text class="ptitle" x="' + hml + '" y="13">Distribution across all 445 benchmark pairs: real data (blue) vs. model-true replicates (grey)</text>');
        [-1, -0.5, 0, 0.5, 1].forEach(function (t) {
          hSvg.push('<line class="grid" x1="' + hX(t).toFixed(1) + '" x2="' + hX(t).toFixed(1) + '" y1="' + hmt + '" y2="' + (hH - hmb) + '"/>');
          hSvg.push('<text class="tick" x="' + hX(t).toFixed(1) + '" y="' + (hH - hmb + 13) + '" text-anchor="middle">' + t.toFixed(1) + '</text>');
        });
        var nPts = hst.edges.slice(0, -1).map(function (e, idx) {
          var mid = (e + hst.edges[idx + 1]) / 2;
          return hX(mid).toFixed(1) + ',' + hY(hst.null[idx]).toFixed(1);
        });
        hSvg.push('<polygon points="' + hX(-1).toFixed(1) + ',' + (hH - hmb) + ' ' + nPts.join(' ') + ' ' + hX(1).toFixed(1) + ',' + (hH - hmb) + '" fill="var(--rep)" opacity="0.45"/>');
        var oPts = hst.edges.slice(0, -1).map(function (e, idx) {
          var mid = (e + hst.edges[idx + 1]) / 2;
          return hX(mid).toFixed(1) + ',' + hY(hst.obs[idx]).toFixed(1);
        }).join(' ');
        hSvg.push('<polyline class="ln1" points="' + oPts + '"/>');
        hSvg.push('<text class="axt" x="' + ((hml + hW - hmr) / 2).toFixed(1) + '" y="' + (hH - 3) + '" text-anchor="middle">Pairwise residual correlation (r)</text>');
        hSvg.push('</svg>');
        var filterBar = '<div class="eci-pill-group"><span class="eci-tlabel">Cluster</span>' +
          ['All', 'Math & reasoning', 'Abstract reasoning', 'Classic cluster'].map(function (c) {
            return '<button type="button" class="eci-pill' + (clFilter === c ? ' active' : '') + '" data-cl="' + esc(c) + '">' + esc(c) + '</button>';
          }).join('') + '</div>';
        return { bar: filterBar, html: '<div class="eci-duel-bar"><strong>' + d.shareGt384 + '% of ' + d.nPairs + ' pairs exceed q = 3.84</strong> (median q = ' + d.medQ + ' vs ~0.45 expected). Real correlations spread far wider into heavy tails than model-true replicates.</div><div class="chart-scroll">' + svg.join('') + hSvg.join('') + '</div>' };
      }
      function renderLabs() {
        var labs = ['All', 'Anthropic', 'OpenAI', 'Google DeepMind', 'Alibaba', 'Meta', 'Microsoft'];
        var list = d.cells.filter(function (c) { return labFilter === 'All' || c.org === labFilter; }).slice(0, 14);
        var W = 720, ml = 250, mr = 66, mt = 14, rh = 25, H = mt + rh * list.length + 38;
        var X = function (v) { return ml + (v + 5.8) / 11.6 * (W - ml - mr); };
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Developer by benchmark residual t-statistics">'];
        [-4, -2, 0, 2, 4].forEach(function (t) {
          svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 34) + '"/>');
          svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - 18) + '" text-anchor="middle">' + sgn(t, 0) + '</text>');
        });
        svg.push('<line class="axis" x1="' + X(0).toFixed(1) + '" x2="' + X(0).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 34) + '"/>');
        [-d.tThresh, d.tThresh].forEach(function (th) {
          svg.push('<line class="refd" x1="' + X(th).toFixed(1) + '" x2="' + X(th).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 34) + '"/>');
        });
        list.forEach(function (c, i) {
          var y = mt + i * rh;
          var x0 = X(0), x1 = X(c.t);
          var left = Math.min(x0, x1), bw = Math.max(2, Math.abs(x1 - x0));
          var col = Math.abs(c.t) > d.tThresh ? 'var(--bad)' : (c.t >= 0 ? 'var(--c1)' : 'var(--c2)');
          var lbl = c.org + ' on ' + c.b.replace(/-v2-Private|2024-2025/g, '').trim();
          if (lbl.length > 36) lbl = lbl.slice(0, 34) + '...';
          svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(c.org + ' on ' + c.b) + '" data-tip-body="n=' + c.n + ' scores · Residual t=' + sgn(c.t, 2) + ' (model-true rep example t=' + sgn(c.tn, 2) + ') · Threshold |t|>' + d.tThresh + '">');
          svg.push('<text class="lab" x="' + (ml - 8) + '" y="' + (y + 15) + '" text-anchor="end">' + esc(lbl) + '</text>');
          svg.push('<rect x="' + left.toFixed(1) + '" y="' + (y + 5) + '" width="' + bw.toFixed(1) + '" height="13" rx="2" style="fill:' + col + '"/>');
          svg.push('<text class="tick" x="' + (c.t >= 0 ? x1 + 5 : x1 - 5).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="' + (c.t >= 0 ? 'start' : 'end') + '">' + sgn(c.t, 2) + '</text>');
          svg.push('<rect class="hit" x="0" y="' + y + '" width="' + W + '" height="' + rh + '"/></g>');
        });
        svg.push('<text class="axt" x="' + ((ml + W - mr) / 2).toFixed(1) + '" y="' + (H - 3) + '" text-anchor="middle">Standardised lab-by-benchmark residual t (dashed = ±' + d.tThresh + ' gate)</text>');
        svg.push('</svg>');
        var filterBar = '<div class="eci-pill-group"><span class="eci-tlabel">Lab</span>' +
          labs.map(function (lb) {
            return '<button type="button" class="eci-pill' + (labFilter === lb ? ' active' : '') + '" data-lab="' + esc(lb) + '">' + esc(lb) + '</button>';
          }).join('') + '</div>';
        return { bar: filterBar, html: '<div class="eci-duel-bar"><strong>15.7% of 185 developer cells sit past |t| = 2.</strong> Largest offset: Anthropic on GPQA diamond (t = -4.45), which attenuates when 149 Epoch GPQA cells are swapped for crosswalk-independent Every Eval Ever scores.</div><div class="chart-scroll">' + svg.join('') + '</div>' };
      }
      function renderCurves() {
        var cv = d.curves[curveIdx];
        var W = 720, H = 330, ml = 54, mr = 24, mt = 18, mb = 44;
        var gMin = cv.grid[0], gMax = cv.grid[cv.grid.length - 1];
        var X = function (v) { return ml + (v - gMin) / (gMax - gMin) * (W - ml - mr); };
        var Y = function (v) { return H - mb - v * (H - mt - mb); };
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Observed scores against fitted curve for ' + esc(cv.b) + '">'];
        [0, 0.25, 0.5, 0.75, 1.0].forEach(function (t) {
          svg.push('<line class="grid" x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/>');
          svg.push('<text class="tick" x="' + (ml - 8) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + Math.round(t * 100) + '%</text>');
        });
        [-3, -2, -1, 0, 1, 2, 3].forEach(function (t) {
          if (t >= gMin && t <= gMax) {
            svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - mb) + '"/>');
            svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - mb + 16) + '" text-anchor="middle">' + t + '</text>');
          }
        });
        var polyBand = cv.grid.map(function (gx, i) { return X(gx).toFixed(1) + ',' + Y(cv.q95[i]).toFixed(1); }).concat(cv.grid.slice().reverse().map(function (gx, i) { return X(gx).toFixed(1) + ',' + Y(cv.q05[cv.grid.length - 1 - i]).toFixed(1); })).join(' ');
        svg.push('<polygon points="' + polyBand + '" fill="var(--c1)" opacity="0.16"/>');
        var polyMed = cv.grid.map(function (gx, i) { return X(gx).toFixed(1) + ',' + Y(cv.q50[i]).toFixed(1); }).join(' ');
        svg.push('<polyline class="ln1" points="' + polyMed + '"/>');
        cv.pts.forEach(function (p) {
          var cx = X(p[0]), cy = Y(p[1]);
          svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(p[2]) + '" data-tip-body="Latent capability ' + sgn(p[0], 2) + ' · Score ' + (p[1] * 100).toFixed(1) + '%"><circle class="m2" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3.4" opacity="0.88"/><circle class="hit" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="8"/></g>');
        });
        svg.push('<text class="axt" x="' + ((ml + W - mr) / 2).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">Raw capability (shaded = fitted model 90% band; dots = real models)</text>');
        svg.push('<text class="axt" transform="translate(15 ' + ((mt + H - mb) / 2).toFixed(1) + ') rotate(-90)" text-anchor="middle">Observed score</text>');
        svg.push('</svg>');
        var filterBar = '<div class="eci-pill-group"><span class="eci-tlabel">Benchmark</span>' +
          d.curves.map(function (c, i) {
            return '<button type="button" class="eci-pill' + (curveIdx === i ? ' active' : '') + '" data-cv="' + i + '">' + esc(c.b.replace(' 2024-2025', '')) + ' (Qb ' + c.Qb.toFixed(1) + ')</button>';
          }).join('') + '</div>';
        return { bar: filterBar, html: '<div class="eci-duel-bar"><strong>' + esc(cv.b) + ' (shape Qb = ' + cv.Qb.toFixed(1) + ' vs 13.8 threshold):</strong> Real scores systematically bend above or below Epoch\'s single logistic S-curve across capability quartiles.</div><div class="chart-scroll">' + svg.join('') + '</div>' };
      }
      function render() {
        var view = tab === 'clusters' ? renderClusters() : (tab === 'labs' ? renderLabs() : renderCurves());
        root.innerHTML =
          '<div class="eci-toolbar">' +
            '<div class="eci-pill-group"><span class="eci-tlabel">Inspect</span>' +
              [['clusters', '1 · Correlated clusters'], ['labs', '2 · Lab offsets'], ['curves', '3 · Broken S-curves']].map(function (it) {
                return '<button type="button" class="eci-pill' + (tab === it[0] ? ' active' : '') + '" data-tab="' + it[0] + '">' + it[1] + '</button>';
              }).join('') +
            '</div>' +
            view.bar +
          '</div>' + view.html;
        root.querySelectorAll('button[data-tab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-tab'); render(); }); });
        root.querySelectorAll('button[data-cl]').forEach(function (b) { b.addEventListener('click', function () { clFilter = b.getAttribute('data-cl'); render(); }); });
        root.querySelectorAll('button[data-lab]').forEach(function (b) { b.addEventListener('click', function () { labFilter = b.getAttribute('data-lab'); render(); }); });
        root.querySelectorAll('button[data-cv]').forEach(function (b) { b.addEventListener('click', function () { curveIdx = parseInt(b.getAttribute('data-cv'), 10); render(); }); });
        wireTips(root);
      }
      render();
    })();
    /* ===== FIG 4: Prior Sensitivity Explorer (254 Models) ===== */
    (function () {
      var root = document.getElementById('fig4-root');
      if (!root) return;
      var d = D.fig4;
      var arm = 'both';
      var metric = 'pts';
      var tier = 'all';
      var query = '';
      var armNames = { P8: 'Normal P8', P9: 'Hierarchical P9', PR: 'Reference PR', P7: 'Noise control P7' };
      root.innerHTML =
        '<div class="eci-toolbar">' +
          '<div class="eci-pill-group"><span class="eci-tlabel">Prior</span>' +
            [['both', 'P8 + P9'], ['P8', 'Normal P8'], ['P9', 'Hierarchical P9'], ['PR', 'Reference PR'], ['P7', 'Noise P7']].map(function (it) {
              return '<button type="button" class="eci-pill' + (arm === it[0] ? ' active' : '') + '" data-arm="' + it[0] + '">' + it[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="eci-pill-group"><span class="eci-tlabel">Y-axis</span>' +
            '<button type="button" class="eci-pill active" data-met="pts">ECI pts</button>' +
            '<button type="button" class="eci-pill" data-met="rel">Share of 90% width</button>' +
          '</div>' +
          '<div class="eci-pill-group">' +
            [['all', 'All'], ['low', '<100'], ['front', 'Frontier']].map(function (it) {
              return '<button type="button" class="eci-pill' + (tier === it[0] ? ' active' : '') + '" data-tr="' + it[0] + '">' + it[1] + '</button>';
            }).join('') +
            '<input type="search" id="fig4-q" class="eci-input" placeholder="Search 254 models..." value="">' +
          '</div>' +
        '</div>' +
        '<div id="fig4-status" class="eci-duel-bar"></div>' +
        '<div id="fig4-chart" class="chart-scroll"></div>';
      function render() {
        root.querySelectorAll('button[data-arm]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-arm') === arm); });
        root.querySelectorAll('button[data-met]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-met') === metric); });
        root.querySelectorAll('button[data-tr]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tr') === tier); });
        var W = 740, H = 370, mt = 28, mb = 48, l0 = 54, l1 = 478, r0 = 548, r1 = 724;
        var yMax = metric === 'pts' ? 32 : 0.78;
        var yMin = metric === 'pts' ? -6 : 0;
        var X = function (v) { return l0 + (v - 40) / 140 * (l1 - l0); };
        var Y = function (v) { return H - mb - (v - yMin) / (yMax - yMin) * (H - mt - mb); };
        var fronts = d.models.filter(function (m) { return m.f === 1; });
        var fxMin = Math.floor(Math.min.apply(null, fronts.map(function (m) { return m.e; }))) - 1;
        var fxMax = Math.ceil(Math.max.apply(null, fronts.map(function (m) { return m.e; }))) + 1;
        var fyMax = metric === 'pts' ? 2.2 : 0.28;
        var XR = function (v) { return r0 + (v - fxMin) / (fxMax - fxMin) * (r1 - r0); };
        var YR = function (v) { return H - mb - v / fyMax * (H - mt - mb); };
        var showArms = arm === 'both' ? ['P8', 'P9'] : [arm];
        var q = query.trim().toLowerCase();
        var matched = q ? d.models.filter(function (m) { return m.m.toLowerCase().indexOf(q) !== -1; }) : [];
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Prior shifts across 254 non-anchor models">'];
        svg.push('<rect class="shade" x="' + l0 + '" y="' + mt + '" width="' + (X(100) - l0).toFixed(1) + '" height="' + (H - mt - mb) + '"/>');
        svg.push('<text class="lab2" x="' + (l0 + 5) + '" y="' + (mt + 13) + '">42 models &lt; ECI 100</text>');
        var yTicks = metric === 'pts' ? [0, 10, 20, 30] : [0, 0.25, 0.50, 0.75];
        yTicks.forEach(function (t) {
          svg.push('<line class="grid" x1="' + l0 + '" x2="' + l1 + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/>');
          svg.push('<text class="tick" x="' + (l0 - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + (metric === 'pts' ? t : t.toFixed(2)) + '</text>');
        });
        [40, 80, 120, 160].forEach(function (t) {
          svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - mb + 17) + '" text-anchor="middle">' + t + '</text>');
        });
        svg.push('<line class="axis" x1="' + l0 + '" x2="' + l1 + '" y1="' + Y(0).toFixed(1) + '" y2="' + Y(0).toFixed(1) + '"/>');
        if (metric === 'rel') {
          svg.push('<line class="refd" x1="' + l0 + '" x2="' + l1 + '" y1="' + Y(0.25).toFixed(1) + '" y2="' + Y(0.25).toFixed(1) + '"/>');
          svg.push('<text class="lab2" x="' + (l1 - 4) + '" y="' + (Y(0.25) - 5).toFixed(1) + '" text-anchor="end">0.25 W fail line</text>');
        }
        svg.push('<text class="ptitle" x="' + l0 + '" y="' + (mt - 10) + '">All 254 non-anchor models</text>');
        svg.push('<text class="axt" x="' + ((l0 + l1) / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle">Baseline ECI (Epoch flat prior)</text>');
        svg.push('<text class="axt" transform="translate(14 ' + ((mt + H - mb) / 2).toFixed(1) + ') rotate(-90)" text-anchor="middle">' + (metric === 'pts' ? 'ECI shift (points)' : 'Relative shift (|shift| / 90% width)') + '</text>');
        var rTicks = metric === 'pts' ? [0, 0.5, 1.0, 1.5, 2.0] : [0, 0.05, 0.15, 0.25];
        rTicks.forEach(function (t) {
          svg.push('<line class="grid" x1="' + r0 + '" x2="' + r1 + '" y1="' + YR(t).toFixed(1) + '" y2="' + YR(t).toFixed(1) + '"/>');
          svg.push('<text class="tick" x="' + (r0 - 6) + '" y="' + (YR(t) + 4).toFixed(1) + '" text-anchor="end">' + t.toFixed(metric === 'pts' ? 1 : 2) + '</text>');
        });
        if (metric === 'rel') svg.push('<line class="refd" x1="' + r0 + '" x2="' + r1 + '" y1="' + YR(0.25).toFixed(1) + '" y2="' + YR(0.25).toFixed(1) + '"/>');
        svg.push('<line class="axis" x1="' + r0 + '" x2="' + r1 + '" y1="' + YR(0).toFixed(1) + '" y2="' + YR(0).toFixed(1) + '"/>');
        svg.push('<text class="ptitle" x="' + r0 + '" y="' + (mt - 10) + '">20 frontier zoomed</text>');
        [160, 165, 170, 175].forEach(function (t) {
          if (t >= fxMin && t <= fxMax) svg.push('<text class="tick" x="' + XR(t).toFixed(1) + '" y="' + (H - mb + 17) + '" text-anchor="middle">' + t + '</text>');
        });
        showArms.forEach(function (ak) {
          var a = d.arms[ak];
          var cls = ak === 'P9' ? 'm2' : (ak === 'P8' ? 'm1' : 'm3');
          d.models.forEach(function (m, i) {
            if (tier === 'low' && m.e >= 100) return;
            if (tier === 'front' && !m.f) return;
            var val = metric === 'pts' ? a.shift[i] : a.sw[i];
            var isHit = q && m.m.toLowerCase().indexOf(q) !== -1;
            var op = q && !isHit ? '0.18' : '0.9';
            var r = isHit ? 5.5 : 3.2;
            var tipB = 'Baseline ECI ' + m.e.toFixed(2) + ' (90% W ' + m.w.toFixed(1) + ', ' + m.n + ' evals) · ' + ak + ' shift: ' + sgn(a.shift[i], 2) + ' pts (' + (a.sw[i] * 100).toFixed(1) + '% W)';
            svg.push('<g class="pt" tabindex="0" style="opacity:' + op + '" data-tip-title="' + esc(m.m) + '" data-tip-body="' + tipB + '"><circle class="' + cls + '" cx="' + X(m.e).toFixed(1) + '" cy="' + Y(val).toFixed(1) + '" r="' + r + '"/></g>');
            if (m.f && tier !== 'low') {
              svg.push('<g class="pt" tabindex="0" style="opacity:' + op + '" data-tip-title="' + esc(m.m) + ' (frontier)" data-tip-body="' + tipB + '"><circle class="' + cls + '" cx="' + XR(m.e).toFixed(1) + '" cy="' + YR(val).toFixed(1) + '" r="' + (isHit ? 6 : 3.8) + '"/></g>');
            }
          });
        });
        svg.push('</svg>');
        var activeArmKey = arm === 'both' ? 'P9' : arm;
        var stA = d.arms[activeArmKey];
        var srchNote = q ? (matched.length ? matched.slice(0, 2).map(function (m) { var idx = d.models.indexOf(m); return esc(m.m) + ' (' + activeArmKey + '): ' + sgn(stA.shift[idx], 2) + ' pts'; }).join(' · ') : 'No model matched') : ('<strong>' + armNames[activeArmKey] + ':</strong> peak shift ' + stA.argmax + ' (' + sgn(stA.max_abs, 2) + ') · Frontier max ' + stA.front_max.toFixed(2) + ' · Models >0.25W: ' + stA.s2_all + '/254');
        var stEl = document.getElementById('fig4-status');
        var chEl = document.getElementById('fig4-chart');
        if (stEl) stEl.innerHTML = srchNote;
        if (chEl) chEl.innerHTML = svg.join('');
        wireTips(root);
      }
      root.querySelectorAll('button[data-arm]').forEach(function (b) { b.addEventListener('click', function () { arm = b.getAttribute('data-arm'); render(); }); });
      root.querySelectorAll('button[data-met]').forEach(function (b) { b.addEventListener('click', function () { metric = b.getAttribute('data-met'); render(); }); });
      root.querySelectorAll('button[data-tr]').forEach(function (b) { b.addEventListener('click', function () { tier = b.getAttribute('data-tr'); render(); }); });
      var inp = document.getElementById('fig4-q');
      if (inp) inp.addEventListener('input', function () { query = inp.value; render(); });
      render();
    })();
    /* ===== FIG 5: Frontier Tiers & 10x10 Pairwise Heatmap ===== */
    (function () {
      var root = document.getElementById('fig5-root');
      if (!root) return;
      var d = D.fig5;
      var view = 'tiers';
      var matMode = 'p0';
      var selPair = [2, 3];
      function renderTiers() {
        var minE = 160, maxE = 179;
        var rows = d.top12.map(function (r) {
          var left = ((r.lo - minE) / (maxE - minE) * 100).toFixed(1);
          var width = ((r.hi - r.lo) / (maxE - minE) * 100).toFixed(1);
          var pt = ((r.eci - minE) / (maxE - minE) * 100).toFixed(1);
          var tierCls = r.rank === 1 ? 't1' : '';
          var tipB = 'Posterior mean ' + r.eci.toFixed(2) + ' (90% ETI ' + r.lo.toFixed(1) + '–' + r.hi.toFixed(1) + ') · Rank 90% range: #' + r.r90[0] + '–#' + r.r90[1] + ' · P(ahead of #' + (r.rank + 1) + ') = ' + r.pNext + '% · P(in Top 10) = ' + r.pTop10 + '%';
          return '<div class="eci-lb-row ' + tierCls + '" tabindex="0" data-tip-title="#' + r.rank + ' ' + esc(r.m) + '" data-tip-body="' + tipB + '">' +
            '<span class="eci-mono" style="font-weight:700">#' + r.rank + '</span>' +
            '<span style="font-weight:600;color:var(--fg)">' + esc(r.m) + '</span>' +
            '<div class="eci-lb-track"><div class="eci-lb-ci" style="left:' + left + '%;width:' + width + '%"></div><div class="eci-lb-pt" style="left:' + pt + '%"></div></div>' +
            '<span class="eci-mono" style="text-align:right;font-weight:600">' + r.eci.toFixed(2) + '</span>' +
            '<span class="eci-mono eci-lb-next" style="text-align:right;color:var(--fg-muted)">' + (r.rank < 12 ? (r.pNext + '% &gt;') : '') + '</span>' +
          '</div>';
        }).join('');
        return '<div class="eci-duel-bar"><strong>Exact Top-10 order appears in only ' + d.pExactOrder + '% of draws</strong> (same 10 models appear ' + d.pSameSet + '% of the time). Ranks 2–9 span just ' + d.spread2to9 + ' points.</div><div class="eci-lb-grid">' + rows + '</div>';
      }
      function cellStyle(val) {
        if (matMode === 'diff') {
          var a = Math.min(0.65, Math.abs(val) / 22 * 0.65);
          return val >= 0 ? ('background:color-mix(in srgb,var(--c2) ' + Math.round(a * 100) + '%,transparent)') : ('background:color-mix(in srgb,var(--c1) ' + Math.round(a * 100) + '%,transparent)');
        }
        var p = val / 100;
        var strength = Math.round(Math.abs(p - 0.5) * 110);
        return p >= 0.5 ? ('background:color-mix(in srgb,var(--ok) ' + strength + '%,transparent)') : ('background:color-mix(in srgb,var(--bad) ' + strength + '%,transparent)');
      }
      function renderMatrix() {
        var n = d.top10Names;
        var si = selPair[0], sj = selPair[1];
        var v0 = d.p0Mat[si][sj], v2 = d.f2Mat[si][sj], dv = v2 - v0;
        var head = '<tr><th class="rh">Row beats Col (%)</th>' + n.map(function (_, j) { return '<th class="ch">#' + (j + 1) + '</th>'; }).join('') + '</tr>';
        var body = n.map(function (nm, i) {
          var cells = n.map(function (_, j) {
            if (i === j) return '<td class="eci-hm-diag">-</td>';
            var val = matMode === 'p0' ? d.p0Mat[i][j] : (matMode === 'f2' ? d.f2Mat[i][j] : (d.f2Mat[i][j] - d.p0Mat[i][j]));
            var txt = matMode === 'diff' ? sgn(val, 1) : val.toFixed(0);
            var sel = (i === si && j === sj) ? ' sel' : '';
            return '<td class="eci-hm-cell' + sel + '" data-i="' + i + '" data-j="' + j + '" style="' + cellStyle(val) + '" data-tip-title="' + esc(n[i] + ' vs ' + n[j]) + '" data-tip-body="Baseline P0: ' + d.p0Mat[i][j].toFixed(1) + '% · Dev-offset F2: ' + d.f2Mat[i][j].toFixed(1) + '% (' + sgn(d.f2Mat[i][j] - d.p0Mat[i][j], 1) + ' pp)">' + txt + '</td>';
          }).join('');
          return '<tr><th class="rh">#' + (i + 1) + ' ' + esc(nm) + '</th>' + cells + '</tr>';
        }).join('');
        return '<div class="eci-duel-bar"><strong>Selected pair:</strong> ' + esc(n[si]) + ' vs ' + esc(n[sj]) + ' · Epoch baseline (P0): <strong>' + v0.toFixed(1) + '%</strong> · Dev-offset (F2): <strong>' + v2.toFixed(1) + '%</strong> (' + sgn(dv, 1) + ' pp). Click any cell to compare; pairwise calibration is untested under correlated errors.</div>' +
          '<div class="eci-hm-wrap"><table class="eci-hm-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
      }
      function render() {
        var matBtns = view === 'matrix' ? '<div class="eci-pill-group"><span class="eci-tlabel">Model</span>' +
          [['p0', 'Baseline (P0)'], ['f2', '+ Dev offsets (F2)'], ['diff', 'Shift (F2 - P0)']].map(function (it) {
            return '<button type="button" class="eci-pill' + (matMode === it[0] ? ' active' : '') + '" data-mm="' + it[0] + '">' + it[1] + '</button>';
          }).join('') + '</div>' : '';
        root.innerHTML =
          '<div class="eci-toolbar">' +
            '<div class="eci-pill-group"><span class="eci-tlabel">View</span>' +
              '<button type="button" class="eci-pill' + (view === 'tiers' ? ' active' : '') + '" data-vw="tiers">1 · Top-12 Tiers &amp; Intervals</button>' +
              '<button type="button" class="eci-pill' + (view === 'matrix' ? ' active' : '') + '" data-vw="matrix">2 · 10x10 Pairwise Win Odds</button>' +
            '</div>' + matBtns +
          '</div>' + (view === 'tiers' ? renderTiers() : renderMatrix());
        root.querySelectorAll('button[data-vw]').forEach(function (b) { b.addEventListener('click', function () { view = b.getAttribute('data-vw'); render(); }); });
        root.querySelectorAll('button[data-mm]').forEach(function (b) { b.addEventListener('click', function () { matMode = b.getAttribute('data-mm'); render(); }); });
        root.querySelectorAll('td.eci-hm-cell').forEach(function (td) {
          td.addEventListener('click', function () {
            selPair = [parseInt(td.getAttribute('data-i'), 10), parseInt(td.getAttribute('data-j'), 10)];
            render();
          });
        });
        wireTips(root);
      }
      render();
    })();
    /* ===== FIG 6: Benchmark-Drop & Perturbation Fragility Explorer ===== */
    (function () {
      var root = document.getElementById('fig6-root');
      if (!root) return;
      var d = D.fig6;
      var mode = 'fMax';
      var onlyA4 = false;
      function render() {
        var W = 720, ml = 228, mr = 72, mt = 14, rh = 23;
        var svg = [];
        if (mode === 'random') {
          var list = d.random;
          var H = mt + rh * list.length + 34;
          var X = function (v) { return ml + (v + 21) / 42 * (W - ml - mr); };
          svg.push('<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="20 random 20-percent benchmark drops">');
          [-15, -10, -5, 0, 5, 10, 15].forEach(function (t) {
            svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 30) + '"/>');
            svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle">' + sgn(t, 0) + '</text>');
          });
          svg.push('<line class="axis" x1="' + X(0).toFixed(1) + '" x2="' + X(0).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 30) + '"/>');
          list.forEach(function (r, i) {
            var y = mt + i * rh;
            var x0 = X(0), x1 = X(r.lowMean), left = Math.min(x0, x1), bw = Math.max(2, Math.abs(x1 - x0));
            var col = !r.t10Set ? 'var(--bad)' : 'var(--c1)';
            var lbl = r.id + (!r.t10Set ? ' (Top-10 flip)' : '');
            svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(r.id) + '" data-tip-body="Dropped ' + r.nDropBench + ' benchmarks (' + r.nDropMod + ' models) · Low-end mean shift ' + sgn(r.lowMean, 1) + ' pts · Frontier max shift ' + r.fMax.toFixed(2) + ' pts · Top-10 set same: ' + (r.t10Set ? 'Yes' : 'No (Fable 5 replaces Opus 5)') + '">');
            svg.push('<text class="lab" x="' + (ml - 8) + '" y="' + (y + 15) + '" text-anchor="end">' + esc(lbl) + '</text>');
            svg.push('<rect x="' + left.toFixed(1) + '" y="' + (y + 5) + '" width="' + bw.toFixed(1) + '" height="12" rx="2" style="fill:' + col + '"/>');
            svg.push('<text class="tick" x="' + (r.lowMean >= 0 ? x1 + 5 : x1 - 5).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="' + (r.lowMean >= 0 ? 'start' : 'end') + '">' + sgn(r.lowMean, 1) + '</text>');
            svg.push('<rect class="hit" x="0" y="' + y + '" width="' + W + '" height="' + rh + '"/></g>');
          });
          svg.push('</svg>');
        } else {
          var srcList = d.single.filter(function (x) { return !onlyA4 || x.a4; });
          srcList = srcList.slice().sort(function (a, b) {
            if (mode === 'allMax') return b.allMax - a.allMax;
            if (mode === 'stretch') return Math.abs(b.stretch) - Math.abs(a.stretch);
            return b.fMax - a.fMax;
          }).slice(0, 12);
          var H = mt + rh * srcList.length + 34;
          var maxV = mode === 'allMax' ? 23 : (mode === 'stretch' ? 3 : 4.5);
          var minV = mode === 'stretch' ? -2 : 0;
          var X = function (v) { return ml + (v - minV) / (maxV - minV) * (W - ml - mr); };
          svg.push('<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Single benchmark leave-one-out shifts">');
          var ticks = mode === 'allMax' ? [0, 5, 10, 15, 20] : (mode === 'stretch' ? [-1, 0, 1, 2, 3] : [0, 1, 2, 3, 4]);
          ticks.forEach(function (t) {
            svg.push('<line class="grid" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 30) + '"/>');
            svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle">' + t + '</text>');
          });
          svg.push('<line class="axis" x1="' + X(0).toFixed(1) + '" x2="' + X(0).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 30) + '"/>');
          srcList.forEach(function (r, i) {
            var y = mt + i * rh;
            var val = r[mode];
            var x0 = X(0), x1 = X(val), left = Math.min(x0, x1), bw = Math.max(2, Math.abs(x1 - x0));
            var col = r.a4 ? 'var(--c2)' : 'var(--c1)';
            svg.push('<g class="pt" tabindex="0" data-tip-title="Drop ' + esc(r.b) + '" data-tip-body="' + (r.a4 ? 'Anchor-bridge benchmark (A4) · ' : '') + 'Frontier max ' + r.fMax.toFixed(2) + ' pts · Gap stretch ' + sgn(r.stretch, 2) + ' pts · Overall max shift ' + r.allMax.toFixed(2) + ' pts · Models dropped: ' + r.ndrop + '">');
            svg.push('<text class="lab" x="' + (ml - 8) + '" y="' + (y + 15) + '" text-anchor="end">' + esc(r.b.replace(/-v2-Private| 2024-2025/g, '')) + (r.a4 ? ' [A4]' : '') + '</text>');
            svg.push('<rect x="' + left.toFixed(1) + '" y="' + (y + 5) + '" width="' + bw.toFixed(1) + '" height="12" rx="2" style="fill:' + col + '"/>');
            svg.push('<text class="tick" x="' + (val >= 0 ? x1 + 5 : x1 - 5).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="' + (val >= 0 ? 'start' : 'end') + '">' + (mode === 'stretch' ? sgn(val, 2) : val.toFixed(2)) + '</text>');
            svg.push('<rect class="hit" x="0" y="' + y + '" width="' + W + '" height="' + rh + '"/></g>');
          });
          svg.push('</svg>');
        }
        var compHtml = '<div class="eci-readout">' + d.compare.map(function (c) {
          return '<div class="eci-stat"><span class="eci-stat-l">' + esc(c.k) + '</span><span class="eci-stat-v">' + c.front.toFixed(2) + ' vs ' + c.low.toFixed(2) + ' pts</span><span class="eci-stat-s">Frontier vs Low end · ' + esc(c.note) + '</span></div>';
        }).join('') + '</div>';
        root.innerHTML =
          '<div class="eci-toolbar">' +
            '<div class="eci-pill-group"><span class="eci-tlabel">Perturbation</span>' +
              [['fMax', 'Drop 1: Frontier max'], ['stretch', 'Drop 1: Frontier stretch'], ['allMax', 'Drop 1: Low-end max'], ['random', 'Drop 20% random (20)']].map(function (it) {
                return '<button type="button" class="eci-pill' + (mode === it[0] ? ' active' : '') + '" data-bm="' + it[0] + '">' + it[1] + '</button>';
              }).join('') +
            '</div>' +
            (mode !== 'random' ? '<div class="eci-pill-group"><button type="button" class="eci-pill' + (onlyA4 ? ' active' : '') + '" id="fig6-a4">Anchor-bridge [A4] only</button></div>' : '') +
          '</div>' +
          '<div class="chart-scroll">' + svg.join('') + '</div>' + compHtml;
        root.querySelectorAll('button[data-bm]').forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-bm'); render(); }); });
        var a4Btn = document.getElementById('fig6-a4');
        if (a4Btn) a4Btn.addEventListener('click', function () { onlyA4 = !onlyA4; render(); });
        wireTips(root);
      }
      render();
    })();
    /* ===== FIG 7: Cross-Evaluator EEE Transferability (520 reports, 17 benchmarks) ===== */
    (function () {
      var root = document.getElementById('fig7-root');
      if (!root) return;
      var d = D.fig7;
      var exclGpqa = false;
      var sortBy = 'n';
      function render() {
        var list = d.benches.filter(function (r) { return !exclGpqa || r.b !== 'GPQA diamond'; });
        list = list.slice().sort(function (a, b) { return sortBy === 'cov' ? (b.cov - a.cov || b.n - a.n) : (b.n - a.n); });
        var W = 720, ml = 236, mr = 92, mt = 22, rh = 21, H = mt + rh * list.length + 34;
        var X = function (v) { return ml + v / 100 * (W - ml - mr); };
        var svg = ['<svg class="eci-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Every Eval Ever 90-percent predictive coverage by benchmark">'];
        [0, 25, 50, 75, 90, 100].forEach(function (t) {
          svg.push('<line class="' + (t === 90 ? 'refd' : 'grid') + '" x1="' + X(t).toFixed(1) + '" x2="' + X(t).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 30) + '"/>');
          svg.push('<text class="tick" x="' + X(t).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle">' + t + '%</text>');
        });
        svg.push('<line class="refd" x1="' + X(80).toFixed(1) + '" x2="' + X(80).toFixed(1) + '" y1="' + mt + '" y2="' + (H - 30) + '"/>');
        svg.push('<text class="lab2" x="' + (X(80) - 4).toFixed(1) + '" y="14" text-anchor="end">80% bar</text>');
        svg.push('<text class="lab2" x="' + (X(90) + 4).toFixed(1) + '" y="14">90% nom.</text>');
        list.forEach(function (r, i) {
          var y = mt + i * rh;
          var col = r.cov >= 80 ? 'var(--ok)' : (r.cov >= 65 ? 'var(--warn)' : 'var(--bad)');
          var bw = Math.max(3, X(r.cov) - ml);
          var lbl = r.b.replace(/-v2-Private|-2025-07-01-Private|-2025-02-28-Private/g, '').trim();
          svg.push('<g class="pt" tabindex="0" data-tip-title="' + esc(r.b) + '" data-tip-body="' + r.n + ' reports · 90% PI coverage: ' + r.cov.toFixed(1) + '% · Signed diff (EEE - Epoch): ' + sgn(r.diff, 1) + ' pp · Tails below 5% / above 95%: ' + r.lo.toFixed(1) + '% / ' + r.hi.toFixed(1) + '%">');
          svg.push('<text class="lab" x="' + (ml - 8) + '" y="' + (y + 14) + '" text-anchor="end">' + esc(lbl) + ' (n=' + r.n + ')</text>');
          svg.push('<rect x="' + ml + '" y="' + (y + 4) + '" width="' + bw.toFixed(1) + '" height="12" rx="2" style="fill:' + col + '"/>');
          svg.push('<text class="tick" x="' + (ml + bw + 6).toFixed(1) + '" y="' + (y + 14) + '">' + r.cov.toFixed(1) + '%</text>');
          svg.push('<rect class="hit" x="0" y="' + y + '" width="' + W + '" height="' + rh + '"/></g>');
        });
        svg.push('</svg>');
        var tot = exclGpqa ? d.noGpqa : d.overall;
        var summaryTxt = exclGpqa
          ? ('Outside GPQA diamond: <strong>' + tot.cov.toFixed(1) + '%</strong> covered (' + tot.k + ' of ' + tot.n + ' reports across 16 benchmarks).')
          : ('All 17 benchmarks: <strong>' + tot.cov.toFixed(1) + '%</strong> covered (455 of ' + tot.n + ', 90% CI ' + tot.ci[0] + '%–' + tot.ci[1] + '%), driven heavily by GPQA diamond (382 reports at 91.4%).');
        root.innerHTML =
          '<div class="eci-toolbar">' +
            '<div class="eci-pill-group"><span class="eci-tlabel">Scope</span>' +
              '<button type="button" class="eci-pill' + (!exclGpqa ? ' active' : '') + '" data-gp="0">All 17 benchmarks (520)</button>' +
              '<button type="button" class="eci-pill' + (exclGpqa ? ' active' : '') + '" data-gp="1">Exclude GPQA diamond (138)</button>' +
            '</div>' +
            '<div class="eci-pill-group"><span class="eci-tlabel">Sort</span>' +
              '<button type="button" class="eci-pill' + (sortBy === 'n' ? ' active' : '') + '" data-sb="n">Report count</button>' +
              '<button type="button" class="eci-pill' + (sortBy === 'cov' ? ' active' : '') + '" data-sb="cov">Coverage %</button>' +
            '</div>' +
          '</div>' +
          '<div class="eci-duel-bar">' + summaryTxt + '</div>' +
          '<div class="chart-scroll">' + svg.join('') + '</div>';
        root.querySelectorAll('button[data-gp]').forEach(function (b) { b.addEventListener('click', function () { exclGpqa = b.getAttribute('data-gp') === '1'; render(); }); });
        root.querySelectorAll('button[data-sb]').forEach(function (b) { b.addEventListener('click', function () { sortBy = b.getAttribute('data-sb'); render(); }); });
        wireTips(root);
      }
      render();
    })();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
</script>
</div>

<div class="citation-block">
<span class="citation-label">BibTeX Citation · Blog Post</span>
<pre><code>{% raw %}@misc{long2026eciprior,
  author       = {Long, Yanan},
  title        = {{ECI} holds at the frontier, but one capability does not explain the data},
  year         = {2026},
  month        = dec,
  howpublished = {EvalEval Coalition Blog},
  url          = {https://evalevalai.com/research/2026/12/14/eci-prior-fit-checks/}
}{% endraw %}</code></pre>
</div>
