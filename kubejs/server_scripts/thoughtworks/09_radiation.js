// Ch9 radiation (Greyson 2026-12-08): every reactor makes radiation, and the Radiation Scrubber (core multiblock, pollution
// thread) is the one answer to it. NuclearCraft's cheap single-block Gas Scrubber would undercut it, so it is removed.
// Design: DESIGN_RADIATION_SCRUBBER.md. KubeJS 7 / Rhino: var only, no const/let.
ServerEvents.recipes(event => {
  event.remove({ output: 'nuclearcraft:gas_scrubber' })
})

// Spire (Radiation Scrubber, core 0.1.56 blocks; DESIGN_RADIATION_SCRUBBER.md). Balance, 2026-12-08. NO sketch in any recipe
// (Greyson 2026-12-08). Tier I is ch9 and sits below desh so a team can afford it before its first reactor; the chapter token
// (Lunar Cortex = ch9 key, Power ch11, Living ch13) is kept, never consumed. Casing is bulk: 2 per craft.
ServerEvents.recipes(event => {
  event.shaped('2x thoughtworks:spire_casing', ['LSL', 'SCS', 'LSL'], {
    L: '#c:plates/lead', S: '#c:plates/steel', C: 'chipped:hazard_yellow_concrete'
  })
  event.shaped('thoughtworks:spire_core', ['RPR', 'PCP', 'RPR'], {
    R: 'mekanism:alloy_reinforced', P: '#c:plates/lead', C: 'thoughtworks:spire_casing'
  })
  event.shaped('thoughtworks:spire_controller', ['LTL', 'ECE', 'LNL'], {
    L: '#c:plates/lead', T: 'nuclear_radiation:geiger_counter', E: 'mekanism:elite_control_circuit', C: 'thoughtworks:spire_casing',
    N: 'thoughtworks:cortex_lunar'
  }).keepIngredient('thoughtworks:cortex_lunar')
  // Tier caps: each tier is the previous one plus the next chapter's material.
  // 2026-12-12 sweep: this was lead plates, identical to the Spire core recipe, so the core always won and no cap could be crafted.
  // Greyson approved steel plates here (core keeps lead).
  event.shaped('thoughtworks:spire_cap_1', ['RSR', 'SCS', 'RSR'], {
    R: 'mekanism:alloy_reinforced', S: '#c:plates/steel', C: 'thoughtworks:spire_casing'
  })
  event.shaped('thoughtworks:spire_cap_2', ['DAD', 'KCK', 'DAD'], {
    D: '#c:plates/desh', A: 'mekanism:alloy_atomic', K: 'thoughtworks:cortex_power', C: 'thoughtworks:spire_cap_1'
  }).keepIngredient('thoughtworks:cortex_power')
  event.shaped('thoughtworks:spire_cap_3', ['UAU', 'KCK', 'UAU'], {
    U: 'thoughtworks:neural_circuit_ultimate', A: 'mekanism:alloy_atomic', K: 'thoughtworks:cortex_life', C: 'thoughtworks:spire_cap_2'
  }).keepIngredient('thoughtworks:cortex_life')
  // The consumable filter: hazmat fiber + lead + Prussian blue (it binds fallout).
  event.shaped('2x thoughtworks:rad_filter', ['FBF', 'PLP', 'FBF'], {
    F: 'nuclear_radiation:hazmat_fiber', B: 'nuclear_radiation:prussian_blue', P: 'minecraft:paper', L: '#c:plates/lead'
  })
})
