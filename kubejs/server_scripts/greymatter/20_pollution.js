// Fever / Scrubber recipes (core 0.1.29 blocks, DESIGN_POLLUTION.md). Balance lane, 2026-12-07.
// Tier I is ch2, so it uses Create parts only (IE opens at ch3). Tier II (ch5) and III (ch8) take the previous
// chapter's cortex as their entry token, like other mod entries. Scaling rule: metal goes up per tier.
// No machine makes these, so hand recipes are fine (machine-only rule doesn't apply).
ServerEvents.recipes(event => {
  // Structure (ch2). Casing is bulk (about 20 per scrubber), so 2 per craft.
  event.shaped('2x greymatter:scrubber_casing', ['SWS', 'WCW', 'SWS'], {
    S: '#c:plates/iron', W: '#minecraft:wool', C: 'create:andesite_casing'
  })
  event.shaped('greymatter:scrubber_vent', [' B ', 'SFS', ' C '], {
    B: 'minecraft:iron_bars', S: '#c:plates/iron', F: 'create:encased_fan', C: 'greymatter:scrubber_casing'
  })
  event.shaped('greymatter:scrubber_controller', ['BTB', 'PCP', 'BTB'], {
    B: '#c:plates/brass', T: 'create:electron_tube', P: 'create:precision_mechanism', C: 'greymatter:scrubber_casing'
  })
  // Filter beds: the tier of the machine
  event.shaped('greymatter:filter_bed_charcoal', ['WKW', 'KCK', 'WKW'], {
    W: '#minecraft:wool', K: '#c:storage_blocks/charcoal', C: 'greymatter:scrubber_casing'
  })
  event.shaped('greymatter:filter_bed_reinforced', ['SAS', 'XFX', 'SAS'], {
    S: '#c:plates/steel', A: 'mekanism:alloy_infused', X: 'mekanism:elite_control_circuit',
    F: 'greymatter:filter_bed_charcoal'
  })
  event.shaped('greymatter:filter_bed_lattice', ['DUD', 'KFK', 'DUD'], {
    D: '#c:plates/desh', U: 'mekanism:ultimate_control_circuit', K: 'greymatter:cortex_beyond',
    F: 'greymatter:filter_bed_reinforced'
  })
  // Consumable: 1 filter per 50 fever removed, keep it cheap
  event.shapeless('2x greymatter:air_filter', ['minecraft:paper', 'minecraft:paper', 'minecraft:charcoal', '#minecraft:wool'])
  // Early readout (ch1-2)
  event.shaped('greymatter:air_quality_monitor', ['SGS', 'STS', 'SRS'], {
    S: '#c:plates/iron', G: '#c:glass_panes', T: 'create:electron_tube', R: 'minecraft:comparator'
  })
})
