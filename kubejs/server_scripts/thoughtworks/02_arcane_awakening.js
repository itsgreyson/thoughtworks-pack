// Thoughtworks ch2 The Source Awakens: Create Crafts & Additions, Ars Nouveau/Creo/Elemental/Additions,
// Iron's Spells (common ink only). Owns thoughtworks:thought_crystal and thoughtworks:forge_ring_02.
// No hellshelf here (moves to ch3). No Nether-only inputs.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch02/' + n
  var RING2 = 'thoughtworks:' + 'forge_ring_02'

  // Steam (ch2): Create: Steam Powered bronze boiler + burner -> steampowered:steam (tagged #c:steam below).
  // Modern Industrialization (incl. its steam age) is ch4: its bronze machine casing needs a Basic Neural Circuit.
  // Its ELECTRIC age entry (LV machine hull) needs a Basic Neural Circuit (ch4).
  if (Platform.isLoaded('modern_industrialization')) {
    event.replaceInput({ id: 'modern_industrialization:steam_age/bronze/machine_casing_asbl' }, '#c:gears/bronze', 'thoughtworks:neural_circuit_basic')
    event.replaceInput({ id: 'modern_industrialization:electric_age/hull/lv_machine_hull_asbl' }, 'modern_industrialization:analog_circuit', 'thoughtworks:neural_circuit_basic')
  }

  // MI's bronze boiler would also give #c:steam in ch2: gate it so MI stays ch4
  if (Platform.isLoaded('modern_industrialization')) {
    // MI's assembler copies of the two gated recipes skip the token (gate self-test, 2026-12-07): remove them.
    event.remove({ id: 'modern_industrialization:assembler_generated/steam_age/bronze/machine_casing' })
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/hull/lv_machine_hull' })
    event.replaceInput({ id: 'modern_industrialization:steam_age/bronze/boiler_asbl' }, 'minecraft:furnace', 'thoughtworks:neural_circuit_basic')
    event.remove({ id: 'modern_industrialization:assembler_generated/steam_age/bronze/boiler' })
  }

  // ch2 bronze for Create: Steam Powered (Mekanism/MI bronze routes are ch4): copper + tin in a Create mixer, no heat
  event.custom({ type: 'create:mixing', ingredients: [{ tag: 'c:ingots/copper' }, { tag: 'c:ingots/copper' }, { tag: 'c:ingots/copper' }, { tag: 'c:ingots/tin' }],
    results: [{ id: 'mekanism:ingot_bronze', count: 4 }] }).id('thoughtworks:ch02/bronze_mixing')
  // Bronze sheet (review 2026-12-07: Steam Powered 3.2.1 ships no recipe for it, which blocked the Still): Create press.
  // Tagged #c:plates/bronze below, so it also counts as #steampowered:bronzeplate (burner, boiler, engine).
  if (Platform.isLoaded('steampowered')) {
    event.custom({ type: 'create:pressing', ingredients: [{ tag: 'c:ingots/bronze' }], results: [{ id: 'steampowered:bronze_sheet' }] })
      .id('thoughtworks:ch02/bronze_sheet_pressing')
  }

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

    // Thought Crystal: made in Cass's Source Still (see the Ring II block at the end of this file).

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
    event.shaped('waystones:warp_stone', ['GEG', 'ETE', 'GEG'], { G: '#c:gems/source', E: 'minecraft:ender_pearl', T: 'thoughtworks:thought_crystal' }).id(ID('warp_stone'))
    ;['waystone', 'mossy_waystone', 'blackstone_waystone', 'sandy_waystone', 'deepslate_waystone', 'end_stone_waystone',
      'mud_bricks_waystone', 'prismarine_waystone', 'purpur_waystone', 'red_nether_bricks_waystone'].forEach(w => {
      event.replaceInput({ output: 'waystones:' + w }, 'minecraft:obsidian', 'thoughtworks:synaptic_alloy_plate')
    })
    event.replaceInput({ output: 'waystones:waystone' }, 'minecraft:stone_bricks', 'ars_nouveau:sourcestone_small_bricks')
    // Rest of the waystone family is ch3 too: sharestones (obsidian), portstones (stone bricks), warp dust and scrolls get a Synaptic Alloy plate
    ;['black', 'blue', 'brown', 'cyan', 'gray', 'green', 'light_blue', 'light_gray', 'lime', 'magenta', 'orange', 'pink', 'purple', 'red', 'yellow'].forEach(c => {
      event.replaceInput({ output: 'waystones:' + c + '_sharestone' }, 'minecraft:obsidian', 'thoughtworks:synaptic_alloy_plate')
    })
    ;['black', 'blue', 'brown', 'cyan', 'gray', 'green', 'light_blue', 'light_gray', 'lime', 'magenta', 'orange', 'pink', 'purple', 'red', 'white', 'yellow'].forEach(c => {
      event.replaceInput({ output: 'waystones:' + c + '_portstone' }, 'minecraft:stone_bricks', 'thoughtworks:synaptic_alloy_plate')
    })
    event.replaceInput({ output: 'waystones:warp_dust' }, 'minecraft:amethyst_shard', 'thoughtworks:synaptic_alloy_plate')
    ;['warp_scroll', 'return_scroll', 'portal_scroll', 'twinbound_feather'].forEach(w => {
      event.replaceInput({ output: 'waystones:' + w }, 'minecraft:ink_sac', 'thoughtworks:synaptic_alloy_plate')
    })
    event.replaceInput({ output: 'waystones:epitaph' }, 'minecraft:deepslate', 'thoughtworks:synaptic_alloy_plate')
  }

  // Ars Additions Warp Index is a fast-travel network: needs a ch3 Synaptic Alloy plate
  if (Platform.isLoaded('ars_additions')) {
    event.remove({ id: 'ars_additions:apparatus/warp_index' })
    event.custom({
      type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: false,
      pedestalItems: [{ item: 'ars_nouveau:enchanters_eye' }, { item: 'ars_nouveau:scryers_crystal' }, { item: 'ars_nouveau:starbuncle_charm' },
        { item: 'ars_nouveau:bookwyrm_charm' }, { item: 'thoughtworks:synaptic_alloy_plate' }],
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
        input: { item: 'thoughtworks:' + 'neural_circuit_' + i[2] },
        results: [{ amount: 250, id: 'irons_spellbooks:' + i[0] + '_ink' }]
      }).id(ID('brew_' + i[0] + '_ink'))
    })
  }

  // Cass's Source Still (Modular Machinery Reborn + MMR Ars addon, DESIGN_MULTIBLOCKS_EARLY.md): the ch2 multiblock.
  // It makes the Thought Crystal and Forge Ring II from the same parts and source as the old Apparatus recipes,
  // plus steam (#c:steam, Steam Powered bronze boiler) piped into a fluid hatch. Source comes from jars through a
  // relay into one source input hatch: a hatch must hold a whole recipe's source, so the Still needs a BIG hatch (4,500).
  // Machine: kubejs/data/thoughtworks/machines/source_still.json. Until MMR + the Ars addon are in the pack, the old
  // Apparatus recipes below stay as the fallback.
  var STILL = Platform.isLoaded('modular_machinery_reborn') && Platform.isLoaded('modular_machinery_reborn_ars')
  var SIN = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { item: id }, count: n } })
  var STAG = (tag, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { tag: tag }, count: n } })
  var SOUT = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'output', sized_ingredient: { ingredient: { item: id }, count: n } })
  // JEI layout: MMR draws every requirement at (0,0) unless it has a "position", so give items and fluids their own slots.
  var mmrCustom = function (ev, o) {
    var n = 0, f = 0, rows = 0, rs = o.requirements
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i]
      if (r.type == 'modular_machinery_reborn:item' && r.mode == 'input') { r.position = { x: (n % 4) * 18, y: Math.floor(n / 4) * 18 }; n++ }
      else if (r.type == 'modular_machinery_reborn:item' && r.mode == 'output') { r.position = { x: 110, y: 8 } }
    }
    rows = Math.ceil(n / 4)
    for (var j = 0; j < rs.length; j++) {
      if (rs[j].type == 'modular_machinery_reborn:fluid') { rs[j].position = { x: f * 18, y: rows * 18 + 4 }; f++ }
    }
    return ev.custom(o)
  }
  var SOURCE = n => ({ type: 'modular_machinery_reborn:source', mode: 'input', source: n })
  var STEAM = n => ({ type: 'modular_machinery_reborn:fluid', mode: 'input', fluid: { tag: 'c:steam', amount: n } })
  if (STILL) {
    event.shaped(Item.of('modular_machinery_reborn:controller', '[modular_machinery_reborn:machine="thoughtworks:source_still"]'),
      ['SRS', 'BBB', 'CJC'],
      { S: 'ars_nouveau:sourcestone', R: 'ars_nouveau:relay', B: '#c:plates/bronze', C: 'create:brass_casing', J: 'ars_nouveau:source_jar' }
    ).id(ID('source_still_controller'))
    event.shaped('modular_machinery_reborn:fluidinputhatch_normal', [' B ', 'PTP', ' A '],
      { B: '#c:plates/bronze', P: 'create:fluid_pipe', T: 'create:fluid_tank', A: 'create:andesite_casing' }).id(ID('still_fluid_hatch'))
    event.shaped('modular_machinery_reborn_ars:sourceinputhatch_big', [' R ', 'SJS', ' C '],
      { R: 'ars_nouveau:relay', S: 'ars_nouveau:sourcestone', J: 'ars_nouveau:source_jar', C: 'create:brass_casing' }).id(ID('still_source_hatch'))

    // Thought Crystal: 4,000 source + 500 steam, 20 s.
    mmrCustom(event, {
      type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:source_still', time: 400,
      requirements: [STAG('c:gems/source', 2), SIN('create:electron_tube', 1), SIN('create:polished_rose_quartz', 1),
        SOURCE(4000), STEAM(500), SOUT('thoughtworks:thought_crystal', 1)]
    }).id(ID('thought_crystal'))

    // Forge Ring II: the old Apparatus parts, 4,500 source (was 5,000; the big hatch holds 4,500) + 1,000 steam, 60 s.
    // No cortex inside (F4, 2026-12-05): the stage consumes an empty cortex and a Kinetic Cortex.
    mmrCustom(event, {
      type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:source_still', time: 1200,
      requirements: [SIN('create:precision_mechanism', 1), SIN('createaddition:electric_motor', 1), SIN('ars_nouveau:relay', 1),
        SIN('ars_elemental:advanced_prism', 1), SIN('ars_additions:handy_haversack', 1), SIN('irons_spellbooks:common_ink', 1),
        SIN('ars_nouveau:source_gem_block', 2), SIN('thoughtworks:thought_crystal', 1),
        SOURCE(4500), STEAM(1000), SOUT(RING2, 1)]
    }).id(ID('forge_ring_02'))
  } else {
    // Thought Crystal (Greyson 2026-12-05): on the Enchanting Apparatus, which only draws source from jars.
    // The imbuement chamber self-generates 10 source/s with no jar nearby, which made the crystal nearly free.
    event.custom({
      type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: false,
      pedestalItems: [{ tag: 'c:gems/source' }, { tag: 'c:gems/source' }, { item: 'create:electron_tube' }],
      reagent: { item: 'create:polished_rose_quartz' },
      result: { count: 1, id: 'thoughtworks:thought_crystal' }, sourceCost: 4000
    }).id(ID('thought_crystal'))
    // Forge Ring 2. No cortex inside (F4, 2026-12-05): the stage consumes an empty cortex and a Kinetic Cortex.
    event.custom({
      type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: false,
      pedestalItems: [
        { item: 'create:precision_mechanism' }, { item: 'createaddition:electric_motor' }, { item: 'ars_nouveau:relay' },
        { item: 'ars_elemental:advanced_prism' }, { item: 'ars_additions:handy_haversack' }, { item: 'irons_spellbooks:common_ink' },
        { item: 'ars_nouveau:source_gem_block' }, { item: 'ars_nouveau:source_gem_block' }
      ],
      reagent: { item: 'thoughtworks:thought_crystal' },
      result: { count: 1, id: RING2 }, sourceCost: 5000
    }).id(ID('forge_ring_02'))
  }
})

ServerEvents.tags('item', event => {
  if (Platform.isLoaded('steampowered')) event.add('c:plates/bronze', 'steampowered:bronze_sheet')
})

ServerEvents.tags('fluid', event => {
  if (Platform.isLoaded('steampowered')) event.add('c:steam', 'steampowered:steam')
})
