# Thermal Core Rebound
Day 009 · Computational mechanics · Vishnu Karthick Pandian C · Amrita Vishwa Vidyapeetham, Coimbatore

How long should a simulated impact test be observed? The core peaks **1.847 s after shutdown** in the worst allowed sequence. A two-temperature search finds a 7.755 K rise. Keeping only the hottest core per subset predicts 7.345 K and misses the illustrative 7.5 K limit.

[Interactive demo](https://thermal-core-rebound.vercel.app/) · [Originality and Day 008 attribution](NOVELTY.md)

## Reproduce
Use Node 24. Run npm ci --offline --ignore-scripts --no-audit, npm run build, npm test and npm run bench. Open dist/index.html locally. Select core-only pruning, compare orders and export JSON. Change spacing to 1.4 s to see both meet the limit. Run node src/cli.js examples/startup.json for machine-readable results.

In a clean Python 3.12 environment install tests/requirements.txt with pip and run python tests/reference.py. For browser checks install playwright==1.62.0 and Chromium as in the workflow.

## Scope
AI-assisted code and documentation. Synthetic heat inputs, cold start, linear conductances and at most eight impulses. No measurements or equipment certification. Public source for inspection. No additional reuse license granted.

[Deployed source](https://github.com/Vishnx18/Thermal-Core-Rebound/commit/6093332230b9203f6aaa9f389d46e412ffd08cb2) · [Report](docs/Report.md) · [Theory](THEORY.md) · [Architecture](ARCHITECTURE.md) · [Verification](VALIDATION.md) · [Performance](BENCHMARKS.md) · [Study guide](LEARN.md) · [Interview](INTERVIEW.md)

![Core rise peaks after the eighth surface heat pulse](assets/study.png)
