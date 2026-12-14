import { supportedReaction } from './chemistry.js';
import { fieldConditionsAt } from './gas-field.js';
import { planReaction } from './reaction-engine.js';

// Field gas is only eligible when the cloud and a material ledger overlap.
// This planner does not consume either source; the runtime commits its returned plan once.
export function planFieldGasReaction({ gasId, gasAmount, ledger, conditions = {} }) {
  const availableGas = Number(gasAmount) || 0;
  if (!(availableGas > 1e-9)) return null;
  for (const [componentId, amount] of Object.entries(ledger?.components || {})) {
    if (!(Number(amount) > 1e-9)) continue;
    const rule = supportedReaction([gasId, componentId], conditions);
    if (!rule || rule.reactants.length !== 2) continue;
    const plan = planReaction(rule, { [gasId]:availableGas, [componentId]:amount });
    if (plan.extent <= 1e-9 || (rule.requiresWholeStoichiometricSet && plan.extent < 1)) continue;
    return { rule, componentId, plan };
  }
  return null;
}

const MIN_FIELD_REACTION_EXTENT = .01;

function molesWithinRadius(field, speciesId, centerX, centerY, radius) {
  const radiusSquared = Math.max(0, Number(radius) || 0) ** 2;
  return field.activeCells(speciesId).reduce((total, entry) => {
    const point = field.pointForCell(entry.x, entry.y);
    const dx = point.x - centerX, dy = point.y - centerY;
    return dx * dx + dy * dy <= radiusSquared ? total + entry.amount : total;
  }, 0);
}

// Commit the gas half of one local rule exactly once. The caller owns the
// material ledger and only applies `plan.remaining` after this returns.
export function executeFieldGasReaction({ field, centerX, centerY, radius, ledger, conditions = {} }) {
  if (!field || !Number.isFinite(centerX) || !Number.isFinite(centerY) || !(Number(radius) > 0)) return null;
  const localConditions = fieldConditionsAt(field, centerX, centerY, conditions);
  for (const cell of field.activeCells()) for (const gasId of Object.keys(cell.species)) {
    const gasAmount = molesWithinRadius(field, gasId, centerX, centerY, radius);
    const match = planFieldGasReaction({ gasId, gasAmount, ledger, conditions:localConditions });
    if (!match || match.plan.extent < MIN_FIELD_REACTION_EXTENT) continue;
    const requiredGas = (Number(match.rule.reactantStoichiometry[gasId]) || 0) * match.plan.extent;
    const consumedGas = field.consumeWithinRadius(gasId, centerX, centerY, radius, requiredGas);
    if (Math.abs(consumedGas - requiredGas) > 1e-9) throw new Error('Field gas changed before reaction commit.');
    return { ...match, gasId, consumedGas, conditions:localConditions };
  }
  return null;
}
