# Reading the cooldown
Start with exponential decay, derivatives, two simultaneous equations and binary sets. Temperature is a state. Energy added to one mass equals its capacity times its temperature jump. The core gains G times the temperature difference in joules per second. At equal temperatures its slope is zero. Apply that condition to the two exponentials derived in THEORY.md.

## Walkthrough and 30 minutes
- 0–6 min. Draw the two masses and cancel the internal flux. Check why the surface can cool as the core heats.
- 6–14 min. Run the CLI. Trace kernel in src/heat.js from rates to modes to peak. At the last event compare the interval offset with the global time.
- 14–23 min. In solve, mask 1 means pulse 0 is complete. Pulse 1 becomes legal. Follow one update through flow, the next impulse and the sorted frontier. Switch orders in the demo and explain the lower orange surface spike if present.
- 23–30 min. Double spacing and predict the change before reading the chart. Compare the reference JSON. Explain why this might affect the recording period on an impact test rig.

## Mistakes and challenge
Using a core jump violates the boundary condition. Mixing W with J makes the answer depend on an arbitrary time step. In a local branch cap the final interval at gap and run the regression. Explain the loss, then restore Infinity.

## Three personal extensions
Add a cumulative energy residual, derive a finite pulse solution and implement a delayed thermocouple channel. All remain unconfirmed.

Quiz — Which state jumps? Why can two histories share a suffix? What gives a maximum during cooldown? Check against the surface balance, equal masks and zero core slope in [Theory](THEORY.md). Continue with the references in [Report](docs/Report.md).
