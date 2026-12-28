# Interview practice · AI-assisted
## 30 seconds
An impact can leave the surface hotter than the interior. This simulation searches permitted impact orders and shows why a sensor check at shutdown may be early. Its core peaks 1.847 seconds later.
## Two minutes
Walk through the energy balances in THEORY.md. Explain the jump Q/C, continuous core and equal-temperature peak. Compare 6.512 K at strikes with 7.755 K over continuous time. Explain why a core-only shortcut loses the heat still stored in the surface. Distinguish simulation from instrument data.
## Five minutes
Spend one minute deriving the second-order ODE by eliminating the surface. Spend another fitting the two modes and setting the derivative to zero. Sketch a subset with two incomparable states and prove monotonicity via the shifted exponential. Show the UI at 0.7 and 1.4 seconds. Close with exhaustive verification, complexity and measurement limitations.

## Questions and answers
1. What enters the system? Instantaneous surface energy in joules.
2. Why no core jump? Finite conductance transfers no finite energy in zero time.
3. Where does energy leave? Through the surface loss Hs.
4. Why two rates? Two independent storage states produce a quadratic characteristic equation.
5. Why stable? The positive rate sum and product and real roots give decay.
6. What determines the peak? Zero core slope or an interval boundary.
7. Why log1p? It preserves small relative differences near equal temperatures.
8. Why a bit mask? Legal future events depend on completed IDs.
9. Which histories survive? Those undominated in the pair of temperature rises.
10. Why preserve a cooler core? A hotter surface may drive a larger future rise.
11. Why count earlier intervals? Later dominance cannot recover an earlier maximum.
12. Why separate the UI? The same pure kernel supports CLI checks and browser use.
13. Runtime? O(P log P + nP + 2^n) for P generated states and n pulses.
14. Space? O(nP + 2^n) with copied paths. P can grow factorially.
15. Why use an exhaustive baseline? It removes pruning as a shared source of error at this size.

## Ten follow-ups
1. Prove the heat flow preserves order.
2. Bound the largest frontier for identical pulses.
3. How would temperature-dependent G change the proof?
4. Derive the rigid coupling limit.
5. Can a small delay reverse a near tie?
6. How would uncertain initial states be represented?
7. When do different masks admit common suffixes?
8. How would you validate sensor lag?
9. Derive a bound on sampling error.
10. What makes minimization of the peak a different problem?

## Five coding exercises
1. Verify every witness edge.
2. Add finite rectangular heating.
3. Compare Euler steps against the kernel.
4. Replace paths with parent pointers.
5. Export a core-only time series.

## Five viva prompts
1. Define thermal capacitance.
2. State the initial conditions.
3. Explain the sign of heat flux.
4. Interpret a 1 K rise.
5. Explain why an exact model solution may disagree with hardware.

## Evidence-based résumé options
Use only with accurate disclosure of your own contribution.
- AI-assisted portfolio simulation identified a delayed 7.755 K core rise.
- AI-assisted verification compared 2,520 orders per case across six synthetic cases.
- AI-assisted JavaScript benchmark recorded 0.701 ms median per paired search over 300 calls.
