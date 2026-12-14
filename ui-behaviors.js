export function normalSpawnCount(mode, kind, profile = {}) {
  if (kind === 'utility') return 1;
  if (mode === 'normal' && profile.representation === 'gas-cloud') return 1;
  if (profile.representation === 'liquid') return 1;
  return profile.dropletCount || 1;
}

export function labelLayout(textWidth, bodyWidth) {
  return textWidth > bodyWidth * .78
    ? { inside:false, color:'#e9f4ff' }
    : { inside:true, color:'#08121c' };
}

export function thermalZonesForTools(tools, radius = 95) {
  return (tools || []).flatMap(tool => {
    if (!tool?.enabled || !Number.isFinite(tool.x) || !Number.isFinite(tool.y)) return [];
    const deltaK = tool.id === 'heater' ? 70 : tool.id === 'cooler' ? -55 : 0;
    return deltaK ? [{ x:tool.x, y:tool.y, radius, deltaK }] : [];
  });
}

export function thermalSourcesForTools(tools, radius = 95) {
  return (tools || []).flatMap(tool => {
    if (!tool?.enabled || !Number.isFinite(tool.x) || !Number.isFinite(tool.y)) return [];
    const energyPerSecond = tool.id === 'heater' ? 70 : tool.id === 'cooler' ? -55 : 0;
    return energyPerSecond ? [{ x:tool.x, y:tool.y, radius, energyPerSecond }] : [];
  });
}

export function synchronizedSampleTemperature(globalTemperatureK, sampleTemperatureK, preserveLocal = false) {
  const global = Number.isFinite(Number(globalTemperatureK)) ? Number(globalTemperatureK) : 293;
  return preserveLocal && Number.isFinite(Number(sampleTemperatureK)) ? Number(sampleTemperatureK) : global;
}

export function normalizedControlValue(rawValue, { min, max, step = 1, fallback = min }) {
  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed)) return fallback;
  const clamped = Math.min(max, Math.max(min, parsed));
  const snapped = Math.round((clamped - min) / step) * step + min;
  return Number(snapped.toFixed(10));
}
