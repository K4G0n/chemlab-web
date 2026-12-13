# CHEMLAB Gas Physics Progress

## Target

A conserved normal-mode gas field with an Air ON/OFF environment, migrated valid room-temperature gases, chemistry compatibility, and eventually 100 unique validated room-temperature gas species.

## Current phase

**Phase 1 — atmosphere/environment foundation: first live slice complete.**

## Completed evidence baseline

- Investigation report: `GAS_SYSTEM_PLAYTEST_REPORT.md` (stored outside the repository at the time of investigation).
- Current published system represents every gas spawn as four Matter.js circles; it has no atmospheric medium, buoyancy, or continuous gas quantity model.
- Existing normal-mode gases tested in the live game: 25 catalog entries, but duplicates are present and atomic entries are not all valid ordinary gaseous species.

## Work in this implementation checkpoint

- [x] Add a serializable Air ON/OFF state; default OFF (vacuum). The Air medium control is persisted in scene saves and restores idempotently without hidden air moles.
- [x] Begin normal-mode migration with a conserved grid/cloud data model. One normal-mode gas spawn deposits exactly 1.000 mol in `GasField`; cells serialize one shared amount instead of four duplicate Matter bodies.
- [x] Render normal-mode grid cells with concentration-dependent opacity and no selectable gas spheres. Quantum-mode gas spawning remains microscopic for this incremental slice.
- [x] Preserve one gas spawn as exactly 1.000 mol in the gas model.
- [x] Add basic vacuum spreading and Air-enabled mass-dependent buoyancy in the field. Temperature scaling, atmospheric fan-drag attenuation, and enabled local fan advection are in the field model.
- [x] Migrate save/load and HUD paths for the field and Air state. Inspector and direct manipulation for gas cells remain intentionally unavailable.
- [ ] Adapt gas reactions to consume cloud quantities exactly once.

## Validated gas count

- Researched: 0 / 100 for the new registry.
- Implemented in the new system: 0 / 100.
- Fully browser-tested in the new system: 0 / 100.

## Known legacy limitations

- Existing saved scenes with legacy Matter gas spheres retain their old representation; only new normal-mode gas spawns use the field.
- Field gas does not yet participate in reactions, fan flow, phase changes, tools, or direct selection/inspection.
- Compound gas molar masses have not yet been curated for Air buoyancy; element gases use parsed atomic masses.
- The existing Matter gas contact paths still serve quantum-mode particles and legacy scenes.

## Sources

- Pending curated data-source collection for the 100-species registry. New entries will not be counted until source-backed and phase-verified.

## Latest verified batch

- TDD RED: added a failing field test requiring an Air-enabled atmosphere to attenuate a fan-driven neutral gas cloud relative to vacuum while conserving every mole. It failed before atmospheric drag was introduced.
- TDD GREEN: Air now applies a documented, visibly educational drag multiplier to fan advection only; the field remains conserved and vacuum behavior remains unchanged.
- Tests: focused `node --test tests/gas-field.test.mjs tests/ui-behaviors.test.mjs` passed (9 tests); full `node --test tests/*.test.mjs` passed (159 tests). Module-grammar syntax checks for `gas-field.js` and `game.js`, plus `git diff --check`, passed.
- Browser on a fresh local origin: enabled Air, placed and enabled the live Airflow fan, then spawned Nitrogen inside its airflow radius. The public Save snapshot after two seconds persisted `airEnabled:true`, an enabled fan, and `0.9999999942679929 mol` of N across 269 field cells (rounding only), centered at x `514.2181073252842`, y `246.37085341686932`. This exercises actual Air state, live field transport, and persistence rather than only field-unit behavior.

## Exact next step

Write and run a failing test for field-gas reaction consumption before adapting the runtime reaction path. The test must prove a supported contact consumes each cloud quantity exactly once and records only the declared stoichiometric extent; keep catalog curation out of the batch.
