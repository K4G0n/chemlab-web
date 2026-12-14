import test from 'node:test';
import assert from 'node:assert/strict';
import { AIR_COMPOSITION, GasField, createEnvironment, fieldConditionsAt, inspectGasAtPoint, migrateLegacyGasClouds, phaseGateAtConditions, restoreEnvironment, serializeEnvironment, setAirEnabled } from '../gas-field.js';

test('environment starts as vacuum and air toggling is idempotent without touching spawned gas', () => {
  const environment = createEnvironment();
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('H2', 50, 50, 1);

  assert.equal(environment.airEnabled, false);
  assert.equal(environment.backgroundAirMoles, 0);
  assert.equal(field.totalMoles('H2'), 1);

  setAirEnabled(environment, true);
  assert.equal(environment.airEnabled, true);
  assert.equal(environment.backgroundAirMoles, 0);
  assert.equal(environment.composition.N2, AIR_COMPOSITION.N2);
  assert.equal(field.totalMoles('H2'), 1);

  setAirEnabled(environment, true);
  assert.equal(environment.backgroundAirMoles, 0);
  assert.equal(field.totalMoles('H2'), 1);

  setAirEnabled(environment, false);
  assert.equal(environment.airEnabled, false);
  assert.equal(environment.backgroundAirMoles, 0);
  assert.equal(field.totalMoles('H2'), 1);
});

test('air environment serializes as an explicit off default and restores an enabled atmosphere', () => {
  assert.deepEqual(serializeEnvironment(createEnvironment()), { airEnabled:false });
  const restored = restoreEnvironment({ airEnabled:true });
  assert.equal(restored.airEnabled, true);
  assert.equal(restored.backgroundAirMoles, 0);
  assert.deepEqual(restored.composition, AIR_COMPOSITION);
  assert.deepEqual(serializeEnvironment(restored), { airEnabled:true });
});

test('a one-mole cloud spreads through vacuum without creating or losing substance', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('H2', 50, 50, 1);
  field.step({ dt:1, temperatureK:293, airEnabled:false, species:{ H2:{ diffusion:0.2, molarMass:2.016 } } });

  assert.equal(Number(field.totalMoles('H2').toFixed(12)), 1);
  assert.ok(field.activeCells('H2').length > 1);
});

test('a field gas below its one-atmosphere phase limit remains a conserved condensed cell until reheated', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO2', 55, 55, 1);
  const profile = { CO2:{ diffusion:.2, molarMass:44.01, phaseLimitK:216.58, phaseLimitKind:'triple point' } };

  field.step({ dt:1, temperatureK:200, pressureAtm:1, airEnabled:false, species:profile });
  assert.equal(field.activeCells('CO2').length, 1);
  assert.equal(field.inspectAtPoint(55, 55, { temperatureK:200, pressureAtm:1, species:profile }).species.CO2, 1);

  field.step({ dt:1, temperatureK:293, pressureAtm:1, airEnabled:false, species:profile });
  assert.ok(field.activeCells('CO2').length > 1);
  assert.equal(Number(field.totalMoles('CO2').toFixed(12)), 1);
});

test('atmospheric buoyancy biases light and dense gases in opposite directions while conserving each species', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('H2', 50, 50, 1);
  field.deposit('Xe', 50, 50, 1);
  field.step({ dt:1, temperatureK:293, airEnabled:true, species:{ H2:{ diffusion:0, molarMass:2.016 }, Xe:{ diffusion:0, molarMass:131.293 } } });

  assert.ok(field.centerOfMass('H2').y < 55);
  assert.ok(field.centerOfMass('Xe').y > 55);
  assert.equal(Number(field.totalMoles('H2').toFixed(12)), 1);
  assert.equal(Number(field.totalMoles('Xe').toFixed(12)), 1);
});

test('an enabled local fan advects a conserved gas cloud only within its airflow zone', () => {
  const field = new GasField({ minX:0, minY:0, maxX:200, maxY:100, cellSize:10 });
  field.deposit('H2', 50, 50, 1);
  field.deposit('He', 150, 50, 1);

  field.step({
    dt:1,
    temperatureK:293,
    airEnabled:false,
    species:{ H2:{ diffusion:0 }, He:{ diffusion:0 } },
    fans:[{ x:50, y:50, radius:40, velocity:{ x:30, y:0 } }]
  });

  assert.ok(field.centerOfMass('H2').x > 55);
  assert.equal(field.centerOfMass('He').x, 155);
  assert.equal(Number(field.totalMoles('H2').toFixed(12)), 1);
  assert.equal(Number(field.totalMoles('He').toFixed(12)), 1);
});

test('air drag attenuates fan transport while retaining every mole in the field', () => {
  const stepWithAir = airEnabled => {
    const field = new GasField({ minX:0, minY:0, maxX:200, maxY:100, cellSize:10 });
    field.deposit('N2', 50, 50, 1);
    field.step({
      dt:1,
      temperatureK:293,
      airEnabled,
      species:{ N2:{ diffusion:0, molarMass:28.97 } },
      fans:[{ x:50, y:50, radius:40, velocity:{ x:30, y:0 } }]
    });
    return field;
  };
  const vacuum = stepWithAir(false);
  const atmosphere = stepWithAir(true);

  assert.ok(atmosphere.centerOfMass('N2').x > 55);
  assert.ok(atmosphere.centerOfMass('N2').x < vacuum.centerOfMass('N2').x);
  assert.equal(Number(atmosphere.totalMoles('N2').toFixed(12)), 1);
  assert.equal(Number(vacuum.totalMoles('N2').toFixed(12)), 1);
});

test('localized field consumption withdraws a nearby gas quantity exactly once without touching remote cloud cells', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO2', 15, 15, .25);
  field.deposit('CO2', 25, 15, .15);
  field.deposit('CO2', 85, 85, .60);

  assert.equal(field.consumeWithinRadius('CO2', 20, 20, 20, 1), .4);
  assert.equal(Number(field.totalMoles('CO2').toFixed(12)), .6);
  assert.equal(field.consumeWithinRadius('CO2', 20, 20, 20, 1), 0);
  assert.equal(Number(field.totalMoles('CO2').toFixed(12)), .6);
  assert.equal(field.activeCells('CO2').length, 1);
});

test('field inspection reports a stable cell, world position, and all conserved gas species without changing the field', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO2', 15, 15, .75);
  field.deposit('N2', 15, 15, .25);

  const inspection = inspectGasAtPoint(field, 19, 11);

  assert.deepEqual(inspection, {
    cell:{ x:1, y:1 },
    position:{ x:15, y:15 },
    species:{ CO2:.75, N2:.25 },
    totalMoles:1,
    globalTemperatureK:293,
    thermalEnergy:0,
    temperatureK:293
  });
  assert.equal(field.totalMoles('CO2'), .75);
  assert.equal(field.totalMoles('N2'), .25);
  assert.equal(inspectGasAtPoint(field, 99, 99), null);
});

test('localized thermal zones are visible in gas inspection and change field diffusion without changing molar quantity', () => {
  const thermalZones = [{ x:55, y:55, radius:30, deltaK:207 }];
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  const control = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('He', 55, 55, 1);
  control.deposit('He', 55, 55, 1);

  const inspection = inspectGasAtPoint(field, 55, 55, { temperatureK:293, thermalZones });
  assert.equal(inspection.temperatureK, 500);
  assert.equal(inspection.globalTemperatureK, 293);

  field.step({ dt:1, temperatureK:293, airEnabled:false, species:{ He:{ diffusion:.2 } }, thermalZones });
  control.step({ dt:1, temperatureK:293, airEnabled:false, species:{ He:{ diffusion:.2 } } });

  const heatedCenter = field.activeCells('He').find(cell => cell.x === 5 && cell.y === 5).amount;
  const controlCenter = control.activeCells('He').find(cell => cell.x === 5 && cell.y === 5).amount;
  assert.ok(heatedCenter < controlCenter);
  assert.equal(Number(field.totalMoles('He').toFixed(12)), 1);
  assert.equal(Number(control.totalMoles('He').toFixed(12)), 1);
});

test('stored thermal energy persists, conducts between field cells, and changes local temperature without changing gas moles', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.deposit('CO2', 55, 55, 1);
  field.depositThermal(55, 55, 140);

  const before = inspectGasAtPoint(field, 55, 55, { temperatureK:293 });
  assert.equal(before.temperatureK, 433);
  assert.equal(before.thermalEnergy, 140);

  field.step({ dt:1, temperatureK:293, airEnabled:false, species:{ CO2:{ diffusion:0 } } });
  assert.equal(Number(field.totalThermalEnergy().toFixed(12)), 140);
  assert.ok(field.activeThermalCells().length > 1);
  assert.equal(field.totalMoles('CO2'), 1);

  const restored = GasField.restore(field.serialize());
  const after = inspectGasAtPoint(restored, 55, 55, { temperatureK:293 });
  assert.equal(Number(restored.totalThermalEnergy().toFixed(12)), 140);
  assert.equal(restored.totalMoles('CO2'), 1);
  assert.ok(after.temperatureK > 293);
});

test('field reaction conditions use a local persistent thermal value while preserving global pressure', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.depositThermal(55, 55, 407);

  assert.deepEqual(fieldConditionsAt(field, 55, 55, { temperatureK:293, pressureAtm:1.25 }), {
    temperatureK:700,
    pressureAtm:1.25
  });
  assert.deepEqual(fieldConditionsAt(field, 5, 5, { temperatureK:293, pressureAtm:1.25 }), {
    temperatureK:293,
    pressureAtm:1.25
  });
});

test('thermal tool sources add signed energy to the persistent field without creating gas', () => {
  const field = new GasField({ minX:0, minY:0, maxX:100, maxY:100, cellSize:10 });
  field.applyThermalSources([
    { x:50, y:50, radius:20, energyPerSecond:70 },
    { x:50, y:50, radius:20, energyPerSecond:-55 }
  ], 2);

  assert.equal(field.totalThermalEnergy(), 30);
  assert.ok(field.activeThermalCells().length > 1);
  assert.equal(field.activeCells().length, 0);
});

test('legacy normal-mode four-circle gas spawns migrate into one conserved mole without retaining Matter bodies', () => {
  const field = new GasField({ minX:0, minY:0, maxX:200, maxY:100, cellSize:10 });
  const bodies = [
    { representation:'gas-cloud', position:{ x:45, y:50 }, item:{ kind:'compound', data:{ id:'CO2' } } },
    { representation:'gas-cloud', position:{ x:55, y:50 }, item:{ kind:'compound', data:{ id:'CO2' } } },
    { representation:'gas-cloud', position:{ x:45, y:60 }, item:{ kind:'compound', data:{ id:'CO2' } } },
    { representation:'gas-cloud', position:{ x:55, y:60 }, item:{ kind:'compound', data:{ id:'CO2' } } },
    { representation:'solid-chunk', position:{ x:150, y:50 }, item:{ kind:'compound', data:{ id:'BaO' } } }
  ];

  const migrated = migrateLegacyGasClouds(field, bodies, body => body.item.data.id);

  assert.equal(migrated.migratedBodies, 4);
  assert.equal(migrated.migratedMoles, 1);
  assert.equal(Number(field.totalMoles('CO2').toFixed(12)), 1);
  assert.deepEqual(migrated.bodies.map(body => body.item.data.id), ['BaO']);
});

test('phase gate uses its documented reference pressure and leaves unsupported pressure conditions gaseous', () => {
  const profile = { phaseLimitK:216.58, phaseLimitKind:'triple point', phaseReferencePressureAtm:5.11 };

  assert.deepEqual(phaseGateAtConditions(profile, { temperatureK:200, pressureAtm:5.11 }), {
    available:true,
    condensed:true,
    phaseLimitK:216.58,
    phaseLimitKind:'triple point',
    referencePressureAtm:5.11
  });
  assert.deepEqual(phaseGateAtConditions(profile, { temperatureK:200, pressureAtm:1 }), {
    available:false,
    condensed:false,
    phaseLimitK:216.58,
    phaseLimitKind:'triple point',
    referencePressureAtm:5.11
  });
});

test('a source-bounded Antoine sublimation curve gates CO2 across supported pressures without extrapolating outside its range', () => {
  const profile = {
    phaseBoundary:{
      kind:'sublimation',
      model:'Antoine',
      pressureUnit:'bar',
      temperatureRangeK:[154.26, 195.89],
      A:6.81228,
      B:1301.679,
      C:-3.494
    }
  };

  const condensed = phaseGateAtConditions(profile, { temperatureK:195, pressureAtm:1.1 });
  assert.equal(condensed.available, true);
  assert.equal(condensed.condensed, true);
  assert.equal(condensed.phaseLimitKind, 'sublimation');
  assert.equal(Number(condensed.equilibriumPressureAtm.toFixed(3)), 1.022);

  const gaseous = phaseGateAtConditions(profile, { temperatureK:195, pressureAtm:.5 });
  assert.equal(gaseous.available, true);
  assert.equal(gaseous.condensed, false);

  const outside = phaseGateAtConditions(profile, { temperatureK:200, pressureAtm:1 });
  assert.equal(outside.available, false);
  assert.equal(outside.condensed, false);
  assert.equal(outside.equilibriumPressureAtm, null);
});

test('the CO2 reference-point gate treats the documented triple point as a condensed boundary', () => {
  const profile = { phaseLimitK:216.58, phaseLimitKind:'triple point', phaseReferencePressureAtm:5.11 };

  assert.equal(phaseGateAtConditions(profile, { temperatureK:216.58, pressureAtm:5.11 }).condensed, true);
});

test('a source-bounded CO2 liquid-vapor correlation takes over above the triple point without extrapolating past the critical point', () => {
  const profile = {
    phaseBoundaries:[{
      kind:'liquid-vapor',
      model:'SpanWagnerVaporPressure',
      pressureUnit:'MPa',
      temperatureRangeK:[216.58, 304.1282],
      criticalTemperatureK:304.1282,
      criticalPressure:7.3773,
      terms:[[-7.0602087, 1], [1.9391218, 1.5], [-1.6463597, 2], [-3.2995634, 4]]
    }]
  };

  const condensed = phaseGateAtConditions(profile, { temperatureK:273.15, pressureAtm:35 });
  assert.equal(condensed.available, true);
  assert.equal(condensed.condensed, true);
  assert.equal(condensed.phaseLimitKind, 'liquid-vapor');
  assert.equal(Number(condensed.equilibriumPressureAtm.toFixed(3)), 34.395);

  const gaseous = phaseGateAtConditions(profile, { temperatureK:273.15, pressureAtm:30 });
  assert.equal(gaseous.available, true);
  assert.equal(gaseous.condensed, false);

  const triple = phaseGateAtConditions(profile, { temperatureK:216.58, pressureAtm:5.11 });
  assert.equal(triple.condensed, true);
  assert.equal(Number(triple.equilibriumPressureAtm.toFixed(3)), 5.109);

  const critical = phaseGateAtConditions(profile, { temperatureK:304.1282, pressureAtm:72.8 });
  assert.equal(critical.available, false);
  assert.equal(critical.condensed, false);
  assert.equal(critical.equilibriumPressureAtm, null);

  const supercritical = phaseGateAtConditions(profile, { temperatureK:304.2, pressureAtm:80 });
  assert.equal(supercritical.available, false);
  assert.equal(supercritical.equilibriumPressureAtm, null);
});
