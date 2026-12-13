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
- [x] Add basic vacuum spreading and Air-enabled mass-dependent buoyancy in the field. Temperature scaling is in the field model; drag and fan advection are not yet integrated.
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

- TDD RED: added failing tests for explicit Air environment snapshot/restore and for a single normal-mode conserved gas deposit; both failed before their implementation.
- TDD GREEN: focused `node --test tests/gas-field.test.mjs tests/ui-behaviors.test.mjs` passed (7 tests); full `node --test tests/*.test.mjs` passed (157 tests).
- Syntax and diff checks: `node --check game.js`, `gas-field.js`, and `ui-behaviors.js`; `git diff --check` all passed.
- Browser on a fresh local origin: Air control initially displayed OFF; selecting Hydrogen and pressing E created exactly `1.000 mol GAS` with the visible diffuse grid cloud. Enabling Air, Save, disabling it, then Load restored Air to ON; saved field totaled `0.9999999999754215 mol` after diffusion (floating-point rounding only).

## Exact next step

Write and run a failing field test for fan advection that moves a conserved cloud only while an enabled fan applies a local vector, then wire live fan positions into the normal-mode field. Keep gas reactions out of this batch until transport is complete.
