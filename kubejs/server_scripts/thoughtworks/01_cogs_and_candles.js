// Thoughtworks ch1 Cogs and Candles: Create, Farmer's Delight, Iron Furnaces, Cooking for Blockheads,
// early storage, Hexerei. Owns thoughtworks:empty_cortex and thoughtworks:forge_ring_01.
// No Nether-only inputs anywhere in this chapter (the Nether opens in ch3).
ServerEvents.recipes(event => {
  var ID = n => 'thoughtworks:' + 'ch01/' + n
  var RING1 = 'thoughtworks:' + 'forge_ring_01'

  if (Platform.isLoaded('create')) {
    // Brass WITHOUT heat (no Blaze Burner before the Nether): copper + zinc + dried sage. The heated recipe stays.
    if (Platform.isLoaded('hexerei')) {
      event.custom({
        type: 'create:mixing',
        ingredients: [{ tag: 'c:ingots/copper' }, { tag: 'c:ingots/zinc' }, { item: 'hexerei:dried_sage' }],
        results: [{ count: 2, id: 'create:brass_ingot' }]
      }).id(ID('brass_hexerei'))
    }

    // Precision mechanism: third step needs a brass nugget instead of an iron nugget
    event.remove({ id: 'create:sequenced_assembly/precision_mechanism' })
    event.custom({
      type: 'create:sequenced_assembly',
      ingredient: { tag: 'c:plates/gold' },
      loops: 5,
      results: [
        { chance: 120.0, id: 'create:precision_mechanism' },
        { chance: 8.0, id: 'create:golden_sheet' },
        { chance: 8.0, id: 'create:andesite_alloy' },
        { chance: 5.0, id: 'create:cogwheel' },
        { chance: 3.0, id: 'minecraft:gold_nugget' },
        { chance: 2.0, id: 'create:shaft' },
        { chance: 2.0, id: 'create:crushed_raw_gold' },
        { id: 'minecraft:iron_ingot' },
        { id: 'minecraft:clock' }
      ],
      sequence: [
        { type: 'create:deploying', ingredients: [{ item: 'create:incomplete_precision_mechanism' }, { item: 'create:cogwheel' }], results: [{ id: 'create:incomplete_precision_mechanism' }] },
        { type: 'create:deploying', ingredients: [{ item: 'create:incomplete_precision_mechanism' }, { item: 'create:large_cogwheel' }], results: [{ id: 'create:incomplete_precision_mechanism' }] },
        { type: 'create:deploying', ingredients: [{ item: 'create:incomplete_precision_mechanism' }, { tag: 'c:nuggets/brass' }], results: [{ id: 'create:incomplete_precision_mechanism' }] }
      ],
      transitional_item: { id: 'create:incomplete_precision_mechanism' }
    }).id(ID('precision_mechanism'))

    // Deployer and Mechanical Crafter use the brass tier
    event.remove({ id: 'create:crafting/kinetics/deployer' })
    event.shaped('create:deployer', ['E', 'C', 'H'], { E: 'create:electron_tube', C: 'create:brass_casing', H: 'create:brass_hand' }).id(ID('deployer'))
    event.remove({ id: 'create:crafting/kinetics/mechanical_crafter' })
    event.shaped(Item.of('create:mechanical_crafter', 3), ['EP', 'CR'], {
      E: 'create:electron_tube', P: 'create:precision_mechanism', C: 'create:brass_casing', R: 'minecraft:crafting_table'
    }).id(ID('mechanical_crafter'))
  }

  if (Platform.isLoaded('hexerei')) {
    event.remove({ id: 'hexerei:mixing_cauldron' })
    event.shaped('hexerei:mixing_cauldron', ['T T', 'ICI', 'III'], { T: 'minecraft:torch', I: 'create:iron_sheet', C: 'minecraft:cauldron' }).id(ID('mixing_cauldron'))
  }

  if (Platform.isLoaded('ironfurnaces')) {
    event.remove({ id: 'ironfurnaces:furnaces/copper_furnace' })
    event.shaped('ironfurnaces:copper_furnace', ['CPC', 'PXP', 'CPC'], { C: '#c:ingots/copper', P: 'create:copper_sheet', X: 'minecraft:furnace' }).id(ID('copper_furnace'))
    event.remove({ id: 'ironfurnaces:furnaces/iron_furnace' })
    event.remove({ id: 'ironfurnaces:furnaces/iron_furnace2' })
    event.shaped('ironfurnaces:iron_furnace', ['IPI', 'AXA', 'IPI'], { I: '#c:ingots/iron', P: 'create:iron_sheet', A: 'create:andesite_alloy', X: '#c:furnaces/copper' }).id(ID('iron_furnace'))
    event.remove({ id: 'ironfurnaces:furnaces/gold_furnace' })
    event.remove({ id: 'ironfurnaces:furnaces/gold_furnace2' })
    event.shaped('ironfurnaces:gold_furnace', ['SPS', 'BXB', 'SBS'], { S: 'create:golden_sheet', P: 'create:precision_mechanism', X: '#c:furnaces/iron', B: 'create:brass_ingot' }).id(ID('gold_furnace'))
    // Upgrade kits upgrade a placed furnace in place. Make them cost the same as the furnace recipes
    // above (stone in the middle instead of the old furnace), so the kits are no cheaper back door.
    ;['upgrade_copper', 'upgrade_iron', 'upgrade_iron2', 'upgrade_gold', 'upgrade_gold2'].forEach(u => event.remove({ id: 'ironfurnaces:upgrades/' + u }))
    var STONE = '#minecraft:stone_tool_materials'
    event.shaped('ironfurnaces:upgrade_copper', ['CPC', 'PXP', 'CPC'], { C: '#c:ingots/copper', P: 'create:copper_sheet', X: STONE }).id(ID('upgrade_copper'))
    event.shaped('ironfurnaces:upgrade_iron', ['IPI', 'AXA', 'IPI'], { I: '#c:ingots/iron', P: 'create:iron_sheet', A: 'create:andesite_alloy', X: STONE }).id(ID('upgrade_iron'))
    event.shaped('ironfurnaces:upgrade_gold', ['SPS', 'BXB', 'SBS'], { S: 'create:golden_sheet', P: 'create:precision_mechanism', X: STONE, B: 'create:brass_ingot' }).id(ID('upgrade_gold'))
  }

  // Farmer's Delight cooking pot and stove stay at their vanilla cost (plain iron ingots) so ch0 food quests work.

  if (Platform.isLoaded('cookingforblockheads')) {
    event.remove({ id: 'cookingforblockheads:cooking_table' })
    event.shaped('cookingforblockheads:cooking_table', ['SPS', 'CBC', 'CCC'], { S: '#c:stones', P: 'farmersdelight:cooking_pot', B: 'cookingforblockheads:crafting_book', C: 'minecraft:terracotta' }).id(ID('cooking_table'))
    event.remove({ id: 'cookingforblockheads:white_oven' })
    event.shaped('cookingforblockheads:white_oven', ['GGG', 'PFP', 'PPP'], { G: 'minecraft:black_stained_glass', P: 'create:iron_sheet', F: '#c:furnaces/iron' }).id(ID('white_oven'))
    event.remove({ id: 'cookingforblockheads:sink' })
    event.shaped('cookingforblockheads:sink', ['PPP', 'CMC', 'CCC'], { P: 'create:copper_sheet', M: 'create:mechanical_pump', C: 'minecraft:terracotta' }).id(ID('sink'))
  }

  // Early storage: drawers controller and compacting drawer need Create parts (in place, keeps ids)
  if (Platform.isLoaded('functionalstorage')) {
    event.replaceInput({ id: 'functionalstorage:storage_controller' }, 'minecraft:quartz_block', 'create:brass_casing')
    event.replaceInput({ id: 'functionalstorage:compacting_drawer' }, 'minecraft:piston', 'create:andesite_casing')
  }

  // Iron backpack (Greyson 2026-12-05): 2 iron blocks + 6 ingots around the backpack (24 iron, was 8).
  // backpack_upgrade type keeps the backpack's contents and upgrades.
  if (Platform.isLoaded('sophisticatedbackpacks')) {
    event.remove({ id: 'sophisticatedbackpacks:iron_backpack' })
    event.remove({ id: 'sophisticatedbackpacks:iron_backpack_from_copper' })
    event.custom({
      type: 'sophisticatedbackpacks:backpack_upgrade', category: 'misc',
      key: { B: { item: 'sophisticatedbackpacks:backpack' }, I: { tag: 'c:ingots/iron' }, K: { tag: 'c:storage_blocks/iron' } },
      pattern: ['IKI', 'IBI', 'IKI'], result: { count: 1, id: 'sophisticatedbackpacks:iron_backpack' }
    }).id(ID('iron_backpack'))
    event.custom({
      type: 'sophisticatedbackpacks:backpack_upgrade', category: 'misc',
      key: { B: { item: 'sophisticatedbackpacks:copper_backpack' }, I: { tag: 'c:ingots/iron' }, K: { tag: 'c:storage_blocks/iron' } },
      pattern: [' K ', 'IBI', ' K '], result: { count: 1, id: 'sophisticatedbackpacks:iron_backpack' }
    }).id(ID('iron_backpack_from_copper'))
  }

  // Bootstrap: crushing wheels need mechanical crafters, which need electron tubes, which need quartz. The millstone
  // (cogwheel + andesite casing + stone, no quartz) mills diorite into quartz so the first quartz needs no ore hunt.
  if (Platform.isLoaded('create')) {
    event.custom({
      type: 'create:milling',
      ingredients: [{ item: 'minecraft:diorite' }],
      processing_time: 150,
      results: [{ id: 'minecraft:quartz', chance: 0.5 }]
    }).id(ID('milling_diorite_quartz'))
  }

  // Overworld quartz without the Nether: crushing diorite gives quartz (replaces Create's 25 % recipe)
  if (Platform.isLoaded('create')) {
    event.remove({ id: 'create:crushing/diorite' })
    event.custom({
      type: 'create:crushing',
      ingredients: [{ item: 'minecraft:diorite' }],
      processing_time: 350,
      results: [{ id: 'minecraft:quartz' }]
    }).id(ID('crushing_diorite_quartz'))
  }

  // Mahogany Broom: brass instead of netherite (the Nether opens in ch3)
  if (Platform.isLoaded('hexerei')) {
    event.remove({ id: 'hexerei:mahogany_broom_from_mixing_cauldron' })
    event.custom({
      type: 'hexerei:mixingcauldron',
      fluid: { id: 'minecraft:water', amount: 1000 },
      ingredients: [
        { item: 'create:brass_ingot' }, { item: 'hexerei:mahogany_log' }, { item: 'hexerei:blood_bottle' }, { item: 'create:brass_ingot' },
        { item: 'hexerei:mandrake_root' }, { item: 'minecraft:wheat' }, { item: 'hexerei:blood_bottle' }, { item: 'hexerei:mahogany_log' }
      ],
      output: { id: 'hexerei:mahogany_broom' }
    }).id(ID('mahogany_broom'))
  }

  // Elias's Ring Cradle (Modular Machinery Reborn + Create addon, DESIGN_MULTIBLOCKS_EARLY.md): the ch1 multiblock.
  // It makes every Empty Cortex Shell and Forge Ring I from the same parts as the old Mechanical Crafter recipes,
  // and runs on Create rotation (kinetic hatch). Machine: kubejs/data/thoughtworks/machines/ring_cradle.json.
  // Until MMR + mmrcreate are in the pack, the old Mechanical Crafter recipes below stay as the fallback (they do not
  // need the Sentinel's Escapement: MMR is a hard pack dependency, so the fallback never runs live).
  var CRADLE = Platform.isLoaded('modular_machinery_reborn') && Platform.isLoaded('mmrcreate')
  var IN = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'input', sized_ingredient: { ingredient: { item: id }, count: n } })
  var OUT = (id, n) => ({ type: 'modular_machinery_reborn:item', mode: 'output', sized_ingredient: { ingredient: { item: id }, count: n } })
  // Kinetic: only "stress" is checked, against hatch SU = speed x hatch size (tiny 1, small 2, normal 4).
  // 64 SU = a normal hatch at 16 RPM (one water wheel through a 2:1 cog step up).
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
  var SPIN = (su, rpm) => ({ type: 'modular_machinery_reborn:kinetic', mode: 'input', rmp: rpm || 16, stress: su })

  if (CRADLE) {
    // Controller: a brass frame with the Create parts the player already makes for ring 1, no sketch needed (Greyson 2026-12-08).
    event.shaped(Item.of('modular_machinery_reborn:controller', '[modular_machinery_reborn:machine="thoughtworks:ring_cradle"]'),
      ['BBB', 'PCP', 'ATA'],
      { B: 'create:brass_sheet', T: 'create:electron_tube', P: 'create:precision_mechanism', C: 'create:brass_casing', A: 'create:andesite_casing' }
    ).id(ID('ring_cradle_controller'))
    // Ports without MMR's modularium (it needs glowstone, and the Nether opens in ch3).
    event.shaped('modular_machinery_reborn:inputbus_normal', [' H ', 'BXB', ' A '],
      { H: 'minecraft:hopper', B: 'create:brass_sheet', X: '#c:chests/wooden', A: 'create:andesite_casing' }).id(ID('cradle_input_bus'))
    event.shaped('modular_machinery_reborn:outputbus_normal', [' A ', 'BXB', ' H '],
      { H: 'minecraft:hopper', B: 'create:brass_sheet', X: '#c:chests/wooden', A: 'create:andesite_casing' }).id(ID('cradle_output_bus'))
    event.shaped('mmrcreate:kinetic_input_hatch_tiny_slow', [' S ', 'GAG', ' S '],
      { S: 'create:shaft', G: 'create:cogwheel', A: 'create:andesite_casing' }).id(ID('kinetic_hatch_tiny'))
    event.shaped('mmrcreate:kinetic_input_hatch_normal_slow', [' S ', 'GAG', ' S '],
      { S: 'create:shaft', G: 'create:large_cogwheel', A: 'create:brass_casing' }).id(ID('kinetic_hatch_normal'))

    // Cradle parts (core 0.1.96: custom models, Codex design). Each recipe uses whole casings so the full Cradle costs
    // about what the stock-block frame did (41 brass casing, 42 andesite casing, 8 mahogany log) plus polished andesite filler.
    if (Platform.isLoaded('thoughtworks') && Item.exists('thoughtworks:cradle_apron')) {
      var CP = { C: 'create:brass_casing', A: 'create:andesite_casing', L: 'hexerei:mahogany_log', T: 'minecraft:andesite', H: 'create:shaft', W: 'hexerei:candle', N: 'create:brass_nugget' }
      event.shaped('5x thoughtworks:cradle_apron', ['CAC', 'ALA', 'CAC'], { C: CP.C, A: CP.A, L: CP.L }).id(ID('cradle_apron'))
      event.shaped('3x thoughtworks:cradle_sill', ['TCT', 'AAA', 'ACA'], { T: CP.T, C: CP.C, A: CP.A }).id(ID('cradle_sill'))
      event.shaped('2x thoughtworks:cradle_post', [' C ', 'ALA', 'C C'], { C: CP.C, A: CP.A, L: CP.L }).id(ID('cradle_post'))
      event.shaped('2x thoughtworks:cradle_fork', ['ACA', 'CLC', 'ACA'], { C: CP.C, A: CP.A, L: CP.L }).id(ID('cradle_fork'))
      event.shaped('thoughtworks:cradle_bearing', ['CHC', 'ACA', ' H '], { C: CP.C, A: CP.A, H: CP.H }).id(ID('cradle_bearing'))
      event.shaped('thoughtworks:cradle_votive', ['W', 'N'], { W: CP.W, N: CP.N }).id(ID('cradle_votive'))
    }

    // Empty Cortex Shell: 10 s, 64 SU.
    mmrCustom(event, {
      type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:ring_cradle', time: 200,
      requirements: [IN('create:brass_sheet', 4), IN('create:sturdy_sheet', 1), IN('create:precision_mechanism', 2),
        IN('create:brass_casing', 1), IN('create:electron_tube', 1), SPIN(64), OUT('thoughtworks:empty_cortex', 1)]
    }).id(ID('empty_cortex'))

    // Forge Ring I: same parts as the old crafter recipe. 60 s, 128 SU (normal hatch at 32 RPM).
    // No cortex inside (F4, 2026-12-05): every Forge run consumes the empty cortex instead.
    // No backpack here (2026-12-22): Modular Machinery matches items WITH their data, and a crafted backpack carries slot data
    // (a used one also a storage id), so the Cradle never accepted it. Quest 001E still asks the player to craft one.
    mmrCustom(event, {
      type: 'modular_machinery_reborn:machine_recipe', machine: 'thoughtworks:ring_cradle', time: 1200,
      requirements: [IN('create:brass_sheet', 2), IN('create:precision_mechanism', 32), IN('create:electron_tube', 1),
        IN('create:brass_casing', 2), IN('farmersdelight:roast_chicken_block', 1), IN('ironfurnaces:iron_furnace', 1),
        IN('cookingforblockheads:cooking_table', 1), IN('cookingforblockheads:white_oven', 1), IN('hexerei:crystal_ball', 1),
        IN('functionalstorage:storage_controller', 1), IN('hexerei:candelabra', 1), IN('thoughtworks:sentinel_escapement', 1),
        IN('thoughtworks:fever_silk', 1), SPIN(128, 32), OUT(RING1, 1)]
    }).id(ID('forge_ring_01'))
  } else {
    // Empty Cortex Shell (Mechanical Crafter)
    event.custom({
      type: 'create:mechanical_crafting',
      accept_mirrored: false,
      category: 'misc',
      key: {
        B: { item: 'create:brass_sheet' }, S: { item: 'create:sturdy_sheet' }, P: { item: 'create:precision_mechanism' },
        C: { item: 'create:brass_casing' }, E: { item: 'create:electron_tube' }
      },
      pattern: ['BSB', 'PCP', 'BEB'],
      result: { count: 1, id: 'thoughtworks:empty_cortex' }
    }).id(ID('empty_cortex'))

    // Forge Ring 1: repair kit built from Create, kitchen, storage and Hexerei parts.
    // No cortex inside (F4, 2026-12-05): every Forge run consumes the empty cortex instead.
    event.custom({
      type: 'create:mechanical_crafting',
      accept_mirrored: false,
      category: 'misc',
      key: {
        E: { item: 'create:electron_tube' }, B: { item: 'create:brass_sheet' }, R: { item: 'create:precision_mechanism' },
        X: { item: 'create:brass_casing' }, D: { item: 'farmersdelight:roast_chicken_block' },
        F: { item: 'ironfurnaces:iron_furnace' }, C: { item: 'cookingforblockheads:cooking_table' }, O: { item: 'cookingforblockheads:white_oven' },
        H: { item: 'hexerei:crystal_ball' }, S: { item: 'functionalstorage:storage_controller' },
        K: { item: 'sophisticatedbackpacks:backpack' }, N: { item: 'hexerei:candelabra' },
        V: { item: 'thoughtworks:fever_silk' }
      },
      pattern: ['BRDRB', 'FCEOH', 'SXKXN', '  V  '],
      result: { count: 1, id: RING1 }
    }).id(ID('forge_ring_01'))
  }
})
