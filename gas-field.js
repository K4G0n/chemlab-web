// Conserved normal-mode gas field. Amounts are molar quantities; rendering is derived
// from this field and never owns a separate chemical quantity.
export const AIR_COMPOSITION = Object.freeze({
  N2: 0.7808,
  O2: 0.2095,
  Ar: 0.0093,
  CO2: 0.0004
});

const AIR_MOLAR_MASS = 28.97;
// Educational thermal-energy transport. One field-energy unit shifts the
// cell's displayed temperature by one kelvin; it is not calibrated heat.
const THERMAL_CONDUCTIVITY = .12;
const THERMAL_EPSILON = 1e-12;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const keyFor = (x, y) => `${x},${y}`;
const parseKey = (key) => key.split(',').map(Number);
function localTemperature(point, globalTemperatureK = 293, thermalZones = []) {
  const base = clamp(Number(globalTemperatureK) || 293, 4, 1500);
  const adjustment = thermalZones
    .filter(zone => Number.isFinite(zone?.x) && Number.isFinite(zone?.y) && Number(zone?.radius) > 0 && Number.isFinite(Number(zone?.deltaK)))
    .reduce((total, zone) => {
      const dx = point.x - zone.x, dy = point.y - zone.y;
      return dx * dx + dy * dy <= zone.radius * zone.radius ? total + Number(zone.deltaK) : total;
    }, 0);
  return clamp(base + adjustment, 4, 1500);
}

// A phase limit is only used at the pressure documented beside that value.
// Outside its narrow reference band the sandbox preserves transport instead of
// extrapolating an unsupported pressure/temperature phase diagram.
function pressureInAtm(pressure, unit) {
  const sourcePressure = Number(pressure);
  if (!Number.isFinite(sourcePressure) || sourcePressure <= 0) return null;
  if (unit === 'atm') return sourcePressure;
  if (unit === 'bar') return sourcePressure / 1.01325;
  if (unit === 'MPa') return sourcePressure * 9.869232667160128;
  return null;
}

function antoineEquilibriumPressureAtm(boundary, temperatureK) {
  if (boundary?.model !== 'Antoine') return null;
  const [minimumK, maximumK] = boundary.temperatureRangeK || [];
  const temperature = clamp(Number(temperatureK) || 293, 4, 1500);
  const A = Number(boundary.A), B = Number(boundary.B), C = Number(boundary.C);
  if (!Number.isFinite(minimumK) || !Number.isFinite(maximumK) || temperature < minimumK || temperature > maximumK
    || !Number.isFinite(A) || !Number.isFinite(B) || !Number.isFinite(C) || temperature + C === 0) return null;
  return pressureInAtm(10 ** (A - B / (temperature + C)), boundary.pressureUnit);
}

function spanWagnerEquilibriumPressureAtm(boundary, temperatureK) {
  if (boundary?.model !== 'SpanWagnerVaporPressure') return null;
  const [minimumK, maximumK] = boundary.temperatureRangeK || [];
  const temperature = clamp(Number(temperatureK) || 293, 4, 1500);
  const criticalTemperatureK = Number(boundary.criticalTemperatureK);
  const criticalPressure = Number(boundary.criticalPressure);
  const terms = boundary.terms;
  // A vapor-pressure curve terminates at the critical point: liquid and vapor
  // are no longer distinct there, so do not turn the endpoint into a fake
  // condensed phase gate.
  if (!Number.isFinite(minimumK) || !Number.isFinite(maximumK) || temperature < minimumK || temperature >= maximumK
    || !Number.isFinite(criticalTemperatureK) || !Number.isFinite(criticalPressure) || !Array.isArray(terms)) return null;
  const theta = 1 - temperature / criticalTemperatureK;
  const exponent = terms.reduce((total, term) => {
    const [coefficient, power] = term || [];
    return Number.isFinite(Number(coefficient)) && Number.isFinite(Number(power)) ? total + Number(coefficient) * theta ** Number(power) : NaN;
  }, 0);
  return Number.isFinite(exponent) ? pressureInAtm(criticalPressure * Math.exp(criticalTemperatureK / temperature * exponent), boundary.pressureUnit) : null;
}

function equilibriumAtmForBoundary(boundary, temperatureK) {
  return antoineEquilibriumPressureAtm(boundary, temperatureK) ?? spanWagnerEquilibriumPressureAtm(boundary, temperatureK);
}

export function phaseGateAtConditions(profile = {}, { temperatureK=293, pressureAtm=1 } = {}) {
  const boundaries = Array.isArray(profile?.phaseBoundaries) ? profile.phaseBoundaries : profile?.phaseBoundary ? [profile.phaseBoundary] : [];
  for (const boundary of boundaries) {
    const equilibriumPressureAtm = equilibriumAtmForBoundary(boundary, temperatureK);
    if (equilibriumPressureAtm === null) continue;
    const available = Number.isFinite(Number(pressureAtm));
    return {
      available,
      condensed:available && Number(pressureAtm) >= equilibriumPressureAtm,
      phaseLimitK:null,
      phaseLimitKind:boundary.kind,
      referencePressureAtm:null,
      equilibriumPressureAtm
    };
  }
  const phaseLimitK = Number(profile?.phaseLimitK);
  const referencePressureAtm = Number(profile?.phaseReferencePressureAtm ?? 1);
  const toleranceAtm = Math.max(0, Number(profile?.phasePressureToleranceAtm ?? .05));
  const available = Number.isFinite(phaseLimitK)
    && Number.isFinite(referencePressureAtm)
    && Math.abs((Number(pressureAtm) || 1) - referencePressureAtm) <= toleranceAtm;
  return {
    available,
    condensed:available && clamp(Number(temperatureK) || 293, 4, 1500) <= phaseLimitK,
    phaseLimitK,
    phaseLimitKind:profile?.phaseLimitKind,
    referencePressureAtm,
    ...(boundaries.length ? { equilibriumPressureAtm:null } : {})
  };
}

export function createEnvironment() {
  return { airEnabled:false, backgroundAirMoles:0, composition:{ ...AIR_COMPOSITION } };
}

export function setAirEnabled(environment, enabled) {
  environment.airEnabled = Boolean(enabled);
  // Air is a background medium, never a hidden spawned species or a quantity
  // that can duplicate as the toggle is used repeatedly.
  environment.backgroundAirMoles = 0;
  environment.composition = { ...AIR_COMPOSITION };
  return environment;
}

export function serializeEnvironment(environment) {
  return { airEnabled:Boolean(environment?.airEnabled) };
}

export function restoreEnvironment(snapshot) {
  return setAirEnabled(createEnvironment(), Boolean(snapshot?.airEnabled));
}

// Releases before the conserved field represented each normal-mode gas spawn as
// four Matter circles. A legacy circle is therefore one quarter of that spawn's
// 1.000 mol sample. This migration runs only for snapshots without `gasField`.
export function migrateLegacyGasClouds(field, bodies, identityForBody, amountPerBody = .25) {
  if (!(field instanceof GasField)) throw new TypeError('Legacy gas migration requires a GasField.');
  const retained = [];
  let migratedBodies = 0;
  let migratedMoles = 0;
  for (const body of bodies || []) {
    if (body?.representation !== 'gas-cloud') { retained.push(body); continue; }
    const id = identityForBody?.(body);
    const { x, y } = body.position || {};
    if (typeof id !== 'string' || !id || !Number.isFinite(x) || !Number.isFinite(y)) { retained.push(body); continue; }
    field.deposit(id, x, y, amountPerBody);
    migratedBodies += 1;
    migratedMoles += amountPerBody;
  }
  return { bodies:retained, migratedBodies, migratedMoles };
}

export class GasField {
  constructor({ minX=-1800, minY=-300, maxX=3000, maxY=340, cellSize=28 } = {}) {
    if (!(maxX > minX && maxY > minY && cellSize > 0)) throw new RangeError('Gas-field bounds and cell size must be positive.');
    this.bounds = { minX, minY, maxX, maxY };
    this.cellSize = cellSize;
    this.columns = Math.ceil((maxX - minX) / cellSize);
    this.rows = Math.ceil((maxY - minY) / cellSize);
    this.cells = new Map();
    this.thermalCells = new Map();
  }

  cellForPoint(x, y) {
    return {
      x: clamp(Math.floor((x - this.bounds.minX) / this.cellSize), 0, this.columns - 1),
      y: clamp(Math.floor((y - this.bounds.minY) / this.cellSize), 0, this.rows - 1)
    };
  }

  pointForCell(x, y) {
    return { x:this.bounds.minX + (x + .5) * this.cellSize, y:this.bounds.minY + (y + .5) * this.cellSize };
  }

  getCell(x, y, create = false) {
    if (x < 0 || x >= this.columns || y < 0 || y >= this.rows) return null;
    const key = keyFor(x, y);
    if (!this.cells.has(key) && create) this.cells.set(key, new Map());
    return this.cells.get(key) || null;
  }

  add(x, y, speciesId, amountMoles) {
    const amount = Number(amountMoles);
    if (!Number.isFinite(amount) || amount === 0) return;
    const cell = this.getCell(x, y, true);
    const next = (cell.get(speciesId) || 0) + amount;
    if (next <= 1e-12) cell.delete(speciesId); else cell.set(speciesId, next);
    if (!cell.size) this.cells.delete(keyFor(x, y));
  }

  addThermal(x, y, energy) {
    if (x < 0 || x >= this.columns || y < 0 || y >= this.rows) return;
    const amount = Number(energy);
    if (!Number.isFinite(amount) || amount === 0) return;
    const key = keyFor(x, y);
    const next = (this.thermalCells.get(key) || 0) + amount;
    if (Math.abs(next) <= THERMAL_EPSILON) this.thermalCells.delete(key);
    else this.thermalCells.set(key, next);
  }

  depositThermal(x, y, energy) {
    const amount = Number(energy);
    if (!Number.isFinite(amount) || amount === 0) throw new RangeError('Thermal deposits require a finite non-zero energy.');
    const cell = this.cellForPoint(x, y);
    this.addThermal(cell.x, cell.y, amount);
  }

  totalThermalEnergy() {
    let total = 0;
    for (const amount of this.thermalCells.values()) total += amount;
    return total;
  }

  activeThermalCells() {
    return [...this.thermalCells].map(([key, energy]) => {
      const [x, y] = parseKey(key);
      return { x, y, energy };
    });
  }

  thermalEnergyAt(x, y) {
    return this.thermalCells.get(keyFor(x, y)) || 0;
  }

  thermalTemperatureAt(x, y, globalTemperatureK = 293, thermalZones = []) {
    const point = this.pointForCell(x, y);
    return clamp(localTemperature(point, globalTemperatureK, thermalZones) + this.thermalEnergyAt(x, y), 4, 1500);
  }

  applyThermalSources(sources, dt) {
    const seconds = Math.max(0, Number(dt) || 0);
    for (const source of sources || []) {
      const energy = Number(source?.energyPerSecond) * seconds;
      const radius = Number(source?.radius);
      if (!Number.isFinite(source?.x) || !Number.isFinite(source?.y) || !Number.isFinite(radius) || radius <= 0 || !Number.isFinite(energy) || energy === 0) continue;
      const affected = [];
      for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.columns; x++) {
        const point = this.pointForCell(x, y);
        const dx = point.x - source.x, dy = point.y - source.y;
        if (dx * dx + dy * dy <= radius * radius) affected.push({ x, y });
      }
      if (!affected.length) continue;
      const share = energy / affected.length;
      for (const cell of affected) this.addThermal(cell.x, cell.y, share);
    }
  }

  conductThermal(dt) {
    const delta = new Map();
    const change = (x, y, amount) => {
      if (Math.abs(amount) <= THERMAL_EPSILON) return;
      const key = keyFor(x, y);
      delta.set(key, (delta.get(key) || 0) + amount);
    };
    for (const [key, energy] of this.thermalCells) {
      const [x, y] = parseKey(key);
      const neighbors = this.neighbors(x, y);
      const spread = energy * THERMAL_CONDUCTIVITY * Math.max(0, Number(dt) || 0);
      if (!spread || !neighbors.length) continue;
      change(x, y, -spread);
      for (const [nx, ny] of neighbors) change(nx, ny, spread / neighbors.length);
    }
    for (const [key, energy] of delta) {
      const [x, y] = parseKey(key);
      this.addThermal(x, y, energy);
    }
  }

  deposit(speciesId, x, y, amountMoles = 1) {
    const amount = Number(amountMoles);
    if (!Number.isFinite(amount) || amount <= 0) throw new RangeError('Gas deposits require a positive finite molar amount.');
    const cell = this.cellForPoint(x, y);
    this.add(cell.x, cell.y, speciesId, amount);
  }

  totalMoles(speciesId) {
    let total = 0;
    for (const cell of this.cells.values()) total += cell.get(speciesId) || 0;
    return total;
  }

  activeCells(speciesId = null) {
    const output = [];
    for (const [key, cell] of this.cells) {
      const [x, y] = parseKey(key);
      if (speciesId === null) {
        if (cell.size) output.push({ x, y, species:Object.fromEntries(cell) });
      } else {
        const amount = cell.get(speciesId) || 0;
        if (amount > 1e-12) output.push({ x, y, amount });
      }
    }
    return output;
  }

  centerOfMass(speciesId) {
    let total = 0, x = 0, y = 0;
    for (const entry of this.activeCells(speciesId)) {
      const point = this.pointForCell(entry.x, entry.y);
      total += entry.amount;
      x += point.x * entry.amount;
      y += point.y * entry.amount;
    }
    return total > 0 ? { x:x / total, y:y / total } : null;
  }

  inspectAtPoint(x, y, { temperatureK=293, thermalZones=[] } = {}) {
    const cell = this.cellForPoint(x, y);
    const species = this.getCell(cell.x, cell.y);
    if (!species?.size) return null;
    const amounts = Object.fromEntries([...species].sort(([left], [right]) => left.localeCompare(right)));
    const position = this.pointForCell(cell.x, cell.y);
    return { cell, position, species:amounts, totalMoles:Object.values(amounts).reduce((total, amount) => total + amount, 0), globalTemperatureK:clamp(Number(temperatureK) || 293, 4, 1500), thermalEnergy:this.thermalEnergyAt(cell.x, cell.y), temperatureK:this.thermalTemperatureAt(cell.x, cell.y, temperatureK, thermalZones) };
  }

  consumeWithinRadius(speciesId, centerX, centerY, radius, maximumAmount) {
    let remaining = Math.max(0, Number(maximumAmount) || 0);
    const radiusSquared = Math.max(0, Number(radius) || 0) ** 2;
    let consumed = 0;
    for (const entry of this.activeCells(speciesId)) {
      if (remaining <= 1e-12) break;
      const point = this.pointForCell(entry.x, entry.y);
      const dx = point.x - centerX, dy = point.y - centerY;
      if (dx * dx + dy * dy > radiusSquared) continue;
      const amount = Math.min(entry.amount, remaining);
      this.add(entry.x, entry.y, speciesId, -amount);
      consumed += amount;
      remaining -= amount;
    }
    return consumed;
  }

  neighbors(x, y) {
    return [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]
      .filter(([nx, ny]) => nx >= 0 && nx < this.columns && ny >= 0 && ny < this.rows);
  }

  step({ dt, temperatureK=293, pressureAtm=1, airEnabled=false, species={}, fans=[], thermalZones=[] }) {
    this.conductThermal(dt);
    const delta = new Map();
    const change = (x, y, id, amount) => {
      if (Math.abs(amount) <= 1e-15) return;
      const key = keyFor(x, y);
      if (!delta.has(key)) delta.set(key, new Map());
      delta.get(key).set(id, (delta.get(key).get(id) || 0) + amount);
    };

    const activeFans = fans.filter(fan => Number.isFinite(fan?.x) && Number.isFinite(fan?.y) && Number(fan?.radius) > 0 && Number.isFinite(fan?.velocity?.x) && Number.isFinite(fan?.velocity?.y));

    for (const [key, cell] of this.cells) {
      const [x, y] = parseKey(key);
      const neighbors = this.neighbors(x, y);
      const cellTemperatureK = this.thermalTemperatureAt(x, y, temperatureK, thermalZones);
      for (const [id, amount] of cell) {
        const profile = species[id] || {};
        // The registry limits are each tied to a source-documented pressure;
        // do not extrapolate them into an unsupported phase diagram.
        if (phaseGateAtConditions(profile, { temperatureK:cellTemperatureK, pressureAtm }).condensed) continue;
        const diffusion = clamp(Number(profile.diffusion) || .08, 0, .24) * Math.sqrt(cellTemperatureK / 293);
        const spread = Math.min(amount, amount * diffusion * Math.max(0, dt));
        if (spread > 0 && neighbors.length) {
          const share = spread / neighbors.length;
          change(x, y, id, -spread);
          for (const [nx, ny] of neighbors) change(nx, ny, id, share);
        }
        if (airEnabled && Number.isFinite(Number(profile.molarMass)) && profile.molarMass > 0) {
          const relative = clamp((AIR_MOLAR_MASS - Number(profile.molarMass)) / AIR_MOLAR_MASS, -1, 1);
          const targetY = relative > 0 ? y - 1 : relative < 0 ? y + 1 : y;
          if (targetY !== y && targetY >= 0 && targetY < this.rows) {
            const lifted = Math.min(amount - spread, amount * Math.abs(relative) * .3 * Math.max(0, dt));
            if (lifted > 0) { change(x, y, id, -lifted); change(x, targetY, id, lifted); }
          }
        }
        const point = this.pointForCell(x, y);
        for (const fan of activeFans) {
          const dx = point.x - fan.x, dy = point.y - fan.y;
          if (dx * dx + dy * dy > fan.radius * fan.radius) continue;
          const velocity = fan.velocity;
          const magnitude = Math.hypot(velocity.x, velocity.y);
          if (magnitude <= 0) continue;
          const targetX = x + (Math.abs(velocity.x) >= Math.abs(velocity.y) ? Math.sign(velocity.x) : 0);
          const targetY = y + (Math.abs(velocity.y) > Math.abs(velocity.x) ? Math.sign(velocity.y) : 0);
          if (targetX < 0 || targetX >= this.columns || targetY < 0 || targetY >= this.rows) continue;
          // The background atmosphere resists bulk fan transport. This is an
          // educational drag term, not a calibrated fluid-dynamics model.
          const atmosphericDrag = airEnabled ? .5 : 1;
          const advected = Math.min(amount, amount * Math.min(.4, magnitude / this.cellSize * .15 * Math.max(0, dt)) * atmosphericDrag);
          if (advected > 0) { change(x, y, id, -advected); change(targetX, targetY, id, advected); }
          break;
        }
      }
    }
    for (const [key, speciesDelta] of delta) {
      const [x, y] = parseKey(key);
      for (const [id, amount] of speciesDelta) this.add(x, y, id, amount);
    }
  }

  serialize() {
    return { bounds:{ ...this.bounds }, cellSize:this.cellSize, cells:this.activeCells(), thermalCells:this.activeThermalCells() };
  }

  static restore(snapshot) {
    const field = new GasField({ ...snapshot.bounds, cellSize:snapshot.cellSize });
    for (const entry of snapshot.cells || []) for (const [id, amount] of Object.entries(entry.species || {})) field.add(entry.x, entry.y, id, amount);
    for (const entry of snapshot.thermalCells || []) field.addThermal(entry.x, entry.y, entry.energy);
    return field;
  }
}

export function inspectGasAtPoint(field, x, y, conditions) {
  if (!(field instanceof GasField)) throw new TypeError('Gas inspection requires a GasField.');
  return field.inspectAtPoint(x, y, conditions);
}

// Field reactions inherit their thermal condition from the same persistent cell
// energy used by diffusion, while pressure remains a global scene condition.
export function fieldConditionsAt(field, x, y, { temperatureK=293, pressureAtm=1 } = {}) {
  if (!(field instanceof GasField)) throw new TypeError('Field reaction conditions require a GasField.');
  const cell = field.cellForPoint(x, y);
  return {
    temperatureK:field.thermalTemperatureAt(cell.x, cell.y, temperatureK),
    pressureAtm:Number.isFinite(Number(pressureAtm)) ? Number(pressureAtm) : 1
  };
}
