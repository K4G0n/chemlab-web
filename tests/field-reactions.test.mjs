import test from 'node:test';
import assert from 'node:assert/strict';
import { planFieldGasReaction, executeFieldGasReaction } from '../field-reactions.js';

test('a supported field gas reaction plans only the local stoichiometric cloud amount', () => {
  const match = planFieldGasReaction({
    gasId:'CO2',
    gasAmount:.4,
    ledger:{ components:{ BaO:1 } },
    conditions:{ temperatureK:293, pressureAtm:1 }
  });

  assert.equal(match.rule.id, 'barium-oxide-carbon-dioxide');
  assert.equal(match.componentId, 'BaO');
  assert.equal(match.plan.extent, .4);
  assert.equal(match.plan.remaining.CO2, 0);
  assert.equal(match.plan.remaining.BaO, .6);
  assert.equal(match.plan.products.BaCO3, .4);
});

test('field reaction consumes only overlapping cloud moles once and leaves remote gas intact', async () => {
  const { GasField } = await import('../gas-field.js');
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO2', 15, 15, .25);
  field.deposit('CO2', 25, 15, .15);
  field.deposit('CO2', 85, 85, .60);
  const ledger = { components:{ BaO:1 } };

  const result = executeFieldGasReaction({
    field, centerX:20, centerY:20, radius:20, ledger,
    conditions:{ temperatureK:293, pressureAtm:1 }
  });

  assert.equal(result.rule.id, 'barium-oxide-carbon-dioxide');
  assert.equal(result.componentId, 'BaO');
  assert.equal(result.plan.extent, .4);
  assert.equal(result.consumedGas, .4);
  assert.deepEqual(result.plan.remaining, { CO2:0, BaO:.6 });
  assert.deepEqual(result.plan.products, { BaCO3:.4 });
  assert.equal(Number(field.totalMoles('CO2').toFixed(12)), .6);
  assert.equal(executeFieldGasReaction({ field, centerX:20, centerY:20, radius:20, ledger, conditions:{ temperatureK:293, pressureAtm:1 } }), null);
});

test('local persistent thermal energy gates a field reaction without changing its conserved extent', async () => {
  const { GasField } = await import('../gas-field.js');
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO', 55, 55, 3);
  field.depositThermal(55, 55, 407);

  const result = executeFieldGasReaction({
    field, centerX:55, centerY:55, radius:10, ledger:{ components:{ Fe2O3:1 } },
    conditions:{ temperatureK:293, pressureAtm:1 }
  });

  assert.equal(result.rule.id, 'water-gas-reduction');
  assert.equal(result.plan.extent, 1);
  assert.equal(result.consumedGas, 3);
  assert.equal(field.totalMoles('CO'), 0);
  assert.deepEqual(result.plan.products, { Fe:2, CO2:3 });
});

test('trace cloud overlap stays inert rather than producing repeated microscopic products', async () => {
  const { GasField } = await import('../gas-field.js');
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO2', 15, 15, .005);
  const result = executeFieldGasReaction({
    field, centerX:15, centerY:15, radius:10, ledger:{ components:{ BaO:1 } },
    conditions:{ temperatureK:293, pressureAtm:1 }
  });

  assert.equal(result, null);
  assert.equal(field.totalMoles('CO2'), .005);
});
