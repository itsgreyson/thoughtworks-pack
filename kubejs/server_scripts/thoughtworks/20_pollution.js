// Fever / Scrubber recipes (core 0.1.29 blocks, DESIGN_POLLUTION.md). Balance lane, 2026-12-07.
// Pollution starts with Mekanism (ch4, Greyson 2026-12-07; core 0.1.36), so Tier I is ch4: Create + Mekanism parts, gated
// by a Basic Neural Circuit (the ch4 token; review H3: the Advanced one is made with Mekanism, so it can't gate Mekanism). Tier II (ch5) and III (ch8) take the previous chapter's cortex/circuits. Scaling rule: metal goes up per tier.
// No machine makes these, so hand recipes are fine (machine-only rule doesn't apply).
ServerEvents.recipes(event => {
  // Structure (ch4). Casing is bulk (about 20 per scrubber), so 2 per craft.
  event.shaped('2x thoughtworks:scrubber_casing', ['SWS', 'WCW', 'SWS'], {
    S: '#c:ingots/osmium', W: '#minecraft:wool', C: 'create:andesite_casing'
  })
  event.shaped('thoughtworks:scrubber_vent', [' B ', 'SFS', ' C '], {
    B: 'minecraft:iron_bars', S: '#c:plates/iron', F: 'create:encased_fan', C: 'thoughtworks:scrubber_casing'
  })
  event.shaped('thoughtworks:scrubber_controller', ['BTB', 'PCP', 'BNB'], {
    B: '#c:plates/steel', T: 'mekanism:basic_control_circuit', P: 'create:precision_mechanism', C: 'thoughtworks:scrubber_casing',
    N: 'thoughtworks:neural_circuit_basic'
  })
  // Filter beds: the tier of the machine
  event.shaped('thoughtworks:filter_bed_charcoal', ['WKW', 'KCK', 'WKW'], {
    W: '#minecraft:wool', K: '#c:storage_blocks/charcoal', C: 'thoughtworks:scrubber_casing'
  })
  event.shaped('thoughtworks:filter_bed_reinforced', ['SAS', 'XFX', 'SAS'], {
    S: '#c:plates/steel', A: 'mekanism:alloy_infused', X: 'mekanism:elite_control_circuit',
    F: 'thoughtworks:filter_bed_charcoal'
  })
  event.shaped('thoughtworks:filter_bed_lattice', ['DUD', 'KFK', 'DUD'], {
    D: '#c:plates/desh', U: 'mekanism:ultimate_control_circuit', K: 'thoughtworks:cortex_beyond',
    F: 'thoughtworks:filter_bed_reinforced'
  }).keepIngredient('thoughtworks:cortex_beyond')
  // Consumable: 1 filter per 50 fever removed, keep it cheap
  event.shapeless('2x thoughtworks:air_filter', ['minecraft:paper', 'minecraft:paper', 'minecraft:charcoal', '#minecraft:wool'])
  // Early readout (ch1-2)
  event.shaped('thoughtworks:air_quality_monitor', ['SGS', 'STS', 'SRS'], {
    S: '#c:plates/iron', G: '#c:glass_panes', T: 'create:electron_tube', R: 'minecraft:comparator'
  })
})

// Power audit (2026-12-08, Greyson: "do all of your proposed changes"). POWER_AUDIT.md section 8.
ServerEvents.recipes(event => {
  // F1: Starbunclemania's Fluid Sourcelink turned 1 mB of lava (or ethanol, honey) into 1.6 / 1.6 / 0.3 source: free source
  // from a lava lake from ch2. Remove those three; milk and chocolate stay as toys, the reverse recipe stays.
  event.remove({ id: 'starbunclemania:fluid/lava_to_source' })
  event.remove({ id: 'starbunclemania:fluid/pnc_ethanol_to_source' })
  event.remove({ id: 'starbunclemania:fluid/create_honey_to_source' })
  // F2: Botania Mana Fluxfield was free clean FE from ch3. It now opens with Solar Flux and Lightning (ch9): Lunar Cortex key.
  event.remove({ id: 'botania:mana_fluxfield' })
  event.shaped('botania:mana_fluxfield', ['SRS', 'RMR', 'SRK'], {
    M: '#botania:manasteel_ingots', R: 'minecraft:redstone_block', S: 'botania:livingrock', K: 'thoughtworks:cortex_lunar'
  }).keepIngredient('thoughtworks:cortex_lunar').id('thoughtworks:ch09/entry/botania/mana_fluxfield')
})

