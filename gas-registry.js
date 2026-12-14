// Source-backed room-temperature gases used by the conserved normal-mode field.
// `diffusion` is a bounded educational simulation coefficient, not a measured
// transport property. Phase-limit values are NIST Chemistry WebBook data.
const NIST = 'https://webbook.nist.gov/cgi/cbook.cgi?ID=';

export const CURATED_ROOM_TEMPERATURE_GASES = Object.freeze([
  { id:'He', name:'Helium', formula:'He', state:'gas', molarMass:4.002602, phaseLimitKind:'critical point', phaseLimitK:5.2, diffusion:.24, source:`${NIST}C7440597&Mask=5` },
  { id:'Ne', name:'Neon', formula:'Ne', state:'gas', molarMass:20.1797, phaseLimitKind:'normal boiling point', phaseLimitK:27.1, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[15.9,27], A:3.75641, B:95.599, C:-1.503, source:`${NIST}C7440019&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.20, source:`${NIST}C7440019&Mask=5` },
  { id:'Ar', name:'Argon', formula:'Ar', state:'gas', molarMass:39.948, phaseLimitKind:'normal boiling point', phaseLimitK:87.28, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[83.78,150.72], A:3.29555, B:215.24, C:-22.233, source:`${NIST}C7440371&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.16, source:`${NIST}C7440371&Mask=5` },
  { id:'Kr', name:'Krypton', formula:'Kr', state:'gas', molarMass:83.798, phaseLimitKind:'normal boiling point', phaseLimitK:119.78, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[126.68,208], A:4.2064, B:539.004, C:8.855, source:`${NIST}C7439909&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.12, source:`${NIST}C7439909&Mask=5` },
  { id:'Xe', name:'Xenon', formula:'Xe', state:'gas', molarMass:131.293, phaseLimitKind:'normal boiling point', phaseLimitK:165.02, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[161.70,184.70], A:3.80675, B:577.661, C:-13.0, source:`${NIST}C7440633&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.09, source:`${NIST}C7440633&Mask=5` },
  { id:'H2', name:'Hydrogen', formula:'H₂', state:'gas', molarMass:2.01588, phaseLimitKind:'normal boiling point', phaseLimitK:20.27, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[21.01,32.27], A:3.54314, B:99.395, C:7.726, source:`${NIST}C1333740&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.24, source:`${NIST}C1333740&Mask=5` },
  { id:'N2', name:'Nitrogen', formula:'N₂', state:'gas', molarMass:28.0134, phaseLimitKind:'normal boiling point', phaseLimitK:77.35, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[63.14,126], A:3.7362, B:264.651, C:-6.788, source:`${NIST}C7727379&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.17, source:`${NIST}C7727379&Mask=5` },
  { id:'O2', name:'Oxygen', formula:'O₂', state:'gas', molarMass:31.9988, phaseLimitKind:'normal boiling point', phaseLimitK:90.19, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[54.36,154.33], A:3.9523, B:340.024, C:-4.144, source:`${NIST}C7782447&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.15, source:`${NIST}C7782447&Mask=5` },
  { id:'F2', name:'Fluorine', formula:'F₂', state:'gas', molarMass:37.996806, phaseLimitKind:'normal boiling point', phaseLimitK:85.03, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[53.99,143.99], A:4.02355, B:322.067, C:-4.748, source:`${NIST}C7782414&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.14, source:`${NIST}C7782414&Mask=5` },
  { id:'Cl2', name:'Chlorine', formula:'Cl₂', state:'gas', molarMass:70.906, phaseLimitKind:'normal boiling point', phaseLimitK:239.11, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[155,239.4], A:3.0213, B:530.591, C:-64.639, source:`${NIST}C7782505&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[239.4,400.3], A:4.28814, B:969.992, C:-12.791, source:`${NIST}C7782505&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.10, source:`${NIST}C7782505&Mask=5` },
  { id:'NH3', name:'Ammonia', formula:'NH₃', state:'gas', molarMass:17.0305, phaseLimitKind:'normal boiling point', phaseLimitK:239.81, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[164,239.6], A:3.18757, B:506.713, C:-80.78, source:`${NIST}C7664417&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[239.6,371.5], A:4.86886, B:1113.928, C:-10.409, source:`${NIST}C7664417&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.19, source:`${NIST}C7664417&Mask=5` },
  { id:'CO', name:'Carbon monoxide', formula:'CO', state:'gas', molarMass:28.0101, phaseLimitKind:'normal boiling point', phaseLimitK:81.63, diffusion:.17, source:`${NIST}C630080&Mask=5` },
  { id:'CH4', name:'Methane', formula:'CH₄', state:'gas', molarMass:16.0425, phaseLimitKind:'normal boiling point', phaseLimitK:111, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[90.99,189.99], A:3.9895, B:443.028, C:-.49, source:`${NIST}C74828&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.20, source:`${NIST}C74828&Mask=5` },
  { id:'C2H4', name:'Ethene', formula:'C₂H₄', state:'gas', molarMass:28.0532, phaseLimitKind:'normal boiling point', phaseLimitK:169, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[149.37,188.57], A:3.87261, B:584.146, C:-18.307, source:`${NIST}C74851&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.16, source:`${NIST}C74851&Mask=5` },
  { id:'C2H6', name:'Ethane', formula:'C₂H₆', state:'gas', molarMass:30.069, phaseLimitKind:'normal boiling point', phaseLimitK:184.6, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[91.33,144.13], A:4.50706, B:791.3, C:-6.422, source:`${NIST}C74840&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[135.74,199.91], A:3.93835, B:659.739, C:-16.719, source:`${NIST}C74840&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.15, source:`${NIST}C74840&Mask=5` },
  { id:'CO2', name:'Carbon dioxide', formula:'CO₂', state:'gas', molarMass:44.0095, phaseLimitKind:'triple point', phaseLimitK:216.58, phaseReferencePressureAtm:5.11, phaseBoundaries:[{ kind:'sublimation', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[154.26,195.89], A:6.81228, B:1301.679, C:-3.494, source:`${NIST}C124389&Type=ANTOINE&Units=CAL` },{ kind:'liquid-vapor', model:'SpanWagnerVaporPressure', pressureUnit:'MPa', temperatureRangeK:[216.58,304.1282], criticalTemperatureK:304.1282, criticalPressure:7.3773, terms:[[-7.0602087,1],[1.9391218,1.5],[-1.6463597,2],[-3.2995634,4]], source:'https://doi.org/10.1063/1.555991' }], diffusion:.12, source:`${NIST}C124389&Mask=5` },
  { id:'SO2', name:'Sulfur dioxide', formula:'SO₂', state:'gas', molarMass:64.064, phaseLimitKind:'normal boiling point', phaseLimitK:263, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[177.7,263], A:3.48586, B:668.225, C:-72.252, source:`${NIST}C7446095&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[263,414.9], A:4.37798, B:966.575, C:-42.071, source:`${NIST}C7446095&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.10, source:`${NIST}C7446095&Mask=5` },
  { id:'H2S', name:'Hydrogen sulfide', formula:'H₂S', state:'gas', molarMass:34.081, phaseLimitKind:'normal boiling point', phaseLimitK:212.87, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[138.8,212.8], A:4.43681, B:829.439, C:-25.412, source:`${NIST}C7783064&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[212.8,349.5], A:4.52887, B:958.587, C:-.539, source:`${NIST}C7783064&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.15, source:`${NIST}C7783064&Mask=5` },
  { id:'N2O', name:'Nitrous oxide', formula:'N₂O', state:'gas', molarMass:44.0128, phaseLimitKind:'normal boiling point', phaseLimitK:184.7, diffusion:.12, source:`${NIST}C10024972&Mask=5` },
  { id:'C2H2', name:'Acetylene', formula:'C₂H₂', state:'gas', molarMass:26.0373, phaseLimitKind:'normal boiling point', phaseLimitK:189, diffusion:.17, source:`${NIST}C74862&Mask=5` },
  { id:'O3', name:'Ozone', formula:'O₃', state:'gas', molarMass:47.9982, phaseLimitKind:'normal boiling point', phaseLimitK:161.1, diffusion:.12, source:`${NIST}C10028156&Mask=5` },
  { id:'SF6', name:'Sulfur hexafluoride', formula:'SF₆', state:'gas', molarMass:146.0554, phaseLimitKind:'normal boiling point', phaseLimitK:209.3, diffusion:.08, source:`${NIST}C2551624&Mask=5` },
  { id:'CF4', name:'Tetrafluoromethane', formula:'CF₄', state:'gas', molarMass:88.0043, phaseLimitKind:'normal boiling point', phaseLimitK:145.2, diffusion:.10, source:`${NIST}C75730&Mask=5` },
  { id:'NF3', name:'Nitrogen trifluoride', formula:'NF₃', state:'gas', molarMass:71.0019, phaseLimitKind:'normal boiling point', phaseLimitK:144, diffusion:.11, source:`${NIST}C7783542&Mask=5` },
  { id:'CH3Cl', name:'Chloromethane', formula:'CH₃Cl', state:'gas', molarMass:50.4875, phaseLimitKind:'normal boiling point', phaseLimitK:248.9, diffusion:.12, source:`${NIST}C74873&Mask=5` },
  { id:'BF3', name:'Boron trifluoride', formula:'BF₃', state:'gas', molarMass:67.806, phaseLimitKind:'normal boiling point', phaseLimitK:172.9, diffusion:.11, source:`${NIST}C7637072&Mask=4` },
  { id:'BCl3', name:'Boron trichloride', formula:'BCl₃', state:'gas', molarMass:117.17, phaseLimitKind:'normal boiling point', phaseLimitK:285.6, diffusion:.08, source:`${NIST}C10294345&Mask=4` },
  { id:'PH3', name:'Phosphine', formula:'PH₃', state:'gas', molarMass:33.99758, phaseLimitKind:'normal boiling point', phaseLimitK:185.2, diffusion:.16, source:`${NIST}C7803512&Mask=4` },
  { id:'SiH4', name:'Silane', formula:'SiH₄', state:'gas', molarMass:32.1173, phaseLimitKind:'normal boiling point', phaseLimitK:161.3, diffusion:.16, source:`${NIST}C7803625&Mask=4` },
  { id:'GeH4', name:'Germane', formula:'GeH₄', state:'gas', molarMass:76.66, phaseLimitKind:'normal boiling point', phaseLimitK:185.2, diffusion:.10, source:`${NIST}C7782652&Mask=4` },
  { id:'C3H8', name:'Propane', formula:'C₃H₈', state:'gas', molarMass:44.0956, phaseLimitKind:'normal boiling point', phaseLimitK:231.1, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[277.6,360.8], A:4.53678, B:1149.36, C:24.906, source:`${NIST}C74986&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[230.6,320.7], A:3.98292, B:819.296, C:-24.417, source:`${NIST}C74986&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[166.02,231.41], A:4.01158, B:834.26, C:-22.763, source:`${NIST}C74986&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.14, source:`${NIST}C74986&Mask=4` },
  { id:'C3H6', name:'Propene', formula:'C₃H₆', state:'gas', molarMass:42.0797, phaseLimitKind:'normal boiling point', phaseLimitK:225.6, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[165.81,225.98], A:3.97488, B:795.819, C:-24.884, source:`${NIST}C115071&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.15, source:`${NIST}C115071&Mask=4` },
  { id:'C4H10', name:'Butane', formula:'C₄H₁₀', state:'gas', molarMass:58.1222, phaseLimitKind:'normal boiling point', phaseLimitK:273, phaseBoundaries:[{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[135.42,212.89], A:4.70812, B:1200.475, C:-13.013, source:`${NIST}C106978&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[272.66,425], A:4.35576, B:1175.581, C:-2.071, source:`${NIST}C106978&Mask=4&Type=ANTOINE&Plot=on` },{ kind:'liquid-vapor', model:'Antoine', pressureUnit:'bar', temperatureRangeK:[195.11,272.81], A:3.85002, B:909.65, C:-36.146, source:`${NIST}C106978&Mask=4&Type=ANTOINE&Plot=on` }], diffusion:.12, source:`${NIST}C106978&Mask=4` },
  { id:'iC4H10', name:'Isobutane', formula:'i-C₄H₁₀', state:'gas', molarMass:58.1222, phaseLimitKind:'normal boiling point', phaseLimitK:262, diffusion:.12, source:`${NIST}C75285&Mask=4` },
  { id:'C4H8_1', name:'1-Butene', formula:'1-C₄H₈', state:'gas', molarMass:56.1063, phaseLimitKind:'normal boiling point', phaseLimitK:266.8, diffusion:.13, source:`${NIST}C106989&Mask=4` },
  { id:'CH3F', name:'Methyl fluoride', formula:'CH₃F', state:'gas', molarMass:34.0329, phaseLimitKind:'normal boiling point', phaseLimitK:194.6, diffusion:.15, source:`${NIST}C593533&Mask=4` },
  { id:'CH3OCH3', name:'Dimethyl ether', formula:'CH₃OCH₃', state:'gas', molarMass:46.0684, phaseLimitKind:'normal boiling point', phaseLimitK:248.2, diffusion:.13, source:`${NIST}C115106&Mask=4` },
  { id:'CH2CHCl', name:'Vinyl chloride', formula:'C₂H₃Cl', state:'gas', molarMass:62.498, phaseLimitKind:'normal boiling point', phaseLimitK:259.4, diffusion:.11, source:`${NIST}C75014&Mask=4` },
  { id:'CH3Br', name:'Bromomethane', formula:'CH₃Br', state:'gas', molarMass:94.938, phaseLimitKind:'normal boiling point', phaseLimitK:276.9, diffusion:.09, source:`${NIST}C74839&Mask=4` },
  { id:'C2H5Cl', name:'Chloroethane', formula:'C₂H₅Cl', state:'gas', molarMass:64.514, phaseLimitKind:'normal boiling point', phaseLimitK:285.5, diffusion:.10, source:`${NIST}C75003&Mask=4` },
  { id:'CHF3', name:'Fluoroform', formula:'CHF₃', state:'gas', molarMass:70.0138, phaseLimitKind:'normal boiling point', phaseLimitK:188.7, diffusion:.11, source:`${NIST}C75467&Mask=4` },
  { id:'CH2F2', name:'Difluoromethane', formula:'CH₂F₂', state:'gas', molarMass:52.0234, phaseLimitKind:'normal boiling point', phaseLimitK:221.6, diffusion:.13, source:`${NIST}C75105&Mask=4` },
  { id:'CCl2F2', name:'Dichlorodifluoromethane', formula:'CCl₂F₂', state:'gas', molarMass:120.914, phaseLimitKind:'normal boiling point', phaseLimitK:243.4, diffusion:.08, source:`${NIST}C75718&Mask=4` },
  { id:'C2HF5', name:'Pentafluoroethane', formula:'C₂HF₅', state:'gas', molarMass:120.0214, phaseLimitKind:'normal boiling point', phaseLimitK:227, diffusion:.08, source:`${NIST}C354336&Mask=4` },
  { id:'C2H2F4', name:'Norflurane', formula:'C₂H₂F₄', state:'gas', molarMass:102.0309, phaseLimitKind:'normal boiling point', phaseLimitK:246.6, diffusion:.09, source:`${NIST}C811972&Mask=4` },
  { id:'C4H6_13', name:'1,3-Butadiene', formula:'C₄H₆', state:'gas', molarMass:54.0904, phaseLimitKind:'normal boiling point', phaseLimitK:268.6, diffusion:.13, source:`${NIST}C106990&Mask=4` },
  { id:'iC4H8', name:'Isobutene', formula:'i-C₄H₈', state:'gas', molarMass:56.1063, phaseLimitKind:'normal boiling point', phaseLimitK:266.7, diffusion:.13, source:`${NIST}C115117&Mask=4` },
  { id:'transC4H8_2', name:'trans-2-Butene', formula:'trans-C₄H₈', state:'gas', molarMass:56.1063, phaseLimitKind:'normal boiling point', phaseLimitK:274.2, diffusion:.13, source:`${NIST}C624646&Mask=4` },
  { id:'cisC4H8_2', name:'cis-2-Butene', formula:'cis-C₄H₈', state:'gas', molarMass:56.1063, phaseLimitKind:'normal boiling point', phaseLimitK:276.84, diffusion:.13, source:`${NIST}C590181&Mask=4` },
  { id:'C3H4', name:'Propyne', formula:'C₃H₄', state:'gas', molarMass:40.0639, phaseLimitKind:'normal boiling point', phaseLimitK:250, diffusion:.15, source:`${NIST}C74997&Mask=4` },
  { id:'C2H5F', name:'Ethyl fluoride', formula:'C₂H₅F', state:'gas', molarMass:48.0595, phaseLimitKind:'normal boiling point', phaseLimitK:235.5, diffusion:.13, source:`${NIST}C353366&Mask=4` },
  { id:'C2H4F2_11', name:'1,1-Difluoroethane', formula:'1,1-C₂H₄F₂', state:'gas', molarMass:66.05, phaseLimitKind:'normal boiling point', phaseLimitK:248.45, diffusion:.11, source:`${NIST}C75376&Mask=4` },
  { id:'CClF3', name:'Trifluorochloromethane', formula:'CClF₃', state:'gas', molarMass:104.459, phaseLimitKind:'normal boiling point', phaseLimitK:191.65, diffusion:.09, source:`${NIST}C75729&Mask=4` },
  { id:'C2H3F3_111', name:'1,1,1-Trifluoroethane', formula:'1,1,1-C₂H₃F₃', state:'gas', molarMass:84.0404, phaseLimitKind:'normal boiling point', phaseLimitK:226.45, diffusion:.10, source:`${NIST}C420462&Mask=4` },
  { id:'neoC5H12', name:'Neopentane', formula:'neo-C₅H₁₂', state:'gas', molarMass:72.1488, phaseLimitKind:'normal boiling point', phaseLimitK:282.6, diffusion:.10, source:`${NIST}C463821&Mask=4` },
  { id:'C2F6', name:'Hexafluoroethane', formula:'C₂F₆', state:'gas', molarMass:138.0118, phaseLimitKind:'normal boiling point', phaseLimitK:195, diffusion:.08, source:`${NIST}C76164&Mask=4` },
  { id:'C3F8', name:'Octafluoropropane', formula:'C₃F₈', state:'gas', molarMass:188.0193, phaseLimitKind:'normal boiling point', phaseLimitK:236.5, diffusion:.07, source:`${NIST}C76197&Mask=4` },
  { id:'C2H3F', name:'Vinyl fluoride', formula:'C₂H₃F', state:'gas', molarMass:46.0436, phaseLimitKind:'normal boiling point', phaseLimitK:201, diffusion:.14, source:`${NIST}C75025&Mask=4` },
  { id:'C2F4', name:'Tetrafluoroethylene', formula:'C₂F₄', state:'gas', molarMass:100.015, phaseLimitKind:'normal boiling point', phaseLimitK:196.8, diffusion:.10, source:`${NIST}C116143&Mask=4` },
  { id:'C3F6', name:'Hexafluoropropylene', formula:'C₃F₆', state:'gas', molarMass:150.0225, phaseLimitKind:'normal boiling point', phaseLimitK:244, diffusion:.08, source:`${NIST}C116154&Mask=4` },
  { id:'allene', name:'Allene', formula:'C₃H₄', state:'gas', molarMass:40.0639, phaseLimitKind:'normal boiling point', phaseLimitK:240, diffusion:.15, source:`${NIST}C463490&Mask=4` },
  { id:'cycloC3H6', name:'Cyclopropane', formula:'c-C₃H₆', state:'gas', molarMass:42.0797, phaseLimitKind:'normal boiling point', phaseLimitK:240, diffusion:.15, source:`${NIST}C75194&Mask=4` },
  { id:'cycloC4H8', name:'Cyclobutane', formula:'c-C₄H₈', state:'gas', molarMass:56.1063, phaseLimitKind:'normal boiling point', phaseLimitK:284, diffusion:.13, source:`${NIST}C287230&Mask=4` },
  { id:'C4H6_1yne', name:'1-Butyne', formula:'1-C₄H₆', state:'gas', molarMass:54.0904, phaseLimitKind:'normal boiling point', phaseLimitK:283, diffusion:.13, source:`${NIST}C107006&Mask=4` },
  { id:'C4H4_vinylacetylene', name:'Vinylacetylene', formula:'C₄H₄', state:'gas', molarMass:52.0746, phaseLimitKind:'normal boiling point', phaseLimitK:276.15, diffusion:.14, source:`${NIST}C689974&Mask=4` },
  { id:'C2H2F2_11', name:'1,1-Difluoroethene', formula:'1,1-C₂H₂F₂', state:'gas', molarMass:64.0341, phaseLimitKind:'normal boiling point', phaseLimitK:190, diffusion:.13, source:`${NIST}C75387&Mask=4` },
  { id:'C2ClF3', name:'Chlorotrifluoroethene', formula:'C₂ClF₃', state:'gas', molarMass:116.470, phaseLimitKind:'normal boiling point', phaseLimitK:244.8, diffusion:.09, source:`${NIST}C79389&Mask=4` },
  { id:'CBrF3', name:'Bromotrifluoromethane', formula:'CBrF₃', state:'gas', molarMass:148.910, phaseLimitKind:'normal boiling point', phaseLimitK:215.3, diffusion:.08, source:`${NIST}C75638&Mask=4` },
  { id:'C2ClF5', name:'Chloropentafluoroethane', formula:'C₂ClF₅', state:'gas', molarMass:154.466, phaseLimitKind:'normal boiling point', phaseLimitK:235.2, diffusion:.07, source:`${NIST}C76153&Mask=4` },
  { id:'CF3I', name:'Trifluoroiodomethane', formula:'CF₃I', state:'gas', molarMass:195.9104, phaseLimitKind:'normal boiling point', phaseLimitK:250.6, diffusion:.07, source:`${NIST}C2314978&Mask=4` },
  { id:'COF2', name:'Carbonyl fluoride', formula:'COF₂', state:'gas', molarMass:66.0068, phaseLimitKind:'normal boiling point', phaseLimitK:190, diffusion:.11, source:`${NIST}C353504&Mask=4` },
  { id:'CH3NH2', name:'Methylamine', formula:'CH₃NH₂', state:'gas', molarMass:31.057, phaseLimitKind:'normal boiling point', phaseLimitK:266.8, diffusion:.16, source:`${NIST}C74895&Mask=4` },
  { id:'C2H7N', name:'Dimethylamine', formula:'C₂H₇N', state:'gas', molarMass:45.084, phaseLimitKind:'normal boiling point', phaseLimitK:281, diffusion:.14, source:`${NIST}C124403&Mask=4` },
  { id:'C3H9N', name:'Trimethylamine', formula:'C₃H₉N', state:'gas', molarMass:59.11, phaseLimitKind:'normal boiling point', phaseLimitK:275, diffusion:.12, source:`${NIST}C75503&Mask=4` },
  { id:'cC4F8', name:'Perfluorocyclobutane', formula:'c-C₄F₈', state:'gas', molarMass:200.031, phaseLimitKind:'normal boiling point', phaseLimitK:267.3, diffusion:.07, source:`${NIST}C115253&Mask=4` },
  { id:'COS', name:'Carbonyl sulfide', formula:'COS', state:'gas', molarMass:60.075, phaseLimitKind:'normal boiling point', phaseLimitK:222.91, diffusion:.12, source:`${NIST}C463581&Mask=4` },
  { id:'PF3', name:'Phosphorus trifluoride', formula:'PF₃', state:'gas', molarMass:87.968972, phaseLimitKind:'normal boiling point', phaseLimitK:171.6, diffusion:.10, source:`${NIST}C7783553&Mask=4` },
  { id:'SiF4', name:'Silicon tetrafluoride', formula:'SiF₄', state:'gas', molarMass:104.0791, phaseLimitKind:'normal boiling point', phaseLimitK:187, diffusion:.09, source:`${NIST}C7783611&Mask=4` },
  { id:'SiH2Cl2', name:'Dichlorosilane', formula:'SiH₂Cl₂', state:'gas', molarMass:101.007, phaseLimitKind:'normal boiling point', phaseLimitK:281.3, diffusion:.09, source:`${NIST}C4109960&Mask=4` },
  { id:'C4F6', name:'Hexafluoro-1,3-butadiene', formula:'C₄F₆', state:'gas', molarMass:162.0332, phaseLimitKind:'normal boiling point', phaseLimitK:279, diffusion:.08, source:`${NIST}C685632&Mask=4` },
  { id:'C3H3F5', name:'1,1,1,3,3-Pentafluoropropane', formula:'C₃H₃F₅', state:'gas', molarMass:134.0479, phaseLimitKind:'normal boiling point', phaseLimitK:288.5, diffusion:.08, source:`${NIST}C460731&Mask=4` },
  { id:'C3HF7', name:'1,1,1,2,3,3,3-Heptafluoropropane', formula:'C₃HF₇', state:'gas', molarMass:170.0289, phaseLimitKind:'normal boiling point', phaseLimitK:255, diffusion:.07, source:`${NIST}C431890&Mask=4` },
  { id:'C3ClF7', name:'2-Chloroheptafluoropropane', formula:'C₃ClF₇', state:'gas', molarMass:204.474, phaseLimitKind:'normal boiling point', phaseLimitK:271, diffusion:.07, source:`${NIST}C76186&Mask=4` },
  { id:'CHCl2F', name:'Fluorodichloromethane', formula:'CHCl₂F', state:'gas', molarMass:102.923, phaseLimitKind:'normal boiling point', phaseLimitK:282, diffusion:.09, source:`${NIST}C75434&Mask=4` },
  { id:'C2Cl2F4', name:'1,2-Dichlorotetrafluoroethane', formula:'C₂Cl₂F₄', state:'gas', molarMass:170.921, phaseLimitKind:'normal boiling point', phaseLimitK:276.9, diffusion:.07, source:`${NIST}C76142&Mask=4` },
  { id:'CH2O', name:'Formaldehyde', formula:'CH₂O', state:'gas', molarMass:30.026, phaseLimitKind:'normal boiling point', phaseLimitK:253.85, diffusion:.16, source:`${NIST}C50000&Mask=4` },
  { id:'CH3SH', name:'Methanethiol', formula:'CH₃SH', state:'gas', molarMass:48.1075, phaseLimitKind:'normal boiling point', phaseLimitK:279.1, diffusion:.13, source:`${NIST}C74931&Mask=4` },
  { id:'C3H2F6_136', name:'1,1,1,3,3,3-Hexafluoropropane', formula:'C₃H₂F₆', state:'gas', molarMass:152.039, phaseLimitKind:'normal boiling point', phaseLimitK:272.1, diffusion:.08, source:`${NIST}C690391&Mask=4` },
  { id:'C3H2F6_1233', name:'1,1,1,2,3,3-Hexafluoropropane', formula:'C₃H₂F₆', state:'gas', molarMass:152.039, phaseLimitKind:'normal boiling point', phaseLimitK:279.7, diffusion:.08, source:`${NIST}C431630&Mask=4` },
  { id:'PF5', name:'Phosphorus pentafluoride', formula:'PF₅', state:'gas', molarMass:125.9658, phaseLimitKind:'normal boiling point', phaseLimitK:188.3, diffusion:.09, source:`${NIST}C7647190&Mask=4` },
  { id:'NO', name:'Nitric oxide', formula:'NO', state:'gas', molarMass:30.0061, phaseLimitKind:'normal boiling point', phaseLimitK:121.4, diffusion:.16, source:`${NIST}C10102439&Mask=4` },
  { id:'C2H4O', name:'Ethylene oxide', formula:'C₂H₄O', state:'gas', molarMass:44.0526, phaseLimitKind:'normal boiling point', phaseLimitK:283.7, diffusion:.14, source:`${NIST}C75218&Mask=4` },
  { id:'COCl2', name:'Phosgene', formula:'COCl₂', state:'gas', molarMass:98.916, phaseLimitKind:'normal boiling point', phaseLimitK:280.7, diffusion:.09, source:`${NIST}C75445&Mask=4` },
  { id:'NOCl', name:'Nitrosyl chloride', formula:'NOCl', state:'gas', molarMass:65.459, phaseLimitKind:'normal boiling point', phaseLimitK:267.1, diffusion:.11, source:`${NIST}C2696926&Mask=4` },
  { id:'SO2F2', name:'Sulfuryl fluoride', formula:'SO₂F₂', state:'gas', molarMass:102.061, phaseLimitKind:'normal boiling point', phaseLimitK:218.8, diffusion:.09, source:`${NIST}C2699798&Mask=4` },
  { id:'C2H3ClF2', name:'1-Chloro-1,1-difluoroethane', formula:'C₂H₃ClF₂', state:'gas', molarMass:100.494, phaseLimitKind:'normal boiling point', phaseLimitK:263.2, diffusion:.10, source:`${NIST}C1717006&Mask=4` },
  { id:'CBrClF2', name:'Bromochlorodifluoromethane', formula:'CBrClF₂', state:'gas', molarMass:165.361, phaseLimitKind:'normal boiling point', phaseLimitK:270.6, diffusion:.08, source:`${NIST}C353593&Mask=4` },
  { id:'C2BrF5', name:'Bromopentafluoroethane', formula:'C₂BrF₅', state:'gas', molarMass:198.918, phaseLimitKind:'normal boiling point', phaseLimitK:252, diffusion:.07, source:`${NIST}C354552&Mask=4` },
  { id:'SF4', name:'Sulfur tetrafluoride', formula:'SF₄', state:'gas', molarMass:108.052, phaseLimitKind:'normal boiling point', phaseLimitK:236, diffusion:.09, source:`${NIST}C7783600&Mask=4` },
  { id:'ClF5', name:'Chlorine pentafluoride', formula:'ClF₅', state:'gas', molarMass:130.442, phaseLimitKind:'normal boiling point', phaseLimitK:260.3, diffusion:.08, source:`${NIST}C13637633&Mask=4` }
]);

const GAS_BY_ID = new Map(CURATED_ROOM_TEMPERATURE_GASES.map(gas => [gas.id, gas]));

// Curated identities use the conserved field in Normal Mode even where a
// periodic-table boiling point alone would misclassify a low-pressure sample.
export function isCuratedFieldGas(id) {
  return GAS_BY_ID.has(id);
}

export function gasRegistryProfile(id) {
  const gas = GAS_BY_ID.get(id);
  if (!gas) return null;
  return {
    molarMass:gas.molarMass,
    diffusion:gas.diffusion,
    phaseLimitKind:gas.phaseLimitKind,
    phaseLimitK:gas.phaseLimitK,
    ...(Number.isFinite(gas.phaseReferencePressureAtm) ? { phaseReferencePressureAtm:gas.phaseReferencePressureAtm } : {}),
    ...(gas.phaseBoundaries ? { phaseBoundaries:gas.phaseBoundaries.map(boundary => ({ ...boundary, temperatureRangeK:[...boundary.temperatureRangeK], ...(boundary.terms ? { terms:boundary.terms.map(term => [...term]) } : {}) })) } : {}),
  };
}

export function fieldGasProfile(id, fallback = {}) {
  return gasRegistryProfile(id) || {
    molarMass:Number(fallback.molarMass),
    diffusion:Number(fallback.diffusion)
  };
}
