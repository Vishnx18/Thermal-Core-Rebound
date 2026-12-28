# Search record · 2026-12-29
- two node thermal model pulse heating delayed core peak temperature surface transient research
- site:github.com two node thermal model core surface temperature simulation battery
- thermal aware scheduling peak temperature tasks RC network Pareto dynamic programming precedence
- site:mathworks.com thermal mass conduction two node temperature battery simulation
- impact heat pulse ordering delayed core overshoot precedence thermal test scheduling

[CellTwin](https://github.com/adityameenak/CellTwin/blob/main/docs/thermal.md) covers battery thermal states. [Simscape](https://www.mathworks.com/help/simscape/ug/heat-conduction-through-iron-rod.html) models transient conduction. [Temperature-aware multiprocessor scheduling](https://ziyang.eecs.umich.edu/publications/chantem08mar.pdf) addresses task assignment and thermal constraints. These supply physical or scheduling analogues. The reviewed descriptions did not show an adversarial impact-order witness combining precedence masks, surface/core dominance and exact post-batch peak timing with a scalar pruning counterexample.

[Day 008](https://github.com/Vishnx18/Impact-Heat-Envelope/tree/0f19a1639895676be2d4ba44e346f801dcdd7e59) supplied simulated heat inputs and project scaffolding including CSS, CLI and build. Days 1–7 cover trusses and mechanical damper response. Day 008 models repeated blocks with one temperature. Here a finite cold batch can peak during unforced cooldown. Test both sampling and scalar pruning against all legal orders. This limited search cannot establish global novelty.
