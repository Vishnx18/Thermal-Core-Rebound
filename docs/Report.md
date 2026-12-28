# Delayed heating under partially ordered impacts
## Abstract
In a synthetic cold-start test a 7.5 K illustrative threshold changes classification when heat stored at the surface is retained. The worst core rise occurs after the final impulse.
## Problem and method
A test engineer choosing an observation window could miss a peak by stopping acquisition at shutdown. Unlike a repeated single-mass envelope, this study asks which legal finite sequence maximizes core temperature at any time. See [thermal balances and dominance proof](../THEORY.md) and [related models](../NOVELTY.md). The JavaScript implementation explores completed subsets, stores the nondominated states and completes an early winning prefix topologically.
## Experiment
Use examples/startup.json with spacing 0.7 s and coupling 0.6 W/K. Compare hottest-core pruning and sampling only at strikes with the independent [all-order reference](../VALIDATION.md). The threshold was chosen to illustrate disagreement.
## Results
Order 0,4,2,6,7,5,1,3 peaks at 6.747 s, 1.847 s after shutdown. Core-only pruning underestimates the 7.755 K peak by 0.411 K. Event sampling misses 1.243 K. See [runtime and memory](../BENCHMARKS.md). Reducing and increasing G by 10% gives 7.474 and 8.003 K respectively. Doubling spacing gives 7.359 K at nominal G. Parameter uncertainty dominates numerical error.
## Limits and next experiment
These synthetic parameters omit nonlinear losses, spatial gradients and sensor lag. Compare a calibrated sensor response against both temperatures before proposing an acquisition interval. No field measurements were used.
## References
[Matrix exponential](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.expm.html) · [Heat conduction example](https://www.mathworks.com/help/simscape/ug/heat-conduction-through-iron-rod.html) · [Task scheduling](https://ziyang.eecs.umich.edu/publications/chantem08mar.pdf)
