// Thoughtworks ch3 Steel & Sparks (revived from work/_stale 2026-12-07, balance thread; early game now runs to the end of ch4).
// Oritech (Foundry, Pulverizer, first generators), Create Crafts & Additions, Create New Age, EnderIO (alloys, capacitors, conduits).
// (Immersive Engineering was removed 2026-12-08, Greyson.) Steel comes from the Oritech Foundry (iron + coal dust), whose
// recipe is the ch3 entry key (Arcane Cortex kept in the grid). EnderIO's chassis needs Thought Crystals from chapter 2.
// Owns: thoughtworks:neural_dust, thoughtworks:synaptic_alloy_ingot/nugget/plate/block, thoughtworks:neural_circuit_basic.
//
// Chain: steel -> void chassis (thought crystal) -> Foundry / SAG mill -> neural dust (crushed thought crystal)
//        -> synaptic alloy (steel + neural dust + conductive alloy) -> plates -> Basic Neural Circuit.

// Chapter token for ch3 entry recipes = cortex_arcane (the ch2 Forge result). Kept in the grid, not consumed.
ServerEvents.recipes(event => {
  var P = 'thoughtworks:' + 'ch03/'
  var TOKEN = 'thoughtworks:cortex_arcane'
  var INC = 'thoughtworks:incomplete_neural_circuit_basic'

  // ================================================================ Grey Matter materials
  // ---- Neural Dust: crushed Thought Crystals (Oritech Pulverizer or EnderIO SAG Mill)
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

  // ---- Synaptic Alloy ingot: EnderIO Alloy Smelter, or Oritech Foundry (better yield)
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

  // ---- Synaptic Alloy plate: IE Metal Press or Create Press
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
        { type: 'create:deploying', ingredients: [{ item: INC }, { item: 'oritech:magnetic_coil' }], results: [{ id: INC }] },
        { type: 'create:deploying', ingredients: [{ item: INC }, { item: 'thoughtworks:neural_dust' }], results: [{ id: INC }] },
        { type: 'create:deploying', ingredients: [{ item: INC }, { tag: 'c:wires/copper' }], results: [{ id: INC }] },
        { type: 'create:pressing', ingredients: [{ item: INC }], results: [{ id: INC }] }
      ],
      transitional_item: { id: INC }
    }).id(P + 'neural_circuit_basic_assembly')
  }
  // No hand route (Greyson 2026-12-08): the Engineer's Workbench blueprint bypassed the Create sequence, so it is removed.

  // ================================================================ Oritech (ch3 steel: the Foundry is the entry key)
  if (Platform.isLoaded('oritech')) {
    // Foundry: the first steel maker. No motor (the motor needs steel); the Arcane Cortex is the key, kept in the grid.
    event.remove({ id: 'oritech:crafting/foundry' })
    event.shaped('oritech:foundry_block', ['f$f', 'fcf', 'sbs'], {
      f: '#c:ingots/copper', '$': '#c:storage_blocks/copper', c: TOKEN, s: '#c:ingots/electrum', b: 'minecraft:cauldron'
    }).keepIngredient(TOKEN).id(P + 'foundry')

    // Steel pacing (Greyson 2026-12-08): 10 s per steel. Carbon Line (2026-12-19, hub items, Greyson "do all 5"): the Foundry takes an
    // iron BLOCK and a COAL BLOCK (9 each) and makes 6 steel in 60 s, so a steel costs 1.5 iron and 1.5 coal (was 1 + 1). The Foundry has one output
    // slot, so there is no slag byproduct here; the loop lives in the compacting/crushing side of the line. Chain: ore -> ingot/coal -> compacting into blocks (Create press over a basin, or the grid)
    // -> Foundry; steel stays Foundry-only (03b_steel_only_foundry.js). Carbon strands stay the stage 3 flow and the circuit parts.
    event.remove({ id: 'oritech:foundry/alloy/steel' })
    event.custom({
      type: 'oritech:foundry', time: 1200,
      ingredients: [{ tag: 'c:storage_blocks/iron' }, { tag: 'c:storage_blocks/coal' }],
      results: [{ id: 'mekanism:ingot_steel', count: 6 }]
    }).id(P + 'foundry_steel')

    // Neural Dust in the Pulverizer
    event.custom({
      type: 'oritech:pulverizer', time: 120,
      ingredients: [{ item: 'thoughtworks:thought_crystal' }],
      results: [{ id: 'thoughtworks:neural_dust', count: 3 }]
    }).id(P + 'neural_dust_pulverizer')

    // Synaptic Alloy in the Foundry (better yield than EnderIO)
    event.custom({
      type: 'oritech:foundry', time: 300,
      ingredients: [{ tag: 'c:ingots/steel' }, { item: 'thoughtworks:neural_dust' }],
      results: [{ id: 'thoughtworks:synaptic_alloy_ingot', count: 1 }]
    }).id(P + 'synaptic_alloy_foundry')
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
    // Carbon Brushes: Oritech carbon fibre instead of coal
    event.remove({ id: 'create_new_age:shaped/carbon_brushes' })
    event.shaped('create_new_age:carbon_brushes', ['AAA', 'CSC', 'AAA'], {
      A: 'create:andesite_alloy',
      C: 'oritech:carbon_fibre_strands',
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
      G: 'enderio:iron_gear',
      F: 'minecraft:furnace',
      V: 'enderio:void_chassis',
      S: '#c:ingots/steel',
      P: 'create:precision_mechanism'
    }).id(P + 'alloy_smelter')

    // SAG Mill: Create millstone + steel
    event.remove({ id: 'enderio:sag_mill' })
    event.shaped('enderio:sag_mill', ['GFG', 'SVS', 'OMO'], {
      G: 'enderio:iron_gear',
      F: 'minecraft:flint',
      S: '#c:ingots/steel',
      V: 'enderio:void_chassis',
      O: 'minecraft:obsidian',
      M: 'create:millstone'
    }).id(P + 'sag_mill')

    // Stirling Generator: steel + andesite casing
    event.remove({ id: 'enderio:stirling_generator' })
    event.shaped('enderio:stirling_generator', ['GFG', 'SVS', 'OAO'], {
      G: 'enderio:iron_gear',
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
    if (false) event.shaped('enderio:octadic_capacitor', [' I ', 'CNC', ' P '], {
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
