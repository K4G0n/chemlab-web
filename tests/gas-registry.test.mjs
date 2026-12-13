import test from 'node:test';
import assert from 'node:assert/strict';
import { CURATED_ROOM_TEMPERATURE_GASES, fieldGasProfile, gasRegistryProfile } from '../gas-registry.js';

test('first curated gas batch contains five unique noble-gas identities that are gaseous at 293 K', () => {
  const ids = CURATED_ROOM_TEMPERATURE_GASES.map(gas => gas.id);
  assert.deepEqual(ids, ['He', 'Ne', 'Ar', 'Kr', 'Xe']);
  assert.equal(new Set(ids).size, 5);
  for (const gas of CURATED_ROOM_TEMPERATURE_GASES) {
    assert.equal(gas.state, 'gas');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(['normal boiling point', 'critical point'].includes(gas.phaseLimitKind));
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
  }
});

test('curated gas profiles supply the field with source-backed molar mass and bounded simulation diffusion', () => {
  const helium = gasRegistryProfile('He');
  const xenon = gasRegistryProfile('Xe');
  assert.equal(helium.molarMass, 4.002602);
  assert.equal(xenon.molarMass, 131.293);
  assert.equal(CURATED_ROOM_TEMPERATURE_GASES.find(gas => gas.id === 'Kr').phaseLimitK, 119.78);
  assert.equal(CURATED_ROOM_TEMPERATURE_GASES.find(gas => gas.id === 'Xe').phaseLimitK, 165.02);
  assert.ok(helium.diffusion > xenon.diffusion);
  assert.equal(gasRegistryProfile('CO2'), null);
});

test('field profile prefers curated values while retaining existing catalog gas fallbacks', () => {
  assert.deepEqual(fieldGasProfile('Ar', { molarMass:999, diffusion:.01 }), { molarMass:39.948, diffusion:.16 });
  assert.deepEqual(fieldGasProfile('CO2', { molarMass:44.01, diffusion:.11 }), { molarMass:44.01, diffusion:.11 });
});
