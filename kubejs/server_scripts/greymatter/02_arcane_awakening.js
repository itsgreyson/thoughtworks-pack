// Thoughtworks ch2 Arcane Awakening: Create Crafts & Additions, Ars Nouveau/Creo/Elemental/Additions,
// Iron's Spells (common ink only). Owns greymatter:thought_crystal and greymatter:forge_ring_02.
// No hellshelf here (moves to ch3). No Nether-only inputs.
ServerEvents.recipes(event => {
  var ID = n => 'greymatter:' + 'ch02/' + n
  var RING2 = 'greymatter:' + 'forge_ring_02'

  // Steam (ch2): Create: Steam Powered bronze boiler + burner -> steampowered:steam (tagged #c:steam below).
  // Modern Industrialization (incl. its steam age) is ch4: its bronze machine casing needs an Advanced Neural Circuit.
  // Its ELECTRIC age entry (LV machine hull) needs an Advanced Neural Circuit (ch4).
  if (Platform.isLoaded('modern_industrialization')) {
    event.replaceInput({ id: 'modern_industrialization:steam_age/bronze/machine_casing_asbl' }, '#c:gears/bronze', 'greymatter:neural_circuit_advanced')
    event.replaceInput({ id: 'modern_industrialization:electric_age/hull/lv_machine_hull_asbl' }, 'modern_industrialization:analog_circuit', 'greymatter:neural_circuit_advanced')
  }

  // MI's bronze boiler would also give #c:steam in ch2: gate it so MI stays ch4
  if (Platform.isLoaded('modern_industrialization')) {
    event.replaceInput({ id: 'modern_industrialization:steam_age/bronze/boiler_asbl' }, 'minecraft:furnace', 'greymatter:neural_circuit_advanced')
    event.remove({ id: 'modern_industrialization:assembler_generated/steam_age/bronze/boiler' })
  }

  // ch2 bronze for Create: Steam Powered (Mekanism/MI bronze routes are ch4): copper + tin in a Create mixer, no heat
  event.custom({ type: 'create:mixing', ingredients: [{ tag: 'c:ingots/copper' }, { tag: 'c:ingots/copper' }, { tag: 'c:ingots/copper' }, { tag: 'c:ingots/tin' }],
    results: [{ id: 'mekanism:ingot_bronze', count: 4 }] }).id('greymatter:ch02/bronze_mixing')

  // Common ink (the only ink source): ink sac + glass bottle + source gem. Loot and trader ink above common is removed.
  if (Platform.isLoaded('irons_spellbooks')) {
    event.shapeless('irons_spellbooks:common_ink', ['minecraft:ink_sac', 'minecraft:glass_bottle', '#c:gems/source']).id(ID('common_ink'))
    // Scroll Forge: ruined portals are rare, so plain obsidian replaces the crying obsidian
    event.replaceInput({ id: 'irons_spellbooks:scroll_forge' }, 'minecraft:crying_obsidian', 'minecraft:obsidian')
  }

  if (Platform.isLoaded('ars_nouveau')) {
    // Arcane essence (ch2 source, for Wandering Magician robes): imbue a source gem with amethyst and glowstone
    if (Platform.isLoaded('irons_spellbooks')) {
      event.custom({
        type: 'ars_nouveau:imbuement',
        input: { tag: 'c:gems/source' },
        output: { count: 1, id: 'irons_spellbooks:arcane_essence' },
        pedestalItems: [{ item: 'minecraft:amethyst_shard' }, { item: 'minecraft:glowstone_dust' }],
        source: 1000
      }).id(ID('arcane_essence'))
    }

    // Thought Crystal (Greyson 2026-12-05): on the Enchanting Apparatus, which only draws source from jars.
    // The imbuement chamber self-generates 10 source/s with no jar nearby, which made the crystal nearly free.
    event.custom({
      type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: false,
      pedestalItems: [{ tag: 'c:gems/source' }, { tag: 'c:gems/source' }, { item: 'create:electron_tube' }],
      reagent: { item: 'create:polished_rose_quartz' },
      result: { count: 1, id: 'greymatter:thought_crystal' }, sourceCost: 4000
    }).id(ID('thought_crystal'))

    // Mid-tier Ars machines need Create brass
    event.remove({ id: 'ars_nouveau:enchanting_apparatus' })
    event.shaped('ars_nouveau:enchanting_apparatus', ['NSN', 'BDB', 'NPN'], {
      N: '#c:nuggets/gold', S: 'ars_nouveau:sourcestone', B: '#c:ingots/brass', D: '#c:gems/diamond', P: 'create:precision_mechanism'
    }).id(ID('enchanting_apparatus'))
    event.remove({ id: 'ars_nouveau:arcane_core' })
    event.shaped('ars_nouveau:arcane_core', ['XCX', 'BGB', 'XCX'], {
      X: 'ars_nouveau:sourcestone', C: 'create:brass_casing', B: '#c:ingots/brass', G: '#c:gems/source'
    }).id(ID('arcane_core'))
    event.remove({ id: 'ars_nouveau:relay' })
    event.shaped('ars_nouveau:relay', ['B B', 'BMB', 'BEB'], { B: '#c:ingots/brass', M: '#c:storage_blocks/source', E: 'create:electron_tube' }).id(ID('relay'))
  }

  if (Platform.isLoaded('ars_elemental')) {
    // Advanced Prism: brass plate instead of nether quartz
    event.remove({ id: 'ars_elemental:advanced_prism' })
    event.shaped('ars_elemental:advanced_prism', ['QSQ', 'SPS', 'QSQ'], { Q: '#c:plates/brass', S: '#c:gems/source', P: 'ars_nouveau:spell_prism' }).id(ID('advanced_prism'))
  }

  // Create Crafts & Additions: first FE. Motor and alternator need brass-age parts.
  if (Platform.isLoaded('createaddition')) {
    event.remove({ id: 'createaddition:mechanical_crafting/alternator' })
    event.custom({
      type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc',
      key: { A: { item: 'create:brass_casing' }, I: { tag: 'c:plates/iron' }, R: { tag: 'c:rods/iron' }, S: { item: 'createaddition:copper_spool' } },
      pattern: ['  A  ', ' ISI ', 'ISRSI', ' ISI ', '  A  '],
      result: { count: 1, id: 'createaddition:alternator' }
    }).id(ID('alternator'))
    event.remove({ id: 'createaddition:mechanical_crafting/electric_motor' })
    event.custom({
      type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc',
      key: { A: { item: 'create:precision_mechanism' }, B: { tag: 'c:plates/brass' }, C: { item: 'createaddition:capacitor' }, R: { tag: 'c:rods/iron' }, S: { item: 'createaddition:copper_spool' } },
      pattern: ['  A  ', ' BSB ', 'BSRSB', ' BCB '],
      result: { count: 1, id: 'createaddition:electric_motor' }
    }).id(ID('electric_motor'))
  }

  // Waystones: Warp Stone is ch2 magic, the full Waystone block is ch3 (Synaptic Alloy plates)
  if (Platform.isLoaded('waystones')) {
    event.remove({ id: 'waystones:warp_stone' })
    event.shaped('waystones:warp_stone', ['GEG', 'ETE', 'GEG'], { G: '#c:gems/source', E: 'minecraft:ender_pearl', T: 'greymatter:thought_crystal' }).id(ID('warp_stone'))
    ;['waystone', 'mossy_waystone', 'blackstone_waystone', 'sandy_waystone', 'deepslate_waystone', 'end_stone_waystone',
      'mud_bricks_waystone', 'prismarine_waystone', 'purpur_waystone', 'red_nether_bricks_waystone'].forEach(w => {
      event.replaceInput({ output: 'waystones:' + w }, 'minecraft:obsidian', 'greymatter:synaptic_alloy_plate')
    })
    event.replaceInput({ output: 'waystones:waystone' }, 'minecraft:stone_bricks', 'ars_nouveau:sourcestone_small_bricks')
    // Rest of the waystone family is ch3 too: sharestones (obsidian), portstones (stone bricks), warp dust and scrolls get a Synaptic Alloy plate
    ;['black', 'blue', 'brown', 'cyan', 'gray', 'green', 'light_blue', 'light_gray', 'lime', 'magenta', 'orange', 'pink', 'purple', 'red', 'yellow'].forEach(c => {
      event.replaceInput({ output: 'waystones:' + c + '_sharestone' }, 'minecraft:obsidian', 'greymatter:synaptic_alloy_plate')
    })
    ;['black', 'blue', 'brown', 'cyan', 'gray', 'green', 'light_blue', 'light_gray', 'lime', 'magenta', 'orange', 'pink', 'purple', 'red', 'white', 'yellow'].forEach(c => {
      event.replaceInput({ output: 'waystones:' + c + '_portstone' }, 'minecraft:stone_bricks', 'greymatter:synaptic_alloy_plate')
    })
    event.replaceInput({ output: 'waystones:warp_dust' }, 'minecraft:amethyst_shard', 'greymatter:synaptic_alloy_plate')
    ;['warp_scroll', 'return_scroll', 'portal_scroll', 'twinbound_feather'].forEach(w => {
      event.replaceInput({ output: 'waystones:' + w }, 'minecraft:ink_sac', 'greymatter:synaptic_alloy_plate')
    })
    event.replaceInput({ output: 'waystones:epitaph' }, 'minecraft:deepslate', 'greymatter:synaptic_alloy_plate')
  }

  // Ars Additions Warp Index is a fast-travel network: needs a ch3 Synaptic Alloy plate
  if (Platform.isLoaded('ars_additions')) {
    event.remove({ id: 'ars_additions:apparatus/warp_index' })
    event.custom({
      type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: false,
      pedestalItems: [{ item: 'ars_nouveau:enchanters_eye' }, { item: 'ars_nouveau:scryers_crystal' }, { item: 'ars_nouveau:starbuncle_charm' },
        { item: 'ars_nouveau:bookwyrm_charm' }, { item: 'greymatter:synaptic_alloy_plate' }],
      reagent: { item: 'ars_nouveau:mundane_belt' },
      result: { count: 1, id: 'ars_additions:warp_index' }, sourceCost: 0
    }).id(ID('warp_index'))
  }

  // Iron's Spells ink gating: common ch2 (untouched); higher inks need later circuits
  if (Platform.isLoaded('irons_spellbooks')) {
    var inks = [['uncommon', 'common', 'advanced'], ['rare', 'uncommon', 'elite'], ['epic', 'rare', 'ultimate'], ['legendary', 'epic', 'omega']]
    inks.forEach(i => {
      event.remove({ id: 'irons_spellbooks:alchemist_cauldron/brew_' + i[0] + '_ink' })
      event.custom({
        type: 'irons_spellbooks:alchemist_cauldron_brew',
        base_fluid: { amount: 1000, id: 'irons_spellbooks:' + i[1] + '_ink' },
        input: { item: 'greymatter:' + 'neural_circuit_' + i[2] },
        results: [{ amount: 250, id: 'irons_spellbooks:' + i[0] + '_ink' }]
      }).id(ID('brew_' + i[0] + '_ink'))
    })
  }

  // Forge Ring 2. No cortex inside (F4, 2026-12-05): the stage consumes an empty cortex and a Kinetic Cortex.
  event.custom({
    type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: false,
    pedestalItems: [
      { item: 'create:precision_mechanism' }, { item: 'createaddition:electric_motor' }, { item: 'ars_nouveau:relay' },
      { item: 'ars_elemental:advanced_prism' }, { item: 'ars_additions:handy_haversack' }, { item: 'irons_spellbooks:common_ink' },
      { item: 'ars_nouveau:source_gem_block' }, { item: 'ars_nouveau:source_gem_block' }
    ],
    reagent: { item: 'greymatter:thought_crystal' },
    result: { count: 1, id: RING2 }, sourceCost: 5000
  }).id(ID('forge_ring_02'))
})

ServerEvents.tags('fluid', event => {
  if (Platform.isLoaded('steampowered')) event.add('c:steam', 'steampowered:steam')
})
