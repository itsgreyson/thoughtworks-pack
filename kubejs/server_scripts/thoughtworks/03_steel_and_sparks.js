// Thoughtworks ch3 Steel & Sparks (revived from work/_stale 2026-12-07, balance thread; early game now runs to the end of ch4).
// Immersive Engineering, Create Crafts & Additions, Create New Age, EnderIO (alloys, capacitors, conduits, basic machines).
// Steel comes from the IE Coke Oven + Blast Furnace (or later the Arc Furnace). EnderIO's chassis and the key IE
// multiblock blocks need Thought Crystals / source gems from chapter 2.
// Owns: thoughtworks:neural_dust, thoughtworks:synaptic_alloy_ingot/nugget/plate/block, thoughtworks:neural_circuit_basic.
//
// Chain: steel -> void chassis (thought crystal) -> alloy smelter / SAG mill -> neural dust (crushed thought crystal)
//        -> synaptic alloy (steel + neural dust + conductive alloy) -> plates -> Basic Neural Circuit.

// Chapter token for ch3 entry recipes = cortex_arcane (the ch2 Forge result). Kept in the grid, not consumed.
ServerEvents.recipes(event => {
  var P = 'thoughtworks:' + 'ch03/'
  var TOKEN = 'thoughtworks:cortex_arcane'
  var INC = 'create:incomplete_precision_mechanism'

  // ================================================================ Grey Matter materials
  // ---- Neural Dust: crushed Thought Crystals (IE Crusher or EnderIO SAG Mill)
  if (Platform.isLoaded('immersiveengineering')) {
    event.custom({
      type: 'immersiveengineering:crusher',
      energy: 6000,
      input: { item: 'thoughtworks:thought_crystal' },
      result: { id: 'thoughtworks:neural_dust', count: 3 },
      secondaries: [{ chance: 0.25, output: { item: 'thoughtworks:neural_dust' } }]
    }).id(P + 'neural_dust_crusher')
  }
  if (Platform.isLoaded('enderio')) {
    event.custom({
      type: 'enderio:sag_milling',
      bonus: 'chance_only',
      energy: 4000,
      input: { item: 'thoughtworks:thought_crystal' },
      outputs: [
        { item: { count: 3, id: 'thoughtworks:neural_dust' } },
        { chance: 0.25, item: { count: 1, id: 'thoughtworks:neural_dust' } }
      ]
    }).id(P + 'neural_dust_sag')
  }

  // ---- Synaptic Alloy ingot: EnderIO Alloy Smelter, or IE Arc Furnace (better yield)
  if (Platform.isLoaded('enderio')) {
    event.custom({
      type: 'enderio:alloy_smelting',
      energy: 8000,
      experience: 0.5,
      inputs: [
        { count: 1, tag: 'c:ingots/steel' },
        { count: 2, item: 'thoughtworks:neural_dust' },
        { count: 1, tag: 'c:ingots/conductive_alloy' }
      ],
      output: { count: 1, id: 'thoughtworks:synaptic_alloy_ingot' }
    }).id(P + 'synaptic_alloy_smelting')
  }
  if (Platform.isLoaded('immersiveengineering')) {
    event.custom({
      type: 'immersiveengineering:arc_furnace',
      additives: [
        { basePredicate: { item: 'thoughtworks:neural_dust' }, count: 3 },
        { tag: 'c:ingots/conductive_alloy' }
      ],
      energy: 204800,
      input: { basePredicate: { tag: 'c:ingots/steel' }, count: 2 },
      results: [{ id: 'thoughtworks:synaptic_alloy_ingot', count: 3 }],
      time: 300
    }).id(P + 'synaptic_alloy_arc')
  }

  // ---- Synaptic Alloy plate: IE Metal Press or Create Press
  if (Platform.isLoaded('immersiveengineering')) {
    event.custom({
      type: 'immersiveengineering:metal_press',
      energy: 2400,
      input: { item: 'thoughtworks:synaptic_alloy_ingot' },
      mold: 'immersiveengineering:mold_plate',
      result: { id: 'thoughtworks:synaptic_alloy_plate' }
    }).id(P + 'synaptic_alloy_plate_press')
  }
  if (Platform.isLoaded('create')) {
    event.custom({
      type: 'create:pressing',
      ingredients: [{ item: 'thoughtworks:synaptic_alloy_ingot' }],
      results: [{ id: 'thoughtworks:synaptic_alloy_plate' }]
    }).id(P + 'synaptic_alloy_plate_pressing')
  }

  // ---- Synaptic Alloy block / ingot / nugget conversions
  event.shaped('thoughtworks:synaptic_alloy_block', ['III', 'III', 'III'], { I: 'thoughtworks:synaptic_alloy_ingot' })
    .id(P + 'synaptic_alloy_block')
  event.shapeless(Item.of('thoughtworks:synaptic_alloy_ingot', 9), ['thoughtworks:synaptic_alloy_block'])
    .id(P + 'synaptic_alloy_ingot_from_block')
  event.shaped('thoughtworks:synaptic_alloy_ingot', ['NNN', 'NNN', 'NNN'], { N: 'thoughtworks:synaptic_alloy_nugget' })
    .id(P + 'synaptic_alloy_ingot_from_nuggets')
  event.shapeless(Item.of('thoughtworks:synaptic_alloy_nugget', 9), ['thoughtworks:synaptic_alloy_ingot'])
    .id(P + 'synaptic_alloy_nugget')

  // ---- Basic Neural Circuit
  // Automatable route: Create sequenced assembly on a synaptic alloy plate
  if (Platform.isLoaded('create')) {
    event.custom({
      type: 'create:sequenced_assembly',
      ingredient: { item: 'thoughtworks:synaptic_alloy_plate' },
      loops: 1,
      results: [{ id: 'thoughtworks:neural_circuit_basic' }],
      sequence: [
        { type: 'create:deploying', ingredients: [{ item: INC }, { item: 'enderio:basic_capacitor' }], results: [{ id: INC }] },
        { type: 'create:deploying', ingredients: [{ item: INC }, { item: 'immersiveengineering:component_electronic' }], results: [{ id: INC }] },
        { type: 'create:deploying', ingredients: [{ item: INC }, { item: 'thoughtworks:neural_dust' }], results: [{ id: INC }] },
        { type: 'create:deploying', ingredients: [{ item: INC }, { tag: 'c:wires/copper' }], results: [{ id: INC }] },
        { type: 'create:pressing', ingredients: [{ item: INC }], results: [{ id: INC }] }
      ],
      transitional_item: { id: INC }
    }).id(P + 'neural_circuit_basic_assembly')
  }
  // Hand route: Engineer's Workbench with the Components blueprint (costs an extra neural dust)
  if (Platform.isLoaded('immersiveengineering')) {
    event.custom({
      type: 'immersiveengineering:blueprint',
      category: 'components',
      inputs: [
        { item: 'thoughtworks:synaptic_alloy_plate' },
        { basePredicate: { item: 'thoughtworks:neural_dust' }, count: 2 },
        { item: 'immersiveengineering:component_electronic' },
        { item: 'enderio:basic_capacitor' },
        { tag: 'c:wires/copper' }
      ],
      result: { id: 'thoughtworks:neural_circuit_basic' }
    }).id(P + 'neural_circuit_basic_blueprint')
  }

  // ================================================================ Immersive Engineering
  if (Platform.isLoaded('immersiveengineering')) {
    // Entry gate: the Engineer's Hammer forms every IE multiblock (coke oven, blast furnace, ...).
    event.remove({ id: 'immersiveengineering:crafting/hammer' })
    event.shaped('immersiveengineering:hammer', [' if', ' si', 's K'], {
      i: '#c:ingots/iron', f: '#c:strings', s: '#c:rods/wooden', K: TOKEN
    }).keepIngredient(TOKEN).id(P + 'ie_hammer')

    // Engineer's Workbench: sits on an andesite casing
    event.remove({ id: 'immersiveengineering:crafting/craftingtable' })
    event.shaped('immersiveengineering:craftingtable', ['SSS', 'RCR', 'RAR'], {
      S: '#immersiveengineering:treated_wood_slab',
      R: '#c:rods/treated_wood',
      C: 'minecraft:crafting_table',
      A: 'create:andesite_casing'
    }).id(P + 'ie_workbench')

    // Light Engineering Block: thought crystal core
    event.remove({ id: 'immersiveengineering:crafting/light_engineering' })
    event.shaped(Item.of('immersiveengineering:light_engineering', 4), ['IGI', 'GTG', 'ICI'], {
      I: '#c:sheetmetals/iron',
      G: 'immersiveengineering:component_iron',
      T: 'thoughtworks:thought_crystal',
      C: '#c:ingots/copper'
    }).id(P + 'light_engineering')

    // Heavy Engineering Block: thought crystal + precision mechanism
    event.remove({ id: 'immersiveengineering:crafting/heavy_engineering' })
    event.shaped(Item.of('immersiveengineering:heavy_engineering', 4), ['IGI', 'PTP', 'IEI'], {
      I: '#c:sheetmetals/steel',
      G: 'immersiveengineering:component_steel',
      P: 'create:precision_mechanism',
      T: 'thoughtworks:thought_crystal',
      E: '#c:ingots/electrum'
    }).id(P + 'heavy_engineering')

    // Redstone Engineering Block: source gem core
    event.remove({ id: 'immersiveengineering:crafting/rs_engineering' })
    event.shaped(Item.of('immersiveengineering:rs_engineering', 4), ['IRI', 'RSR', 'IRI'], {
      I: '#c:sheetmetals/iron',
      R: 'minecraft:redstone',
      S: '#c:gems/source'
    }).id(P + 'rs_engineering')

    // Generator block (diesel generator part): precision mechanism
    event.remove({ id: 'immersiveengineering:crafting/generator' })
    event.shaped(Item.of('immersiveengineering:generator', 4), ['ICI', 'CPC', 'ICI'], {
      I: '#c:sheetmetals/steel',
      C: 'immersiveengineering:coil_mv',
      P: 'create:precision_mechanism'
    }).id(P + 'ie_generator')

    // Kinetic Dynamo: Create shafts
    event.remove({ id: 'immersiveengineering:crafting/dynamo' })
    event.shaped('immersiveengineering:dynamo', ['RCR', 'SLS'], {
      R: 'minecraft:redstone',
      C: 'immersiveengineering:component_iron',
      S: 'create:shaft',
      L: 'immersiveengineering:coil_lv'
    }).id(P + 'ie_dynamo')

    // Reinforced Blast Brick (Improved Blast Furnace): brass sheet in each brick
    event.remove({ id: 'immersiveengineering:crafting/blastbrick_reinforced' })
    event.shapeless('immersiveengineering:blastbrick_reinforced', [
      'immersiveengineering:blastbrick', '#c:plates/steel', '#c:plates/brass'
    ]).id(P + 'blastbrick_reinforced')
  }

  // ================================================================ Create Crafts & Additions
  // (Alternator and Electric Motor are ch2 first-FE recipes in 02_arcane_awakening.js.)
  if (Platform.isLoaded('createaddition')) {
    // Tesla Coil: a Basic Neural Circuit replaces the electron tube
    event.remove({ id: 'createaddition:mechanical_crafting/tesla_coil' })
    event.custom({
      type: 'create:mechanical_crafting',
      accept_mirrored: true,
      category: 'misc',
      key: {
        A: { item: 'create:andesite_alloy' },
        B: { item: 'create:brass_casing' },
        C: { item: 'createaddition:capacitor' },
        N: { item: 'thoughtworks:neural_circuit_basic' },
        P: { tag: 'c:plates/brass' },
        S: { item: 'createaddition:copper_spool' }
      },
      pattern: ['SSS', ' A ', 'CBC', 'PNP'],
      result: { count: 1, id: 'createaddition:tesla_coil' }
    }).id(P + 'tesla_coil')

    // Modular Accumulator: synaptic alloy plate instead of the copper rod
    event.remove({ id: 'createaddition:crafting/modular_accumulator' })
    event.shaped('createaddition:modular_accumulator', [' R ', 'CBC', ' W '], {
      R: 'thoughtworks:synaptic_alloy_plate',
      C: 'createaddition:capacitor',
      B: 'create:brass_casing',
      W: '#c:wires/electrum'
    }).id(P + 'modular_accumulator')
  }

  // ================================================================ Create New Age
  if (Platform.isLoaded('create_new_age')) {
    // Carbon Brushes: IE coal coke instead of coal
    event.remove({ id: 'create_new_age:shaped/carbon_brushes' })
    event.shaped('create_new_age:carbon_brushes', ['AAA', 'CSC', 'AAA'], {
      A: 'create:andesite_alloy',
      C: 'immersiveengineering:coal_coke',
      S: 'create:shaft'
    }).id(P + 'carbon_brushes')

    // Basic Motor: brass casing
    event.remove({ id: 'create_new_age:shaped/basic_motor' })
    event.shaped('create_new_age:basic_motor', ['NNN', 'MCS', 'NNN'], {
      N: '#c:nuggets/iron',
      M: 'create_new_age:magnetite_block',
      C: 'create:brass_casing',
      S: 'create:shaft'
    }).id(P + 'basic_motor')

    // Advanced Motor: synaptic alloy nuggets
    event.remove({ id: 'create_new_age:shaped/advanced_motor' })
    event.shaped('create_new_age:advanced_motor', ['NNN', 'ICS', 'NNN'], {
      N: 'thoughtworks:synaptic_alloy_nugget',
      I: 'create_new_age:overcharged_iron',
      C: 'create:brass_casing',
      S: 'create:shaft'
    }).id(P + 'advanced_motor')

    // Reinforced Motor: neural circuit instead of the redstone block
    event.remove({ id: 'create_new_age:mechanical_crafting/reinforced_motor' })
    event.custom({
      type: 'create:mechanical_crafting',
      accept_mirrored: true,
      category: 'misc',
      key: {
        C: { item: 'create:brass_casing' },
        D: { item: 'create_new_age:overcharged_diamond' },
        P: { tag: 'c:plates/iron' },
        N: { item: 'thoughtworks:neural_circuit_basic' },
        S: { item: 'create:shaft' },
        d: { item: 'minecraft:diamond' }
      },
      pattern: ['dDPPd', 'DCNSS', 'dDPPd'],
      result: { count: 2, id: 'create_new_age:reinforced_motor' }
    }).id(P + 'reinforced_motor')

    // Advanced Energiser: neural circuit
    event.remove({ id: 'create_new_age:shaped/advanced_energiser' })
    event.shaped('create_new_age:advanced_energiser', ['GEG', ' N ', ' R '], {
      G: 'create_new_age:overcharged_gold',
      E: 'create_new_age:basic_energiser',
      N: 'thoughtworks:neural_circuit_basic',
      R: 'minecraft:lightning_rod'
    }).id(P + 'advanced_energiser')
  }

  // ================================================================ EnderIO
  if (Platform.isLoaded('enderio')) {
    // Void Chassis: steel plates around a thought crystal
    event.remove({ id: 'enderio:void_chassis' })
    // Entry gate: every EnderIO machine is built on this chassis.
    event.shaped('enderio:void_chassis', ['IGI', 'GTG', 'IKI'], {
      I: '#c:plates/steel',
      G: 'enderio:grains_of_infinity',
      T: 'thoughtworks:thought_crystal',
      K: TOKEN
    }).keepIngredient(TOKEN).id(P + 'void_chassis')

    // Alloy Smelter: steel + precision mechanism
    event.remove({ id: 'enderio:alloy_smelter' })
    event.shaped('enderio:alloy_smelter', ['GFG', 'FVF', 'SPS'], {
      G: '#c:gears/iron',
      F: 'minecraft:furnace',
      V: 'enderio:void_chassis',
      S: '#c:ingots/steel',
      P: 'create:precision_mechanism'
    }).id(P + 'alloy_smelter')

    // SAG Mill: Create millstone + steel
    event.remove({ id: 'enderio:sag_mill' })
    event.shaped('enderio:sag_mill', ['GFG', 'SVS', 'OMO'], {
      G: '#c:gears/iron',
      F: 'minecraft:flint',
      S: '#c:ingots/steel',
      V: 'enderio:void_chassis',
      O: 'minecraft:obsidian',
      M: 'create:millstone'
    }).id(P + 'sag_mill')

    // Stirling Generator: steel + andesite casing
    event.remove({ id: 'enderio:stirling_generator' })
    event.shaped('enderio:stirling_generator', ['GFG', 'SVS', 'OAO'], {
      G: '#c:gears/iron',
      F: 'minecraft:furnace',
      S: '#c:ingots/steel',
      V: 'enderio:void_chassis',
      O: 'minecraft:obsidian',
      A: 'create:andesite_casing'
    }).id(P + 'stirling_generator')

    // Capacitors
    event.remove({ id: 'enderio:basic_capacitor' })
    event.shaped('enderio:basic_capacitor', [' NG', 'NCN', 'GN '], {
      N: '#c:nuggets/brass',
      G: 'enderio:grains_of_infinity',
      C: 'createaddition:capacitor'
    }).id(P + 'basic_capacitor')

    event.remove({ id: 'enderio:double_layer_capacitor' })
    event.shaped('enderio:double_layer_capacitor', [' I ', 'CDC', ' S '], {
      I: '#c:ingots/energetic_alloy',
      C: 'enderio:basic_capacitor',
      D: 'thoughtworks:neural_dust',
      S: '#c:gems/source'
    }).id(P + 'double_layer_capacitor')

    event.remove({ id: 'enderio:octadic_capacitor' })
    event.shaped('enderio:octadic_capacitor', [' I ', 'CNC', ' P '], {
      I: '#c:ingots/vibrant_alloy',
      C: 'enderio:double_layer_capacitor',
      N: 'thoughtworks:neural_circuit_basic',
      P: 'create:precision_mechanism'
    }).id(P + 'octadic_capacitor')

    // Alloys that need chapter 2 materials
    event.remove({ id: 'enderio:alloy_smelting/energetic_alloy_ingot' })
    event.custom({
      type: 'enderio:alloy_smelting',
      energy: 4800,
      experience: 0.3,
      inputs: [
        { count: 1, tag: 'c:ingots/conductive_alloy' },
        { count: 1, tag: 'c:ingots/gold' },
        { count: 1, tag: 'c:gems/source' }
      ],
      output: { count: 2, id: 'enderio:energetic_alloy_ingot' }
    }).id(P + 'energetic_alloy')

    event.remove({ id: 'enderio:alloy_smelting/vibrant_alloy_ingot' })
    event.custom({
      type: 'enderio:alloy_smelting',
      energy: 5600,
      experience: 0.3,
      inputs: [
        { count: 1, tag: 'c:ingots/energetic_alloy' },
        { count: 1, tag: 'c:ender_pearls' },
        { count: 1, item: 'forbidden_arcanus:arcane_crystal_dust' }
      ],
      output: { count: 2, id: 'enderio:vibrant_alloy_ingot' }
    }).id(P + 'vibrant_alloy')

    // Dark Steel is made from IE steel, not iron
    event.remove({ id: 'enderio:alloy_smelting/dark_steel_ingot' })
    event.remove({ id: 'enderio:dark_steel_ingot_with_coal' })
    event.custom({
      type: 'enderio:alloy_smelting',
      energy: 4000,
      experience: 0.3,
      inputs: [
        { count: 1, tag: 'c:ingots/steel' },
        { count: 1, tag: 'c:dusts/coal' },
        { count: 1, tag: 'c:obsidians' }
      ],
      output: { count: 2, id: 'enderio:dark_steel_ingot' }
    }).id(P + 'dark_steel')
  }

  // ================================================================ Steel shortcuts (deliberate removals)
  // Steel is a chapter 3 material (IE coke oven + blast furnace). These grid/mixer shortcuts would hand out
  // c:ingots/steel in chapter 1. Oritech's own foundry/pulverizer routes (chapter 4+) are kept.
  if (Platform.isLoaded('oritech')) {
    event.remove({ id: 'oritech:crafting/alloy/steel' })
    event.remove({ id: 'oritech:mixing/compat/create/steel' })
  }
})
