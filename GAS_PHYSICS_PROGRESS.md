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
- [x] Adapt normal-mode field gas reactions to consume overlapping cloud quantities exactly once. The first runtime slice handles data-backed binary gas + material-ledger rules, preserves non-reacting ledger components, creates tracked products, and writes ordinary notebook events. Trace overlaps below 0.010 mol stay inert to prevent a diffused tail from producing unbounded microscopic products.

## Validated gas count

- Researched: 0 / 100 for the new registry.
- Implemented in the new system: 0 / 100.
- Fully browser-tested in the new system: 0 / 100.

## Known legacy limitations

- Existing saved scenes with legacy Matter gas spheres retain their old representation; only new normal-mode gas spawns use the field.
- Field gas has no direct selection/inspection or dedicated local-temperature control.
- Only binary gas + material-ledger rules have been migrated in this first reaction slice; unary gas-field reactions and simultaneous multi-gas cloud reactions remain out of scope.
- Compound gas molar masses have not yet been curated for Air buoyancy; element gases use parsed atomic masses.
- The existing Matter gas contact paths still serve quantum-mode particles and legacy scenes.

## Sources

- Pending curated data-source collection for the 100-species registry. New entries will not be counted until source-backed and phase-verified.

## Latest verified batch

- TDD RED: added a failing runtime-commit test for local field-gas consumption; the test initially failed because `executeFieldGasReaction` did not exist. Added a second RED test after browser playtesting exposed microscopic tail products; it failed until trace overlaps were explicitly made inert.
- TDD GREEN: a field reaction plans from the local cloud only, consumes the planned gas coefficient exactly once, applies the matching ledger-component remainder, emits ledger-backed products, and records the existing notebook format. A 0.010 mol minimum reaction extent prevents diffused traces from repeatedly creating tiny bodies.
- Tests: focused `node --test tests/field-reactions.test.mjs tests/gas-field.test.mjs` passed (10 tests); full `node --test tests/*.test.mjs` passed (163 tests). Module-grammar syntax checks for `game.js` and `field-reactions.js`, plus `git diff --check`, passed.
- Browser on a fresh local origin: used the visible Compounds catalog and E-to-spawn input to place CO₂ and BaO at the same canvas location. The reaction toast reported `BaO + CO₂ → BaCO₃`; Save captured one BaCO3 body at `0.9999999999999999 mol` and `0` gas moles. This validates normal-mode runtime cloud consumption rather than only the pure planner.

## Exact next step

Curate the first source-backed batch of five unique, valid room-temperature gas species for the new registry, excluding existing duplicate identities; add their material records and browser-test normal-mode field spawning before counting them.
