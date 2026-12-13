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
- [x] Add basic vacuum spreading and Air-enabled mass-dependent buoyancy in the field. Temperature scaling and enabled local fan advection are in the field model; atmospheric drag is not yet integrated.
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

- TDD RED: added a failing field test showing that an enabled local fan must move only a nearby conserved cloud while leaving an out-of-range cloud unchanged; it failed before fan advection existed.
- TDD GREEN: the fan now supplies a local, angle-aware grid velocity to normal-mode gas. Advection transfers cell quantities without creating or losing moles; disabled fans supply no flow.
- Tests: focused `node --test tests/gas-field.test.mjs tests/ui-behaviors.test.mjs` passed (8 tests); full `node --test tests/*.test.mjs` passed (158 tests).
- Browser on a fresh local origin: spawned the live Airflow fan, then deposited Hydrogen inside its enabled radius. The HUD remained `1.000 mol GAS`; the Save snapshot after two seconds retained `0.999999996196039 mol` and showed its center at x `570.6171529661933` from an x=440 deposit, with the fan enabled at x=500. This confirms the published runtime transport path rather than a field-only test.

## Exact next step

Write and run a failing field test for the remaining atmosphere-dependent drag behavior, then implement the smallest conserved field rule. Keep gas reactions out of that batch until transport is complete.
