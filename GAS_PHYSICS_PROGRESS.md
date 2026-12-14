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

- Researched: 40 / 100 for the new registry.
- Implemented in the new system: 40 / 100.
- Fully browser-tested in the new system: 40 / 100.

## Known legacy limitations

- Existing saved scenes with legacy Matter gas spheres retain their old representation; only new normal-mode gas spawns use the field.
- Field gas has no direct selection/inspection or dedicated local-temperature control.
- Only binary gas + material-ledger rules have been migrated in this first reaction slice; unary gas-field reactions and simultaneous multi-gas cloud reactions remain out of scope.
- Compound gas molar masses have not yet been curated for Air buoyancy; element gases use parsed atomic masses.
- The existing Matter gas contact paths still serve quantum-mode particles and legacy scenes.

## Sources

- NIST Chemistry WebBook phase data, first curated noble-gas batch: helium (CAS 7440-59-7), neon (7440-01-9), argon (7440-37-1), krypton (7439-90-9), and xenon (7440-63-3). The registry records a normal boiling point below 293 K for Ne/Ar/Kr/Xe and helium's critical point below 293 K, which establishes that each is gaseous at the sandbox's 293 K default.
- `gas-registry.js` keeps those reference values separate from its explicitly educational bounded diffusion coefficient.
- NIST Chemistry WebBook phase data, second molecular-gas batch: hydrogen (CAS 1333-74-0), nitrogen (7727-37-9), oxygen (7782-44-7), fluorine (7782-41-4), and chlorine (7782-50-5). Each record's normal boiling point is below 293 K; `F2` was added as an explicit gas-catalog record so every batch identity is spawnable.
- NIST Chemistry WebBook phase data, third molecular-gas batch: ammonia (CAS 7664-41-7), carbon monoxide (630-08-0), methane (74-82-8), ethene (74-85-1), and ethane (74-84-0). Each normal boiling-point record is below 293 K and each identity already has one non-duplicated gas catalog record.
- NIST Chemistry WebBook phase data, fourth gas batch: carbon dioxide (CAS 124-38-9; triple point 216.58 K), sulfur dioxide (7446-09-5; normal boiling point 263 K), hydrogen sulfide (7783-06-4; normal boiling point 212.87 K), nitrous oxide (10024-97-2; normal boiling point 184.7 K), and acetylene (74-86-2; normal boiling point 189 K). Each limit is below the sandbox's 293 K default; the CO₂ triple point documents that the liquid phase is unavailable at the default 1 atm setting. N₂O and C₂H₂ were added as explicit gas-catalog identities because the prior catalog contained only three of the five valid existing gases.
- NIST Chemistry WebBook phase data, fifth gas batch: ozone (CAS 10028-15-6; normal boiling point 161.1 K), sulfur hexafluoride (2551-62-4; 209.3 K), tetrafluoromethane (75-73-0; 145.2 K), nitrogen trifluoride (7783-54-2; 144 K), and chloromethane (74-87-3; 248.9 K). Each normal-boiling-point record is below the sandbox's 293 K default. All five were added as explicit gas-catalog identities with educational-only descriptions and no preparation or handling guidance.
- NIST Chemistry WebBook phase data, sixth covalent-gas batch: boron trifluoride (CAS 7637-07-2; normal boiling point 172.9 K), boron trichloride (10294-34-5; 285.6 K), phosphine (7803-51-2; 185.2 K), silane (7803-62-5; 161.3 K), and germane (7782-65-2; 185.2 K). Each normal-boiling-point record is below the sandbox's 293 K default. All five are explicit catalog identities with educational-only descriptions and no preparation or handling guidance.
- NIST Chemistry WebBook phase data, seventh light-hydrocarbon batch: propane (CAS 74-98-6; normal boiling point 231.1 K), propene (115-07-1; 225.6 K), butane (106-97-8; 273.0 K), isobutane (75-28-5; 262.0 K), and 1-butene (106-98-9; 266.8 K). Each normal-boiling-point record is below the sandbox's 293 K default. The catalog exposes all five only as conserved educational gas-field samples and contains no preparation or handling guidance.
- NIST Chemistry WebBook phase data, eighth volatile-molecule batch: methyl fluoride (CAS 593-53-3; normal boiling point 194.6 K), dimethyl ether (115-10-6; 248.2 K), vinyl chloride (75-01-4; 259.4 K), bromomethane (74-83-9; 276.9 K), and chloroethane (75-00-3; 285.5 K). Each normal-boiling-point record is below the sandbox's 293 K default. The catalog exposes all five only as conserved educational gas-field samples and contains no preparation or handling guidance.

## Latest verified batch

- TDD RED: added `tests/gas-registry.test.mjs`; it failed first because `gas-registry.js` did not exist. A second vertical test then failed because field-profile selection did not exist.
- TDD GREEN: added the five source-backed identities (He, Ne, Ar, Kr, Xe), their molar masses, phase-limit evidence, and bounded simulation-only diffusion. Normal-mode field profiles now prefer curated values while existing catalog gases retain their current fallback behavior.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (10 tests); full `node --test tests/*.test.mjs` passed (166 tests). `node --check game.js`, `node --check gas-registry.js`, and `git diff --check` passed.
- Browser on a fresh local origin: selected each of the five gases from the visible Elements catalog and used E-to-spawn in Normal Mode. The HUD reached `5.000 mol GAS`; the app's Save snapshot recorded no Matter bodies, `airEnabled:false`, and exactly `1.000 mol` each of He, Ne, Ar, Kr, and Xe in the conserved field.
- TDD RED: added a failing runtime-commit test for local field-gas consumption; the test initially failed because `executeFieldGasReaction` did not exist. Added a second RED test after browser playtesting exposed microscopic tail products; it failed until trace overlaps were explicitly made inert.
- TDD GREEN: a field reaction plans from the local cloud only, consumes the planned gas coefficient exactly once, applies the matching ledger-component remainder, emits ledger-backed products, and records the existing notebook format. A 0.010 mol minimum reaction extent prevents diffused traces from repeatedly creating tiny bodies.
- Tests: focused `node --test tests/field-reactions.test.mjs tests/gas-field.test.mjs` passed (10 tests); full `node --test tests/*.test.mjs` passed (163 tests). Module-grammar syntax checks for `game.js` and `field-reactions.js`, plus `git diff --check`, passed.
- Browser on a fresh local origin: used the visible Compounds catalog and E-to-spawn input to place CO₂ and BaO at the same canvas location. The reaction toast reported `BaO + CO₂ → BaCO₃`; Save captured one BaCO3 body at `0.9999999999999999 mol` and `0` gas moles. This validates normal-mode runtime cloud consumption rather than only the pure planner.
- TDD RED: added the second-batch registry/catalog test and ran it before implementation; it failed because the batch was absent. After adding the five records, the original first-batch assertion exposed its full-registry assumption and was corrected to assert only its owned batch.
- TDD GREEN: added NIST-backed H₂, N₂, O₂, F₂, and Cl₂ profiles. Added the missing F₂ compound catalog item, allowing all five molecular identities to spawn as conserved normal-mode field gas. The bounded coefficients are explicitly educational simulation values.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (11 tests); full `node --test tests/*.test.mjs` passed (167 tests). `node --check gas-registry.js`, `node --check chemistry.js`, `node --input-type=module --check < game.js`, and `git diff --check` passed.
- Browser on a fresh local origin: used the visible Compounds catalog and cursor-accurate E-to-spawn input to place H₂, N₂, O₂, F₂, and Cl₂ in Normal Mode. The saved snapshot recorded Air OFF, `0` Matter bodies, exactly `1.000 mol` for each field identity, and `5.000 mol` total across four diffusing cells. This validates that one spawn per curated gas is conserved cloud quantity rather than duplicated spheres.
- TDD RED: added the third-batch catalog/profile test and ran it before implementation; it failed because the requested five registry entries were absent. The green run exposed an older second-batch test that incorrectly owned the entire registry; it was narrowed to its five-entry slice before re-running the full suite.
- TDD GREEN: added NIST-backed NH₃, CO, CH₄, C₂H₄, and C₂H₆ profiles. All five were already single, spawnable catalog gases, so no unrelated catalog records were changed. Their diffusion coefficients remain explicitly bounded educational simulation values.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (12 tests); full `node --test tests/*.test.mjs` passed (168 tests). `node --check gas-registry.js`, `node --input-type=module --check < game.js`, and `git diff --check` passed.
- Browser on a fresh local origin: selected each new identity from the visible Compounds catalog and spawned it with E in Normal Mode. The saved snapshot recorded Air OFF, `0` Matter bodies, per-identity conserved amounts of approximately `1.000 mol` (floating-point equivalent), and `5.000 mol` total in the field.
- TDD RED: added the fourth-batch registry/catalog test and ran it before implementation; it failed because the requested registry slice was empty. The green implementation exposed old tests that asserted the prior total registry length and treated CO₂ as an uncurated fallback; those assertions were narrowed to their owned batch and updated to the new curated CO₂ profile.
- TDD GREEN: added NIST-backed CO₂, SO₂, H₂S, N₂O, and C₂H₂ field profiles. CO₂, SO₂, and H₂S already had valid single gas catalog identities; N₂O and C₂H₂ were added as explicit safe educational gas-field catalog records. Bounded diffusion remains a simulation-only coefficient.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (13 tests); full `node --test tests/*.test.mjs` passed (169 tests). `node --check gas-registry.js`, `node --check chemistry.js`, `node --input-type=module --check < game.js`, and `git diff --check` passed.
- Browser on a fresh local origin: each fourth-batch species was visible in the Compounds catalog, selected through the live UI, and spawned in Normal Mode using pointer move plus E. Save recorded Air OFF, `0` Matter bodies, and `5.000 mol` total across the field: CO₂ `0.9999999999`, SO₂ `0.9999999999`, H₂S `0.9999999999`, N₂O `0.9999999999`, C₂H₂ `0.9999999999` mol (floating-point equivalents of 1 mol each).
- TDD RED: added the fifth-batch registry/catalog test and ran it before implementation; it failed because the fifth registry slice was empty. The first green focused run exposed the fourth batch's stale whole-registry length assertion, which was narrowed to its owned slice before re-running.
- TDD GREEN: added NIST-backed O₃, SF₆, CF₄, NF₃, and CH₃Cl field profiles plus explicit single catalog records. Their bounded diffusion coefficients remain simulation-only values; the catalog descriptions keep the representation educational and provide no preparation guidance.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (14 tests); full `node --test tests/*.test.mjs` passed (170 tests). `node --check gas-registry.js`, `node --check chemistry.js`, `node --input-type=module --check < game.js`, and `git diff --check` passed.
- Browser on a fresh local origin: each fifth-batch species was visible in the Compounds catalog, selected through the live UI, and spawned in Normal Mode using pointer move plus E. The HUD reached `5.000 mol GAS`; the app's Save snapshot recorded Air OFF, `0` Matter bodies, 87 diffusing field cells, and per-identity conserved amounts of O₃ `0.9999999999872689`, SF₆ `0.9999999999963`, CF₄ `0.9999999999909697`, NF₃ `0.9999999999910096`, and CH₃Cl `0.9999999999872689` mol (`4.999999999952817` mol total; floating-point equivalents of 1 mol each).
- TDD RED: added the sixth-batch registry/catalog test and ran it before implementation; it failed because the requested slice was empty. The first green run exposed the fifth batch's stale whole-registry count assertion, which was narrowed to its owned five-entry slice before re-running.
- TDD GREEN: added NIST-backed BF₃, BCl₃, PH₃, SiH₄, and GeH₄ profiles and five explicit, single gas catalog records. Bounded diffusion coefficients remain educational simulation values; the catalog provides no preparation or handling guidance.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (15 tests); full `node --test tests/*.test.mjs` passed (171 tests). `node --check gas-registry.js`, `node --check chemistry.js`, `node --input-type=module --check < game.js`, and `git diff --check` passed.
- Browser on a fresh local origin: each sixth-batch species was visible in the Compounds catalog, selected through the live UI, and spawned in Normal Mode using pointer move plus E. Save recorded Air OFF, `0` Matter bodies, 220 diffusing field cells, and per-identity conserved amounts of BF₃ `0.9999999960953517`, BCl₃ `0.9999999964458266`, PH₃ `0.9999999957175596`, SiH₄ `0.9999999957636355`, and GeH₄ `0.999999996237821` mol (`4.999999980260194` mol total; floating-point equivalents of 1 mol each).
- TDD RED: added the seventh-batch registry/catalog test and ran it before implementation; it failed because registry positions 30–34 were empty. The first green focused run exposed the sixth batch's stale whole-registry count assertion, which was narrowed to its owned five-entry slice before rerunning.
- TDD GREEN: added NIST-backed propane, propene, butane, isobutane, and 1-butene profiles plus five explicit, single educational gas catalog records. Their bounded diffusion values remain simulation-only coefficients.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (16 tests); full `node --test tests/*.test.mjs` passed (172 tests). `node --check gas-registry.js`, `node --check chemistry.js`, `node --input-type=module --check < game.js`, and `git diff --check` passed.
- Browser on a fresh local origin: each seventh-batch species was visible in the Compounds catalog, selected through the live UI, and spawned with cursor movement plus E in Normal Mode. The HUD reached `5.000 mol GAS`; Save recorded Air OFF, `0` Matter bodies, one conserved field cell, and exactly `1.000 mol` each of C₃H₈, C₃H₆, C₄H₁₀, i-C₄H₁₀, and 1-C₄H₈ (`5.000 mol` total).
- TDD RED: added the eighth-batch registry/catalog test and ran it before implementation; it failed because registry positions 35–39 were empty. The first green focused run exposed the seventh batch's stale whole-registry count assertion, which was narrowed to its owned five-entry slice before rerunning.
- TDD GREEN: added NIST-backed methyl fluoride, dimethyl ether, vinyl chloride, bromomethane, and chloroethane profiles plus five explicit, single educational gas catalog records. Their bounded diffusion values remain simulation-only coefficients.
- Tests: focused `node --test tests/gas-registry.test.mjs tests/gas-field.test.mjs` passed (17 tests); full `node --test tests/*.test.mjs` passed (173 tests). `node --check gas-registry.js`, `node --check chemistry.js`, `node --input-type=module --check < game.js`, `git diff --check`, and direct NIST boiling-point-table availability checks for all five records passed.
- Browser on a fresh local origin: all eighth-batch species were visible in the Compounds catalog, selected through the live UI, and spawned with cursor movement plus E in Normal Mode. The HUD reached `5.000 mol GAS`; Save recorded Air OFF, `0` Matter bodies, and exactly `1.000 mol` each of CH₃F, CH₃OCH₃, C₂H₃Cl, CH₃Br, and C₂H₅Cl (`5.000 mol` total) in five conserved field cells.

## Exact next step

Curate a ninth source-backed batch of five unique room-temperature gas species, adding an explicit catalog record only where no valid non-duplicated identity exists, then repeat the registry, field-profile, and browser-spawn checks before increasing the count.
