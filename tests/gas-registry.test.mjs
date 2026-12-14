import test from 'node:test';
import assert from 'node:assert/strict';
import { CURATED_ROOM_TEMPERATURE_GASES, fieldGasProfile, gasRegistryProfile, isCuratedFieldGas } from '../gas-registry.js';
import { COMPOUNDS } from '../chemistry.js';

test('first curated gas batch contains five unique noble-gas identities that are gaseous at 293 K', () => {
  const ids = CURATED_ROOM_TEMPERATURE_GASES.slice(0, 5).map(gas => gas.id);
  assert.deepEqual(ids, ['He', 'Ne', 'Ar', 'Kr', 'Xe']);
  assert.equal(new Set(ids).size, 5);
  for (const gas of CURATED_ROOM_TEMPERATURE_GASES.slice(0, 5)) {
    assert.equal(gas.state, 'gas');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(['normal boiling point', 'critical point'].includes(gas.phaseLimitKind));
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
  }
});

test('second curated gas batch contains five distinct catalog gas molecules with NIST phase evidence', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(5, 10);
  assert.deepEqual(batch.map(gas => gas.id), ['H2', 'N2', 'O2', 'F2', 'Cl2']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
  }
  assert.equal(batch.find(gas => gas.id === 'Cl2').phaseLimitK, 239.11);
  for (const gas of batch) assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
});

test('third curated gas batch contains five distinct existing catalog gases with NIST boiling-point evidence', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(10, 15);
  assert.deepEqual(batch.map(gas => gas.id), ['NH3', 'CO', 'CH4', 'C2H4', 'C2H6']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'CH4').phaseLimitK, 111);
});

test('fourth curated gas batch adds five unique room-temperature field gases with NIST phase evidence', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(15, 20);
  assert.deepEqual(batch.map(gas => gas.id), ['CO2', 'SO2', 'H2S', 'N2O', 'C2H2']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'CO2').phaseLimitKind, 'triple point');
  assert.equal(batch.find(gas => gas.id === 'C2H2').phaseLimitK, 189);
});

test('fifth curated gas batch adds five unique source-backed molecular gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(20, 25);
  assert.deepEqual(batch.map(gas => gas.id), ['O3', 'SF6', 'CF4', 'NF3', 'CH3Cl']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'CH3Cl').phaseLimitK, 248.9);
});

test('sixth curated gas batch adds five unique source-backed covalent gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(25, 30);
  assert.deepEqual(batch.map(gas => gas.id), ['BF3', 'BCl3', 'PH3', 'SiH4', 'GeH4']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'BF3').phaseLimitK, 172.9);
  assert.equal(batch.find(gas => gas.id === 'SiH4').phaseLimitK, 161.3);
});

test('seventh curated gas batch adds five distinct light hydrocarbons as source-backed spawnable field gases', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(30, 35);
  assert.deepEqual(batch.map(gas => gas.id), ['C3H8', 'C3H6', 'C4H10', 'iC4H10', 'C4H8_1']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C3H8').phaseLimitK, 231.1);
  assert.equal(batch.find(gas => gas.id === 'C4H8_1').phaseLimitK, 266.8);
});

test('eighth curated gas batch adds five distinct volatile molecular gases as source-backed spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(35, 40);
  assert.deepEqual(batch.map(gas => gas.id), ['CH3F', 'CH3OCH3', 'CH2CHCl', 'CH3Br', 'C2H5Cl']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'CH3F').phaseLimitK, 194.6);
  assert.equal(batch.find(gas => gas.id === 'C2H5Cl').phaseLimitK, 285.5);
});

test('ninth curated gas batch adds five distinct source-backed fluorinated gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(40, 45);
  assert.deepEqual(batch.map(gas => gas.id), ['CHF3', 'CH2F2', 'CCl2F2', 'C2HF5', 'C2H2F4']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'CH2F2').phaseLimitK, 221.6);
  assert.equal(batch.find(gas => gas.id === 'C2H2F4').phaseLimitK, 246.6);
});

test('tenth curated gas batch adds five distinct unsaturated hydrocarbons as source-backed spawnable field gases', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(45, 50);
  assert.deepEqual(batch.map(gas => gas.id), ['C4H6_13', 'iC4H8', 'transC4H8_2', 'cisC4H8_2', 'C3H4']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C4H6_13').phaseLimitK, 268.6);
  assert.equal(batch.find(gas => gas.id === 'C3H4').phaseLimitK, 250);
});

test('eleventh curated gas batch adds five distinct volatile fluorinated and branched-hydrocarbon gases as source-backed field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(50, 55);
  assert.deepEqual(batch.map(gas => gas.id), ['C2H5F', 'C2H4F2_11', 'CClF3', 'C2H3F3_111', 'neoC5H12']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C2H3F3_111').phaseLimitK, 226.45);
  assert.equal(batch.find(gas => gas.id === 'neoC5H12').phaseLimitK, 282.6);
});

test('twelfth curated gas batch adds five distinct fluorinated and fluoroalkene gases as source-backed field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(55, 60);
  assert.deepEqual(batch.map(gas => gas.id), ['C2F6', 'C3F8', 'C2H3F', 'C2F4', 'C3F6']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C2F6').phaseLimitK, 195);
  assert.equal(batch.find(gas => gas.id === 'C3F6').phaseLimitK, 244);
});

test('thirteenth curated gas batch adds five distinct cyclic and unsaturated hydrocarbons as source-backed field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(60, 65);
  assert.deepEqual(batch.map(gas => gas.id), ['allene', 'cycloC3H6', 'cycloC4H8', 'C4H6_1yne', 'C4H4_vinylacetylene']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'allene').phaseLimitK, 240);
  assert.equal(batch.find(gas => gas.id === 'C4H4_vinylacetylene').phaseLimitK, 276.15);
});

test('curated gas profiles supply the field with source-backed molar mass and bounded simulation diffusion', () => {
  const helium = gasRegistryProfile('He');
  const xenon = gasRegistryProfile('Xe');
  assert.equal(helium.molarMass, 4.002602);
  assert.equal(xenon.molarMass, 131.293);
  assert.equal(CURATED_ROOM_TEMPERATURE_GASES.find(gas => gas.id === 'Kr').phaseLimitK, 119.78);
  assert.equal(CURATED_ROOM_TEMPERATURE_GASES.find(gas => gas.id === 'Xe').phaseLimitK, 165.02);
  assert.ok(helium.diffusion > xenon.diffusion);
  assert.deepEqual(gasRegistryProfile('CO2'), {
    molarMass:44.0095,
    diffusion:.12,
    phaseLimitKind:'triple point',
    phaseLimitK:216.58,
    phaseReferencePressureAtm:5.11,
    phaseBoundaries:[
      {
        kind:'sublimation',
        model:'Antoine',
        pressureUnit:'bar',
        temperatureRangeK:[154.26,195.89],
        A:6.81228,
        B:1301.679,
        C:-3.494,
        source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Type=ANTOINE&Units=CAL'
      },
      {
        kind:'liquid-vapor',
        model:'SpanWagnerVaporPressure',
        pressureUnit:'MPa',
        temperatureRangeK:[216.58,304.1282],
        criticalTemperatureK:304.1282,
        criticalPressure:7.3773,
        terms:[[-7.0602087,1],[1.9391218,1.5],[-1.6463597,2],[-3.2995634,4]],
        source:'https://doi.org/10.1063/1.555991'
      }
    ]
  });
  assert.equal(gasRegistryProfile('NO2'), null);
});

test('field profile prefers curated values while retaining existing catalog gas fallbacks', () => {
  assert.deepEqual(fieldGasProfile('Ar', { molarMass:999, diffusion:.01 }), {
    molarMass:39.948,
    diffusion:.16,
    phaseLimitKind:'normal boiling point',
    phaseLimitK:87.28,
    phaseBoundaries:[{
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[83.78,150.72],
      A:3.29555, B:215.24, C:-22.233,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7440371&Mask=4&Type=ANTOINE&Plot=on'
    }]
  });
  assert.deepEqual(fieldGasProfile('NO2', { molarMass:46.0055, diffusion:.11 }), { molarMass:46.0055, diffusion:.11 });
});

test('fourteenth curated gas batch adds five distinct source-backed halogenated gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(65, 70);
  assert.deepEqual(batch.map(gas => gas.id), ['C2H2F2_11', 'C2ClF3', 'CBrF3', 'C2ClF5', 'CF3I']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C2H2F2_11').phaseLimitK, 190);
  assert.equal(batch.find(gas => gas.id === 'CF3I').phaseLimitK, 250.6);
});

test('fifteenth curated gas batch adds five distinct source-backed small molecular gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(70, 75);
  assert.deepEqual(batch.map(gas => gas.id), ['COF2', 'CH3NH2', 'C2H7N', 'C3H9N', 'cC4F8']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'COF2').phaseLimitK, 190);
  assert.equal(batch.find(gas => gas.id === 'cC4F8').phaseLimitK, 267.3);
});

test('sixteenth curated gas batch adds five distinct source-backed molecular gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(75, 80);
  assert.deepEqual(batch.map(gas => gas.id), ['COS', 'PF3', 'SiF4', 'SiH2Cl2', 'C4F6']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'PF3').phaseLimitK, 171.6);
  assert.equal(batch.find(gas => gas.id === 'C4F6').phaseLimitK, 279);
});

test('seventeenth curated gas batch adds five distinct source-backed fluorinated field gases as spawnable identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(80, 85);
  assert.deepEqual(batch.map(gas => gas.id), ['C3H3F5', 'C3HF7', 'C3ClF7', 'CHCl2F', 'C2Cl2F4']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C3H3F5').phaseLimitK, 288.5);
  assert.equal(batch.find(gas => gas.id === 'C2Cl2F4').phaseLimitK, 276.9);
});

test('eighteenth curated gas batch adds five distinct source-backed room-temperature gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(85, 90);
  assert.deepEqual(batch.map(gas => gas.id), ['CH2O', 'CH3SH', 'C3H2F6_136', 'C3H2F6_1233', 'PF5']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'CH2O').phaseLimitK, 253.85);
  assert.equal(batch.find(gas => gas.id === 'PF5').phaseLimitK, 188.3);
});

test('nineteenth curated gas batch adds five distinct source-backed volatile gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(90, 95);
  assert.deepEqual(batch.map(gas => gas.id), ['NO', 'C2H4O', 'COCl2', 'NOCl', 'SO2F2']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C2H4O').phaseLimitK, 283.7);
  assert.equal(batch.find(gas => gas.id === 'SO2F2').phaseLimitK, 218.8);
});

test('twentieth curated gas batch adds five distinct source-backed room-temperature gases as spawnable field identities', () => {
  const batch = CURATED_ROOM_TEMPERATURE_GASES.slice(95, 100);
  assert.deepEqual(batch.map(gas => gas.id), ['C2H3ClF2', 'CBrClF2', 'C2BrF5', 'SF4', 'ClF5']);
  assert.equal(new Set(batch.map(gas => gas.id)).size, 5);
  for (const gas of batch) {
    assert.equal(gas.state, 'gas');
    assert.equal(gas.phaseLimitKind, 'normal boiling point');
    assert.ok(gas.phaseLimitK < 293, `${gas.id} must be gaseous at 293 K`);
    assert.ok(gas.molarMass > 0);
    assert.match(gas.source, /^https:\/\/webbook\.nist\.gov\//);
    assert.equal(COMPOUNDS.find(compound => compound.id === gas.id)?.state, 'gas');
  }
  assert.equal(batch.find(gas => gas.id === 'C2H3ClF2').phaseLimitK, 263.2);
  assert.equal(batch.find(gas => gas.id === 'ClF5').phaseLimitK, 260.3);
});

test('carbon dioxide preserves its source-backed triple-point pressure with its field phase profile', () => {
  const carbonDioxide = CURATED_ROOM_TEMPERATURE_GASES.find(gas => gas.id === 'CO2');

  assert.equal(carbonDioxide.phaseLimitKind, 'triple point');
  assert.equal(carbonDioxide.phaseLimitK, 216.58);
  assert.equal(carbonDioxide.phaseReferencePressureAtm, 5.11);
  assert.equal(gasRegistryProfile('CO2').phaseReferencePressureAtm, 5.11);
});

test('carbon dioxide stores the Span-Wagner liquid-vapor boundary separately from its lower-temperature sublimation source', () => {
  const profile = gasRegistryProfile('CO2');

  assert.deepEqual(profile.phaseBoundaries, [
    {
      kind:'sublimation', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[154.26,195.89],
      A:6.81228, B:1301.679, C:-3.494,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Type=ANTOINE&Units=CAL'
    },
    {
      kind:'liquid-vapor', model:'SpanWagnerVaporPressure', pressureUnit:'MPa', temperatureRangeK:[216.58,304.1282],
      criticalTemperatureK:304.1282, criticalPressure:7.3773,
      terms:[[-7.0602087,1],[1.9391218,1.5],[-1.6463597,2],[-3.2995634,4]],
      source:'https://doi.org/10.1063/1.555991'
    }
  ]);
});

test('nitrogen retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const nitrogen = gasRegistryProfile('N2');

  assert.deepEqual(nitrogen.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[63.14,126],
    A:3.7362, B:264.651, C:-6.788,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('oxygen retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const oxygen = gasRegistryProfile('O2');

  assert.deepEqual(oxygen.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[54.36,154.33],
    A:3.9523, B:340.024, C:-4.144,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782447&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('argon retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const argon = gasRegistryProfile('Ar');

  assert.deepEqual(argon.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[83.78,150.72],
    A:3.29555, B:215.24, C:-22.233,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7440371&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('neon retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const neon = gasRegistryProfile('Ne');

  assert.deepEqual(neon.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[15.9,27],
    A:3.75641, B:95.599, C:-1.503,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7440019&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('krypton retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const krypton = gasRegistryProfile('Kr');

  assert.deepEqual(krypton.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[126.68,208],
    A:4.2064, B:539.004, C:8.855,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7439909&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('xenon retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const xenon = gasRegistryProfile('Xe');

  assert.deepEqual(xenon.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[161.70,184.70],
    A:3.80675, B:577.661, C:-13.0,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7440633&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('sulfur dioxide retains both source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const sulfurDioxide = gasRegistryProfile('SO2');

  assert.deepEqual(sulfurDioxide.phaseBoundaries, [
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[177.7,263],
      A:3.48586, B:668.225, C:-72.252,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7446095&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[263,414.9],
      A:4.37798, B:966.575, C:-42.071,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7446095&Mask=4&Type=ANTOINE&Plot=on'
    }
  ]);
});

test('methane retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const methane = gasRegistryProfile('CH4');

  assert.deepEqual(methane.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[90.99,189.99],
    A:3.9895, B:443.028, C:-.49,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74828&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('the curated field-gas registry marks Neon for conserved normal-mode spawning even below its periodic-table boiling point', () => {
  assert.equal(isCuratedFieldGas('Ne'), true);
  assert.equal(isCuratedFieldGas('NO2'), false);
});

test('hydrogen retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const hydrogen = gasRegistryProfile('H2');

  assert.deepEqual(hydrogen.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[21.01,32.27],
    A:3.54314, B:99.395, C:7.726,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C1333740&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('ammonia retains both source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const ammonia = gasRegistryProfile('NH3');

  assert.deepEqual(ammonia.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[164,239.6],
    A:3.18757, B:506.713, C:-80.78,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7664417&Mask=4&Type=ANTOINE&Plot=on'
  },{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[239.6,371.5],
    A:4.86886, B:1113.928, C:-10.409,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7664417&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('chlorine retains both source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const chlorine = gasRegistryProfile('Cl2');

  assert.deepEqual(chlorine.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[155,239.4],
    A:3.0213, B:530.591, C:-64.639,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782505&Mask=4&Type=ANTOINE&Plot=on'
  },{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[239.4,400.3],
    A:4.28814, B:969.992, C:-12.791,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782505&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('fluorine retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const fluorine = gasRegistryProfile('F2');

  assert.deepEqual(fluorine.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[53.99,143.99],
    A:4.02355, B:322.067, C:-4.748,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782414&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('ethene retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const ethene = gasRegistryProfile('C2H4');

  assert.deepEqual(ethene.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[149.37,188.57],
    A:3.87261, B:584.146, C:-18.307,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74851&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('ethane retains its two source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const ethane = gasRegistryProfile('C2H6');

  assert.deepEqual(ethane.phaseBoundaries, [
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[91.33,144.13],
      A:4.50706, B:791.3, C:-6.422,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74840&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[135.74,199.91],
      A:3.93835, B:659.739, C:-16.719,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74840&Mask=4&Type=ANTOINE&Plot=on'
    }
  ]);
});

test('hydrogen sulfide retains its two source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const hydrogenSulfide = gasRegistryProfile('H2S');

  assert.deepEqual(hydrogenSulfide.phaseBoundaries, [
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[138.8,212.8],
      A:4.43681, B:829.439, C:-25.412,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7783064&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[212.8,349.5],
      A:4.52887, B:958.587, C:-.539,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C7783064&Mask=4&Type=ANTOINE&Plot=on'
    }
  ]);
});

test('propane retains its three source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const propane = gasRegistryProfile('C3H8');

  assert.deepEqual(propane.phaseBoundaries, [
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[277.6,360.8],
      A:4.53678, B:1149.36, C:24.906,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74986&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[230.6,320.7],
      A:3.98292, B:819.296, C:-24.417,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74986&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[166.02,231.41],
      A:4.01158, B:834.26, C:-22.763,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74986&Mask=4&Type=ANTOINE&Plot=on'
    }
  ]);
});

test('propene retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const propene = gasRegistryProfile('C3H6');

  assert.deepEqual(propene.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[165.81,225.98],
    A:3.97488, B:795.819, C:-24.884,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C115071&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('butane retains its three source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const butane = gasRegistryProfile('C4H10');

  assert.deepEqual(butane.phaseBoundaries, [
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[135.42,212.89],
      A:4.70812, B:1200.475, C:-13.013,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C106978&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[272.66,425],
      A:4.35576, B:1175.581, C:-2.071,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C106978&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[195.11,272.81],
      A:3.85002, B:909.65, C:-36.146,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C106978&Mask=4&Type=ANTOINE&Plot=on'
    }
  ]);
});

test('isobutane retains its two source-bounded liquid-vapor Antoine segments instead of only a one-atmosphere threshold', () => {
  const isobutane = gasRegistryProfile('iC4H10');

  assert.deepEqual(isobutane.phaseBoundaries, [
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[261.31,408.12],
      A:4.3281, B:1132.108, C:.918,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C75285&Mask=4&Type=ANTOINE&Plot=on'
    },
    {
      kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[188.06,261.54],
      A:3.94417, B:912.141, C:-29.808,
      source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C75285&Mask=4&Type=ANTOINE&Plot=on'
    }
  ]);
});

test('1-butene retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const butene = gasRegistryProfile('C4H8_1');

  assert.deepEqual(butene.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[195.7,269.4],
    A:4.24696, B:1099.207, C:-8.256,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C106989&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('methyl fluoride retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const methylFluoride = gasRegistryProfile('CH3F');

  assert.deepEqual(methylFluoride.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[164.26,216.77],
    A:3.0514, B:395.889, C:-64.151,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C593533&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('dimethyl ether retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const dimethylEther = gasRegistryProfile('CH3OCH3');

  assert.deepEqual(dimethylEther.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[194.93,248.24],
    A:4.11475, B:894.669, C:-30.604,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C115106&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('vinyl chloride retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const vinylChloride = gasRegistryProfile('CH2CHCl');

  assert.deepEqual(vinylChloride.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[165.3,259.4],
    A:3.98598, B:892.757, C:-35.051,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C75014&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});

test('bromomethane retains its source-bounded liquid-vapor Antoine segment instead of only a one-atmosphere threshold', () => {
  const bromomethane = gasRegistryProfile('CH3Br');

  assert.deepEqual(bromomethane.phaseBoundaries, [{
    kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[203,276.8],
    A:4.26874, B:1069.708, C:-25.771,
    source:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74839&Mask=4&Type=ANTOINE&Plot=on'
  }]);
});
