// Thoughtworks ch2 The Source Awakens: Create Crafts & Additions, Ars Nouveau/Creo/Elemental/Additions,
// Iron's Spells (common ink only). Owns thoughtworks:thought_crystal and thoughtworks:forge_ring_02.
// No hellshelf here (moves to ch3). No Nether-only inputs.
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch02/' + n
  var RING2 = 'thoughtworks:' + 'forge_ring_02'

  // Steam (ch2): Create: Steam Powered bronze boiler + burner -> steampowered:steam (tagged #c:steam below).
  // Modern Industrialization (incl. its steam age) is late game (ch10): its entry recipes are gated in 04n_mi_late.js.

  // ch2 bronze for Create: Steam Powered (Mekanism/MI bronze routes are ch4): copper + tin in a Create mixer, no heat
  event.custom({ type: 'create:mixing', ingredients: [{ tag: 'c:ingots/copper' }, { tag: 'c:ingots/copper' }, { tag: 'c:ingots/copper' }, { tag: 'c:ingots/tin' }],
    results: [{ id: 'mekanism:ingot_bronze', count: 4 }] }).id('thoughtworks:ch02/bronze_mixing')
  // Bronze sheet (review 2026-12-07: Steam Powered 3.2.1 ships no recipe for it, which blocked the Still): Create press.
  // Tagged #c:plates/bronze below, so it also counts as #steampowered:bronzeplate (burner, boiler, engine).
  if (Platform.isLoaded('steampowered')) {
    event.custom({ type: 'create:pressing', ingredients: [{ tag: 'c:ingots/bronze' }], results: [{ id: 'steampowered:bronze_sheet' }] })
      .id('thoughtworks:ch02/bronze_sheet_pressing')
  }

  // Bronze sheet -> furnace gave the ingot back plus XP, forever (chapter 2 review 2026-12-26)
  event.remove({ id: 'nuclearcraft:smelting/bronze_plate' })
  event.remove({ id: 'nuclearcraft:blasting/bronze_plate' })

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

    // Attuned Gem (ch2 longer round): imbue a source gem with magebloom and amethyst
    event.custom({
      type: 'ars_nouveau:imbuement', input: { item: 'ars_nouveau:source_gem' }, output: { count: 1, id: 'thoughtworks:attuned_gem' },
      pedestalItems: [{ item: 'ars_nouveau:magebloom_fiber' }, { item: 'minecraft:amethyst_shard' }], source: 1000
    }).id(ID('attuned_gem'))
    // Source Winding: Create sequenced assembly on a bronze sheet (feeds Ring II and the stage 2 Forge run)
    var WIND = 'thoughtworks:incomplete_source_winding'
    var WD = i => ({ type: 'create:deploying', ingredients: [{ item: WIND }, { item: i }], results: [{ id: WIND }] })
    event.custom({
      type: 'create:sequenced_assembly', ingredient: { item: 'steampowered:bronze_sheet' }, loops: 2,
      results: [{ id: 'thoughtworks:source_winding' }], transitional_item: { id: WIND },
      sequence: [WD('createaddition:copper_wire'), WD('thoughtworks:attuned_gem'), WD('createaddition:copper_wire'),
        { type: 'create:pressing', ingredients: [{ item: WIND }], results: [{ id: WIND }] }]
    }).id(ID('source_winding'))

    // Thought Crystal: made in Cass's Source Still (see the Ring II block at the end of this file).

    // Mid-tier Ars machines need Create brass
    event.remove({ id: 'ars_nouveau:enchanting_apparatus' })
    event.shaped('ars_nouveau:enchanting_apparatus', ['NSN', 'BDB', 'NPN'], {
      N: '#c:nuggets/gold', S: 'ars_nouveau:sourcestone', B: '#c:ingots/brass', D: '#c:gems/diamond', P: 'create:precision_mechanism'
    }).id(ID('enchanting_apparatus'))

    // Ars costs on the ch2 Create tier (Greyson 2026-12-26): brass sheets first, then brass casings, then Source Windings.
    // The parts a base needs in numbers (relays, pedestals) come off Create lines; arcane core and prism off Mechanical Crafters.
    var shaped = (name, out, pattern, key) => {
      event.remove({ id: name })
      event.shaped(out, pattern, key).id(ID(out.split(':')[1]))
    }
    var apparatus = (name, out, reagent, pedestals, keep) => {
      event.remove({ id: name })
      event.custom({ type: 'ars_nouveau:enchanting_apparatus', keepNbtOfReagent: !!keep, pedestalItems: pedestals,
        reagent: reagent, result: { count: 1, id: out }, sourceCost: 0 }).id(ID(out.split(':')[1]))
    }
    var PL = '#c:plates/brass', CAS = 'create:brass_casing', WIND_ITEM = 'thoughtworks:source_winding'
    // tier 1: brass sheet, ingot, nugget
    shaped('ars_nouveau:imbuement_chamber', 'ars_nouveau:imbuement_chamber', ['XYX', 'X X', 'XYX'], { X: 'ars_nouveau:archwood_planks', Y: PL })
    shaped('ars_nouveau:source_jar', 'ars_nouveau:source_jar', ['YYY', 'GBG', 'YYY'], { Y: 'ars_nouveau:archwood_slab', G: '#c:glass_blocks', B: PL })
    shaped('ars_nouveau:agronomic_sourcelink', 'ars_nouveau:agronomic_sourcelink', [' S ', 'BWB', ' S '], { S: '#c:gems/source', B: PL, W: 'minecraft:wheat' })
    shaped('ars_nouveau:scribes_table', 'ars_nouveau:scribes_table', ['XXX', 'Y Y', 'Z Z'], { X: 'ars_nouveau:archwood_slab', Y: '#c:nuggets/brass', Z: '#c:logs/archwood' })
    apparatus('ars_nouveau:dominion_wand', 'ars_nouveau:dominion_wand', { item: 'minecraft:stick' },
      [{ tag: 'c:gems/source' }, { tag: 'c:gems/source' }, { tag: 'c:ingots/brass' }])
    // tier 2: brass casing
    shaped('ars_nouveau:volcanic_sourcelink', 'ars_nouveau:volcanic_sourcelink', [' S ', 'CLC', ' S '], { S: '#c:gems/source', C: CAS, L: 'minecraft:lava_bucket' })
    // Audit 12-31: mushroom stew needs the heated mixer (chapter 3) and this is a chapter 2 quest, so it takes the raw mushrooms.
    shaped('ars_nouveau:mycelial_sourcelink', 'ars_nouveau:mycelial_sourcelink', ['RSB', 'CMC', 'BSR'], { S: '#c:gems/source', C: CAS, M: 'minecraft:bowl', R: 'minecraft:red_mushroom', B: 'minecraft:brown_mushroom' })
    shaped('ars_nouveau:spell_prism', 'ars_nouveau:spell_prism', ['CXC', 'XQX', 'CXC'], { C: CAS, X: 'ars_nouveau:archwood_planks', Q: '#c:storage_blocks/quartz' })
    shaped('ars_nouveau:blank_thread', 'ars_nouveau:blank_thread', ['MMM', 'NCN', 'MMM'], { M: 'ars_nouveau:magebloom_fiber', N: '#c:nuggets/brass', C: CAS })
    // tier 3: Source Winding
    apparatus('ars_nouveau:wand', 'ars_nouveau:wand', { tag: 'c:logs/archwood' },
      [{ tag: 'c:gems/source' }, { tag: 'c:gems/source' }, { tag: 'c:gems/source' }, { tag: 'c:gems/source' }, { item: WIND_ITEM }, { item: WIND_ITEM },
        { item: 'ars_nouveau:air_essence' }, { item: 'ars_nouveau:manipulation_essence' }])
    apparatus('ars_nouveau:enchanters_sword', 'ars_nouveau:enchanters_sword', { item: 'minecraft:diamond_sword' },
      [{ tag: 'c:gems/diamond' }, { item: WIND_ITEM }, { item: WIND_ITEM }, { tag: 'c:storage_blocks/source' }, { tag: 'c:storage_blocks/source' }], true)

    // Arcane Core: Mechanical Crafters
    var mech = (name, out, pattern, key) => {
      event.remove({ id: name })
      event.custom({ type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc', key: key, pattern: pattern,
        result: { count: 1, id: out } }).id(ID(out.split(':')[1]))
    }
    mech('ars_nouveau:arcane_core', 'ars_nouveau:arcane_core', ['XCX', 'BGB', 'XCX'],
      { X: { item: 'ars_nouveau:sourcestone' }, C: { item: CAS }, B: { tag: 'c:ingots/brass' }, G: { tag: 'c:gems/source' } })

    // Relay and Arcane Pedestal: Create sequenced assembly lines
    var deploy = (part, ing) => ({ type: 'create:deploying', ingredients: [{ item: part }, ing], results: [{ id: part }] })
    var press = part => ({ type: 'create:pressing', ingredients: [{ item: part }], results: [{ id: part }] })
    var line = (name, out, base, steps) => {
      var part = 'thoughtworks:incomplete_' + out.split(':')[1]
      event.remove({ id: name })
      event.custom({ type: 'create:sequenced_assembly', ingredient: base, loops: 1, results: [{ id: out }],
        transitional_item: { id: part }, sequence: steps.map(ing => deploy(part, ing)).concat([press(part)]) }).id(ID(out.split(':')[1]))
    }
    var sheet = { tag: 'c:plates/brass' }, stone = { item: 'ars_nouveau:sourcestone' }
    line('ars_nouveau:relay', 'ars_nouveau:relay', { item: CAS },
      [{ item: 'ars_nouveau:source_gem_block' }, { item: 'create:electron_tube' }, sheet, sheet, sheet, sheet, sheet])
    line('ars_nouveau:arcane_pedestal', 'ars_nouveau:arcane_pedestal', stone, [stone, stone, stone, { tag: 'c:gems/source' }, sheet])
  }

  if (Platform.isLoaded('ars_elemental')) {
    // Advanced Prism: brass plate instead of nether quartz, on Mechanical Crafters
    event.remove({ id: 'ars_elemental:advanced_prism' })
    event.custom({
      type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc',
      key: { Q: { tag: 'c:plates/brass' }, S: { tag: 'c:gems/source' }, P: { item: 'ars_nouveau:spell_prism' } }, pattern: ['QSQ', 'SPS', 'QSQ'],
      result: { count: 1, id: 'ars_elemental:advanced_prism' }
    }).id(ID('advanced_prism'))
  }

  if (Platform.isLoaded('ars_additions')) {
    // Handy Haversack (a Ring II input): brass casing instead of gold
    event.remove({ id: 'ars_additions:handy_haversack' })
    event.shaped('ars_additions:handy_haversack', ['SCS', 'WEW', 'WWW'], {
      S: 'minecraft:string', C: 'create:brass_casing', W: 'minecraft:purple_wool', E: 'minecraft:ender_pearl'
    }).id(ID('handy_haversack'))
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
      key: { A: { item: 'thoughtworks:source_winding' }, B: { tag: 'c:plates/brass' }, C: { item: 'createaddition:capacitor' }, R: { tag: 'c:rods/iron' }, S: { item: 'createaddition:copper_spool' } },
      pattern: ['  A  ', ' BSB ', 'BSRSB', ' BCB '],
      result: { count: 1, id: 'createaddition:electric_motor' }
    }).id(ID('electric_motor'))
  }

  // Waystones (Greyson 2026-12-11: no waystones before thought essence, which is chapter 2).
  // Every Waystone, Sharestone and Portstone recipe already takes a Warp Stone, and the Warp Stone takes a Thought Crystal,
  // so the whole block family opens in ch2 with no further change (obsidian and stone bricks stay as the mod has them).
  // The recipes with no Warp Stone in them (warp dust, scrolls, feather, epitaph) get one Thought Crystal instead of a plain part.
  if (Platform.isLoaded('waystones')) {
    event.remove({ id: 'waystones:warp_stone' })
    event.shaped('waystones:warp_stone', ['GEG', 'ETE', 'GEG'], { G: '#c:gems/source', E: 'minecraft:ender_pearl', T: 'thoughtworks:thought_crystal' }).id(ID('warp_stone'))
    event.replaceInput({ output: 'waystones:waystone' }, 'minecraft:stone_bricks', 'ars_nouveau:sourcestone_small_bricks')
    event.replaceInput({ output: 'waystones:warp_dust' }, 'minecraft:amethyst_shard', 'thoughtworks:thought_crystal')
    ;['warp_scroll', 'return_scroll', 'portal_scroll', 'twinbound_feather'].forEach(w => {
      event.replaceInput({ output: 'waystones:' + w }, 'minecraft:ink_sac', 'thoughtworks:thought_crystal')
    })
    event.replaceInput({ output: 'waystones:epitaph' }, 'minecraft:deepslate', 'thoughtworks:thought_crystal')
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
  // JEI layout: MMR draws every requirement at (0,0) unless it has a "position", so give items, fluids, energy and source their own slots.
  var mmrCustom = function (ev, o) {
    var n = 0, f = 0, rows = 0, rs = o.requirements
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i]
      if (r.type == 'modular_machinery_reborn:item' && r.mode == 'input') { r.position = { x: (n % 4) * 18, y: Math.floor(n / 4) * 18 }; n++ }
      else if (r.type == 'modular_machinery_reborn:item' && r.mode == 'output') { r.position = { x: 110, y: 8 } }
    }
    rows = Math.ceil(n / 4)
    for (var j = 0; j < rs.length; j++) {
      if (/:(fluid|energy_per_tick|source)$/.test(rs[j].type)) { rs[j].position = { x: f * 18, y: rows * 18 + 4 }; f++ }
    }
    return ev.custom(o)
  }
  var SOURCE = n => ({ type: 'modular_machinery_reborn:source', mode: 'input', source: n })
  var STEAM = n => ({ type: 'modular_machinery_reborn:fluid', mode: 'input', fluid: { type: 'neoforge:compound', children: [{ fluid: 'steampowered:steam' }, { tag: 'c:steam' }], amount: n } })
  if (STILL) {
    event.shaped(Item.of('modular_machinery_reborn:controller', '[modular_machinery_reborn:machine="thoughtworks:source_still"]'),
      ['SRS', 'BBB', 'CJC'],
      { S: 'ars_nouveau:sourcestone', R: 'ars_nouveau:relay', B: '#c:plates/bronze', C: 'create:brass_casing', J: 'ars_nouveau:source_jar' }
    ).id(ID('source_still_controller'))
    event.shaped('modular_machinery_reborn:fluidinputhatch_normal', [' B ', 'PTP', ' A '],
      { B: '#c:plates/bronze', P: 'create:fluid_pipe', T: 'create:fluid_tank', A: 'create:andesite_casing' }).id(ID('still_fluid_hatch'))
    event.shaped('modular_machinery_reborn_ars:sourceinputhatch_big', ['WRW', 'SJS', 'W W'], {
      R: 'ars_nouveau:relay', J: 'ars_nouveau:source_jar', S: 'ars_nouveau:sourcestone', W: 'thoughtworks:source_winding'
    }).id(ID('still_source_hatch'))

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
      requirements: [SIN('thoughtworks:source_winding', 144), SIN('createaddition:electric_motor', 16), SIN('ars_nouveau:relay', 16),
        SIN('ars_elemental:advanced_prism', 1), SIN('ars_additions:handy_haversack', 1), SIN('irons_spellbooks:common_ink', 1),
        SIN('ars_nouveau:source_gem_block', 2), SIN('thoughtworks:thought_crystal', 16)
        // chapter 2's two boss drops; skipped by a core jar that has no such item yet, so the ring stays craftable
        ].concat(['thoughtworks:source_bladder', 'thoughtworks:heartberry'].filter(id => Item.exists(id)).map(id => SIN(id, 1)),
        [SOURCE(4500), STEAM(1000), SOUT(RING2, 1)])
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
        { item: 'thoughtworks:source_winding' }, { item: 'createaddition:electric_motor' }, { item: 'ars_nouveau:relay' },
        { item: 'ars_elemental:advanced_prism' }, { item: 'ars_additions:handy_haversack' }, { item: 'irons_spellbooks:common_ink' },
        { item: 'ars_nouveau:source_gem_block' }, { item: 'ars_nouveau:source_gem_block' }
      ].concat(['thoughtworks:source_bladder', 'thoughtworks:heartberry'].filter(id => Item.exists(id)).map(id => ({ item: id }))),
      reagent: { item: 'thoughtworks:thought_crystal' },
      result: { count: 1, id: RING2 }, sourceCost: 5000
    }).id(ID('forge_ring_02'))
  }
})

ServerEvents.tags('item', event => {
  if (Platform.isLoaded('steampowered')) {
    event.add('c:plates/bronze', 'steampowered:bronze_sheet')
    // Steam Powered accepts brass as "bronze", which skipped the ch2 bronze and tin step
    event.remove('steampowered:bronze', '#c:ingots/brass')
    event.remove('steampowered:bronzeplate', '#c:plates/brass')
  }
})

ServerEvents.tags('fluid', event => {
  if (Platform.isLoaded('steampowered')) event.add('c:steam', 'steampowered:steam')
})
