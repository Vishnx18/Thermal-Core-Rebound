# Data flow
~~~mermaid
flowchart LR
  JSON --> CLI
  CLI --> study
  Controls --> study
  study --> kernel
  study --> Frontiers
  Frontiers --> Witness
  Witness --> SVG
  Witness --> Download
  SciPy --> Comparison
  CLI --> Comparison
~~~
src/heat.js is a deterministic ES module. study validates heat (1–8 values, 0–100 J), before (zero-based ordered pairs), G (0.05–5 W/K), gap (0.05–30 s) and limit (0–500 K). It returns exact and shortcut summaries with prefix, full order, interval offset t and global time in seconds. Invalid CLI input returns structured stderr and exit 1. The static build embeds the module and example without network access. Slider changes recompute both searches. JSON exports both summaries. No accounts, telemetry or remote writes from the demo.
