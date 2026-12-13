// Source-backed room-temperature gases used by the conserved normal-mode field.
// `diffusion` is a bounded educational simulation coefficient, not a measured
// transport property. Phase-limit values are NIST Chemistry WebBook data.
const NIST = 'https://webbook.nist.gov/cgi/cbook.cgi?ID=';

export const CURATED_ROOM_TEMPERATURE_GASES = Object.freeze([
  { id:'He', name:'Helium', formula:'He', state:'gas', molarMass:4.002602, phaseLimitKind:'critical point', phaseLimitK:5.2, diffusion:.24, source:`${NIST}C7440597&Mask=5` },
  { id:'Ne', name:'Neon', formula:'Ne', state:'gas', molarMass:20.1797, phaseLimitKind:'normal boiling point', phaseLimitK:27.1, diffusion:.20, source:`${NIST}C7440019&Mask=5` },
  { id:'Ar', name:'Argon', formula:'Ar', state:'gas', molarMass:39.948, phaseLimitKind:'normal boiling point', phaseLimitK:87.28, diffusion:.16, source:`${NIST}C7440371&Mask=5` },
  { id:'Kr', name:'Krypton', formula:'Kr', state:'gas', molarMass:83.798, phaseLimitKind:'normal boiling point', phaseLimitK:119.78, diffusion:.12, source:`${NIST}C7439909&Mask=5` },
  { id:'Xe', name:'Xenon', formula:'Xe', state:'gas', molarMass:131.293, phaseLimitKind:'normal boiling point', phaseLimitK:165.02, diffusion:.09, source:`${NIST}C7440633&Mask=5` }
]);

const GAS_BY_ID = new Map(CURATED_ROOM_TEMPERATURE_GASES.map(gas => [gas.id, gas]));

export function gasRegistryProfile(id) {
  const gas = GAS_BY_ID.get(id);
  return gas ? { molarMass:gas.molarMass, diffusion:gas.diffusion } : null;
}

export function fieldGasProfile(id, fallback = {}) {
  return gasRegistryProfile(id) || {
    molarMass:Number(fallback.molarMass),
    diffusion:Number(fallback.diffusion)
  };
}
