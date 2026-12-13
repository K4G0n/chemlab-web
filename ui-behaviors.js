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

export function normalizedControlValue(rawValue, { min, max, step = 1, fallback = min }) {
  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed)) return fallback;
  const clamped = Math.min(max, Math.max(min, parsed));
  const snapped = Math.round((clamped - min) / step) * step + min;
  return Number(snapped.toFixed(10));
}
