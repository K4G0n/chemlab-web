import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { labelLayout, normalSpawnCount, normalizedControlValue, synchronizedSampleTemperature, thermalSourcesForTools, thermalZonesForTools } from '../ui-behaviors.js';

test('normal-mode gas spawning reserves one conserved cloud deposit while quantum mode remains microscopic', () => {
  assert.equal(normalSpawnCount('normal', 'compound', { representation:'liquid', dropletCount:5 }), 1);
  assert.equal(normalSpawnCount('quantum', 'compound', { representation:'liquid', dropletCount:5 }), 1);
  assert.equal(normalSpawnCount('normal', 'compound', { representation:'gas-cloud', dropletCount:4 }), 1);
  assert.equal(normalSpawnCount('quantum', 'compound', { representation:'gas-cloud', dropletCount:4 }), 4);
});

test('an overlong formula moves outside the body in a high-contrast color', () => {
  assert.deepEqual(labelLayout(70, 74), { inside:false, color:'#e9f4ff' });
  assert.deepEqual(labelLayout(50, 74), { inside:true, color:'#08121c' });
});

test('powered thermal tools produce bounded local gas-field zones while inactive and unrelated tools do not', () => {
  const zones = thermalZonesForTools([
    { id:'heater', x:10, y:20, enabled:true },
    { id:'cooler', x:40, y:50, enabled:true },
    { id:'heater', x:70, y:80, enabled:false },
    { id:'fan', x:90, y:100, enabled:true }
  ]);

  assert.deepEqual(zones, [
    { x:10, y:20, radius:95, deltaK:70 },
    { x:40, y:50, radius:95, deltaK:-55 }
  ]);
});

test('powered heater and cooling tools emit signed persistent thermal-field energy only while enabled', () => {
  const sources = thermalSourcesForTools([
    { id:'heater', x:10, y:20, enabled:true },
    { id:'cooler', x:40, y:50, enabled:true },
    { id:'heater', x:70, y:80, enabled:false },
    { id:'fan', x:90, y:100, enabled:true }
  ]);

  assert.deepEqual(sources, [
    { x:10, y:20, radius:95, energyPerSecond:70 },
    { x:40, y:50, radius:95, energyPerSecond:-55 }
  ]);
});

test('field-reaction product temperatures stay local while ordinary condition changes remain global', () => {
  assert.equal(synchronizedSampleTemperature(285, 792, true), 792);
  assert.equal(synchronizedSampleTemperature(285, 792, false), 285);
  assert.equal(synchronizedSampleTemperature(285, Number.NaN, true), 285);
});

test('typed condition values clamp to each control range and snap to its step', () => {
  assert.equal(normalizedControlValue('1601', { min:4, max:1500, step:1 }), 1500);
  assert.equal(normalizedControlValue('2.236', { min:.1, max:5, step:.01 }), 2.24);
  assert.equal(normalizedControlValue('not-a-number', { min:0, max:20, step:.1, fallback:1 }), 1);
});

test('the visible pressure controls reach the CO2 liquid-vapor correlation range', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /id="pressure" type="range" min="10" max="7500" step="1" value="100"/);
  assert.match(html, /id="pressureOut" type="number" min="0\.1" max="75" step="0\.01" value="1"/);
});
