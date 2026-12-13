// Source-backed room-temperature gases used by the conserved normal-mode field.
// `diffusion` is a bounded educational simulation coefficient, not a measured
// transport property. Phase-limit values are NIST Chemistry WebBook data.
const NIST = 'https://webbook.nist.gov/cgi/cbook.cgi?ID=';

export const CURATED_ROOM_TEMPERATURE_GASES = Object.freeze([
  { id:'He', name:'Helium', formula:'He', state:'gas', molarMass:4.002602, phaseLimitKind:'critical point', phaseLimitK:5.2, diffusion:.24, source:`${NIST}C7440597&Mask=5` },
  { id:'Ne', name:'Neon', formula:'Ne', state:'gas', molarMass:20.1797, phaseLimitKind:'normal boiling point', phaseLimitK:27.1, diffusion:.20, source:`${NIST}C7440019&Mask=5` },
  { id:'Ar', name:'Argon', formula:'Ar', state:'gas', molarMass:39.948, phaseLimitKind:'normal boiling point', phaseLimitK:87.28, diffusion:.16, source:`${NIST}C7440371&Mask=5` },
  { id:'Kr', name:'Krypton', formula:'Kr', state:'gas', molarMass:83.798, phaseLimitKind:'normal boiling point', phaseLimitK:119.78, diffusion:.12, source:`${NIST}C7439909&Mask=5` },
  { id:'Xe', name:'Xenon', formula:'Xe', state:'gas', molarMass:131.293, phaseLimitKind:'normal boiling point', phaseLimitK:165.02, diffusion:.09, source:`${NIST}C7440633&Mask=5` },
  { id:'H2', name:'Hydrogen', formula:'H₂', state:'gas', molarMass:2.01588, phaseLimitKind:'normal boiling point', phaseLimitK:20.27, diffusion:.24, source:`${NIST}C1333740&Mask=5` },
  { id:'N2', name:'Nitrogen', formula:'N₂', state:'gas', molarMass:28.0134, phaseLimitKind:'normal boiling point', phaseLimitK:77.35, diffusion:.17, source:`${NIST}C7727379&Mask=5` },
  { id:'O2', name:'Oxygen', formula:'O₂', state:'gas', molarMass:31.9988, phaseLimitKind:'normal boiling point', phaseLimitK:90.19, diffusion:.15, source:`${NIST}C7782447&Mask=5` },
  { id:'F2', name:'Fluorine', formula:'F₂', state:'gas', molarMass:37.996806, phaseLimitKind:'normal boiling point', phaseLimitK:85.03, diffusion:.14, source:`${NIST}C7782414&Mask=5` },
  { id:'Cl2', name:'Chlorine', formula:'Cl₂', state:'gas', molarMass:70.906, phaseLimitKind:'normal boiling point', phaseLimitK:239.11, diffusion:.10, source:`${NIST}C7782505&Mask=5` }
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
