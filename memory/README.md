# CHEMLAB Working Memory

This directory preserves durable project context across interrupted agent sessions.

## Current baseline

- Branch: `main`
- Latest published commit: `ad4efaf` — contact-only reactions and editable condition controls.
- Public site: `https://k4g0n.github.io/chemlab-web/`
- Normal Mode is the current focus. Quantum Mode is not being expanded in this work slice.

## Active requested work: normal-mode gas physics

The next implementation slice must add:

1. An **Air** on/off environment option. Air is an invisible environment medium, not a visible spawned sample.
2. Spreadable normal-mode gases: use diffuse multi-particle clouds rather than one rendered sphere.
3. Gas motion behavior:
   - with Air enabled, light gases rise and dense gases sink using a stable educational buoyancy approximation;
   - with Air disabled, gases receive no buoyancy and remain subject to normal simulation gravity;
   - thermal diffusion must keep cloud particles spreading rather than acting like solids.
4. Gas visibility:
   - gases with a real visible color use an appropriate rendered color;
   - colorless gases render as 50% transparent white;
   - air remains invisible.
5. Persist the air setting in save/load and expose it truthfully in the UI/inspector/help.
6. Verify both contact chemistry behavior and the new gas behavior in a real browser before publishing.

## Work already started, not integrated

Two untracked files implement and test pure gas-behavior rules:

- `gas-physics.js`
- `tests/gas-physics.test.mjs`

The focused test is green:

```text
3 passing: cloud particle count, appearance colors/opacity, air buoyancy direction
```

These files are not committed and are not yet wired into `game.js`, `index.html`, persistence, or browser physics.

## Guardrails

- Reactions must only execute for actual touching/contact-connected samples.
- Keep chemistry educational and rule-based; do not imply laboratory fidelity.
- Use test-first development for new behavior.
- Do not add fake controls: every UI option must change runtime behavior.
- Do not claim a gas feature is done until a browser test verifies both Air-on and Air-off behavior.
